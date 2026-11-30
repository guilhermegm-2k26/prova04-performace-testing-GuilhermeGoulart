import http from 'k6/http';
import { check, group, sleep } from 'k6';

const baseUrl = (__ENV.BASE_URL || 'https://dragonball-api.com/api').replace(
  /\/$/,
  ''
);

const endpoints = [
  {
    name: 'Personagem por ID',
    tag: 'character_detail',
    path: '/characters/1',
    checks: {
      'Personagem possui ID 1': data => data?.id === 1,
      'Personagem retornado é Goku': data => data?.name === 'Goku'
    }
  },
  {
    name: 'Lista de personagens',
    tag: 'characters_list',
    path: '/characters?limit=5',
    checks: {
      'Lista contém cinco personagens': data =>
        Array.isArray(data?.items) && data.items.length === 5,
      'Personagens têm ID e nome válidos': data =>
        Array.isArray(data?.items) &&
        data.items.length > 0 &&
        data.items.every(
          item =>
            Number.isInteger(item?.id) && item.id > 0 && item.name?.length > 0
        )
    }
  },
  {
    name: 'Lista de planetas',
    tag: 'planets_list',
    path: '/planets?limit=5',
    checks: {
      'Lista contém cinco planetas': data =>
        Array.isArray(data?.items) && data.items.length === 5,
      'Planetas informam nome e estado de destruição': data =>
        Array.isArray(data?.items) &&
        data.items.length > 0 &&
        data.items.every(
          item =>
            item?.name?.length > 0 && typeof item.isDestroyed === 'boolean'
        )
    }
  }
];

const execution =
  __ENV.SMOKE === 'true'
    ? { vus: 1, iterations: 1 }
    : {
        scenarios: {
          carga: {
            executor: 'ramping-vus',
            startVUs: 7,
            stages: [
              { duration: '30s', target: 7 },
              { duration: '1m', target: 92 },
              { duration: '1m', target: 92 },
              { duration: '1m', target: 0 }
            ],
            gracefulRampDown: '0s',
            gracefulStop: '0s'
          }
        }
      };

export const options = {
  ...execution,
  tags: { target: __ENV.TARGET_LABEL || 'configured-api' },
  thresholds: {
    http_req_failed: ['rate<0.25'],
    http_req_duration: ['p(90)<6800'],
    checks: ['rate==1']
  }
};

for (const endpoint of endpoints) {
  options.thresholds[`http_req_duration{endpoint:${endpoint.tag}}`] = [
    'p(90)<6800'
  ];
  options.thresholds[`http_req_failed{endpoint:${endpoint.tag}}`] = [
    'rate<0.25'
  ];
  options.thresholds[`checks{endpoint:${endpoint.tag}}`] = ['rate==1'];
}

export default function () {
  for (const endpoint of endpoints) {
    group(endpoint.name, () => {
      const tags = { endpoint: endpoint.tag, name: endpoint.path };
      const response = http.get(baseUrl + endpoint.path, {
        tags,
        timeout: '10s'
      });

      let data = null;
      try {
        data = response.json();
      } catch {
        // Uma resposta inválida deve reprovar as validações de conteúdo.
      }

      check(
        response,
        {
          'Consulta retorna status 200': res => res.status === 200,
          'Resposta tem Content-Type JSON': res =>
            (res.headers['Content-Type'] || '').includes('application/json')
        },
        tags
      );
      check(data, endpoint.checks, tags);
      sleep(1);
    });
  }
}
