# API load test (k6)

The default scenario sends read-only requests to `GET /api/albums/random-albums?limit=6` on the local Express API. It holds **100 virtual users for 30 seconds**. Each user waits one second between requests.

Run from the repository root in PowerShell:

```powershell
.\test\k6\run.ps1
```



Test a different read-only endpoint or duration:

```powershell
.\test\k6\run.ps1 -ApiPath '/api/songs' -VUs 100 -Duration '1m' -P95Ms 1500
```

The terminal summary shows p(99) alongside p(95). The run writes `test/k6/results/summary-*.json` and `test/k6/results/slow-requests-*.log`. Each slow request produces a log entry with a JSON payload containing its timestamp, status, total duration, server wait, receive and connect times, virtual user, and iteration. By default, a request is slow at **500 ms or more**. Change that cutoff with `-SlowRequestMs 200`, for example. An empty log means no request crossed the cutoff. Review `http_req_failed`, `checks`, and `http_reqs` too. The default pass gates are **p95 under 1000 ms**, **error rate under 1%**, and **checks above 99%**. These are starting targets, not a universal definition of acceptable performance.

Use a read-only endpoint for load tests. The k6 CLI is a separate executable; it is not installed by `npm install`.
