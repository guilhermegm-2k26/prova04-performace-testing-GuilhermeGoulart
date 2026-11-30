import http from 'k6/http';
import { check, sleep } from 'k6';

const baseUrl = (__ENV.BASE_URL || 'https://quickpizza.grafana.com').replace(
  /\/$/,
  ''
);

// Base inicial. Ajustar os cenários, a carga e os limites com o enunciado da prova.
const execution =
  __ENV.SMOKE === 'true'
    ? { vus: 1, iterations: 1 }
    : {
        stages: [
          { duration: '5s', target: 1 },
          { duration: '10s', target: 2 },
          { duration: '5s', target: 0 }
        ]
      };

export const options = {
  ...execution,
  thresholds: {
    http_req_failed: ['rate<0.05'],
    http_req_duration: ['p(95)<2000'],
    checks: ['rate>0.95']
  }
};

export default function () {
  const response = http.get(baseUrl + '/', {
    tags: { name: 'Home' },
    timeout: '10s'
  });

  check(response, {
    'Home retorna status 200': res => res.status === 200,
    'Home contém o título QuickPizza': res =>
      res.html().find('title').text().includes('QuickPizza')
  });

  sleep(1);
}
