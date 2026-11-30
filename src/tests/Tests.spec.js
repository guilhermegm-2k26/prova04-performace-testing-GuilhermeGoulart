import http from 'k6/http';
import { check, sleep } from 'k6';

const baseUrl = (__ENV.BASE_URL || 'https://dragonball-api.com/api').replace(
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
  const response = http.get(baseUrl + '/characters/1', {
    tags: { name: 'Personagem por ID' },
    timeout: '10s'
  });

  let character = null;
  try {
    character = response.json();
  } catch {
    // Uma resposta que não é JSON deve reprovar os checks de conteúdo.
  }

  check(response, {
    'Consulta retorna status 200': res => res.status === 200,
    'Resposta tem Content-Type JSON': res =>
      (res.headers['Content-Type'] || '').includes('application/json'),
    'Personagem possui ID 1': () => character?.id === 1,
    'Personagem retornado é Goku': () => character?.name === 'Goku'
  });

  sleep(1);
}
