param(
  [string]$BaseUrl = 'http://localhost:3000',
  [string]$ApiPath = '/api/albums/random-albums?limit=6',
  [int]$VUs = 100,
  [string]$Duration = '30s',
  [double]$ThinkTimeSeconds = 1,
  [int]$P95Ms = 1000,
  [int]$SlowRequestMs = 500,
  [double]$MaxErrorRate = 0.01,
  [string]$K6Path = '',
  [switch]$Docker
)

$ErrorActionPreference = 'Stop'
$scriptPath = Join-Path $PSScriptRoot 'api-load.js'
$resultsDir = Join-Path $PSScriptRoot 'results'
New-Item -ItemType Directory -Path $resultsDir -Force | Out-Null
$runStamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$summaryName = "summary-$runStamp.json"
$slowLogName = "slow-requests-$runStamp.log"
$summaryPath = Join-Path $resultsDir $summaryName
$slowLogPath = Join-Path $resultsDir $slowLogName

if (-not $ApiPath.StartsWith('/')) { throw 'ApiPath must begin with /.' }
if ($VUs -lt 1) { throw 'VUs must be at least 1.' }
if ($SlowRequestMs -lt 1) { throw 'SlowRequestMs must be at least 1.' }

$environmentArgs = @(
  '-e', "BASE_URL=$BaseUrl",
  '-e', "API_PATH=$ApiPath",
  '-e', "VUS=$VUs",
  '-e', "DURATION=$Duration",
  '-e', "THINK_TIME_SECONDS=$ThinkTimeSeconds",
  '-e', "P95_MS=$P95Ms",
  '-e', "SLOW_REQUEST_MS=$SlowRequestMs",
  '-e', "MAX_ERROR_RATE=$MaxErrorRate"
)

Write-Host "Target: $BaseUrl$ApiPath"
Write-Host "Load: $VUs virtual users for $Duration"

if ($Docker) {
  if (-not (Get-Command docker -ErrorAction SilentlyContinue)) { throw 'Docker is not installed or not in PATH.' }
  $dockerBaseUrl = $BaseUrl -replace '://localhost(?=:|/|$)', '://host.docker.internal'
  $dockerBaseUrl = $dockerBaseUrl -replace '://127\.0\.0\.1(?=:|/|$)', '://host.docker.internal'
  $environmentArgs[1] = "BASE_URL=$dockerBaseUrl"
  & docker run --rm --mount "type=bind,source=$PSScriptRoot,target=/work" @environmentArgs grafana/k6 run --summary-export "/work/results/$summaryName" --console-output "/work/results/$slowLogName" /work/api-load.js
} else {
  $k6Executable = $null
  if ($K6Path) {
    if (-not (Test-Path -LiteralPath $K6Path -PathType Leaf)) { throw "k6 executable not found: $K6Path" }
    $k6Executable = (Resolve-Path -LiteralPath $K6Path).Path
  } else {
    $command = Get-Command k6 -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($command) { $k6Executable = $command.Source }
    if (-not $k6Executable) {
      $installedPaths = @(
        [Environment]::GetEnvironmentVariable('Path', 'User'),
        [Environment]::GetEnvironmentVariable('Path', 'Machine')
      ) -split ';'
      foreach ($directory in $installedPaths) {
        if (-not $directory) { continue }
        $candidate = Join-Path $directory 'k6.exe'
        if (Test-Path -LiteralPath $candidate -PathType Leaf) {
          $k6Executable = $candidate
          break
        }
      }
    }
  }
  if (-not $k6Executable) {
    throw 'k6.exe was not found. Open a new terminal or pass -K6Path with its full path.'
  }
  Write-Host "k6: $k6Executable"
  & $k6Executable run --summary-export $summaryPath --console-output $slowLogPath @environmentArgs $scriptPath
}

if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
Write-Host "Summary: $summaryPath"
Write-Host "Slow requests (>= $SlowRequestMs ms): $slowLogPath"
