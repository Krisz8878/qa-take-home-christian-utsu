// The brief names https://test-api.k6.io, which now redirects to Grafana's QuickPizza demo app.
import http from 'k6/http';
import { check, sleep, fail } from 'k6';

const BASE_URL = __ENV.BASE_URL || 'https://quickpizza.grafana.com';

export const options = {
  stages: [
    { duration: '30s', target: 10 }, // ramp up
    { duration: '1m', target: 10 },  // hold
    { duration: '15s', target: 0 },  // ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<800'],
    http_req_failed: ['rate<0.01'],
  },
};

// Runs once: create a unique user and get a token.
export function setup() {
  const credentials = JSON.stringify({
    username: `qa_${Date.now()}_${Math.floor(Math.random() * 10000)}`,
    password: 'FakePass123!',
  });
  const params = { headers: { 'Content-Type': 'application/json' } };

  const register = http.post(`${BASE_URL}/api/users`, credentials, params);
  if (!check(register, { 'register returns 201': (r) => r.status === 201 })) {
    fail(`Register failed: ${register.status} ${register.body}`);
  }

  const login = http.post(`${BASE_URL}/api/users/token/login`, credentials, params);
  if (!check(login, { 'login returns 200': (r) => r.status === 200 })) {
    fail(`Login failed: ${login.status} ${login.body}`);
  }

  return { token: login.json('token') };
}

export default function (data) {
  const params = {
    headers: {
      Authorization: `Token ${data.token}`,
      'Content-Type': 'application/json',
    },
  };

  const list = http.get(`${BASE_URL}/api/ratings`, params);
  check(list, { 'list returns 200': (r) => r.status === 200 });

  const create = http.post(`${BASE_URL}/api/ratings`, JSON.stringify({ stars: 5, pizza_id: 1 }), params);
  check(create, { 'create returns 201': (r) => r.status === 201 });

  sleep(1);
}
