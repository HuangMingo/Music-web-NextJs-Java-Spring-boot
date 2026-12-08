import http from 'k6/http';
import { check, sleep } from 'k6';

const baseUrl = (__ENV.BASE_URL || 'http://localhost:3000').replace(/\/+$/, '');
const apiPath = __ENV.API_PATH || '/api/albums/random-albums?limit=6';
const thinkTimeSeconds = Number(__ENV.THINK_TIME_SECONDS ?? '1');
const p95Ms = Number(__ENV.P95_MS ?? '1000');
const slowRequestMs = Number(__ENV.SLOW_REQUEST_MS ?? '500');
const maxErrorRate = Number(__ENV.MAX_ERROR_RATE ?? '0.01');

if (!apiPath.startsWith('/')) {
  throw new Error('API_PATH must begin with /');
}
if (!Number.isFinite(slowRequestMs) || slowRequestMs <= 0) {
  throw new Error('SLOW_REQUEST_MS must be a positive number');
}

export const options = {
  summaryTrendStats: ['avg', 'min', 'med', 'max', 'p(90)', 'p(95)', 'p(99)'],
  scenarios: {
    api_read: {
      executor: 'constant-vus',
      vus: Number(__ENV.VUS ?? '100'),
      duration: __ENV.DURATION || '30s',
      gracefulStop: '5s',
    },
  },
  thresholds: {
    http_req_failed: [`rate<${maxErrorRate}`],
    'http_req_duration{expected_response:true}': [`p(95)<${p95Ms}`],
    checks: ['rate>0.99'],
  },
};

export default function () {
  const response = http.get(`${baseUrl}${apiPath}`, {
    timeout: '10s',
    tags: { endpoint: 'target_api' },
  });

  if (response.timings.duration >= slowRequestMs) {
    console.warn(JSON.stringify({
      type: 'slow_request',
      at: new Date().toISOString(),
      path: apiPath.split('?')[0],
      status: response.status,
      duration_ms: Math.round(response.timings.duration),
      waiting_ms: Math.round(response.timings.waiting),
      receiving_ms: Math.round(response.timings.receiving),
      connecting_ms: Math.round(response.timings.connecting),
      vu: __VU,
      iteration: __ITER,
    }));
  }

  check(response, {
    'status is 200': (result) => result.status === 200,
    'body is valid JSON': (result) => {
      try {
        return result.json() !== null;
      } catch {
        return false;
      }
    },
  });

  if (thinkTimeSeconds > 0) sleep(thinkTimeSeconds);
}
