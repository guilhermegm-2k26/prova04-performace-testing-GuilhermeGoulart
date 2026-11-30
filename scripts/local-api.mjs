import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';

const snapshot = JSON.parse(
  readFileSync(
    new URL('../src/fixtures/dragonball-api.json', import.meta.url),
    'utf8'
  )
);

export function createLocalApi() {
  return createServer((request, response) => {
    response.setHeader('Content-Type', 'application/json; charset=utf-8');

    if (request.method !== 'GET') {
      response.writeHead(405, { Allow: 'GET' });
      response.end(JSON.stringify({ error: 'Método não permitido' }));
      return;
    }

    const payload = snapshot.responses[request.url];
    if (!payload) {
      response.writeHead(404);
      response.end(JSON.stringify({ error: 'Rota ausente na amostra local' }));
      return;
    }

    response.writeHead(200);
    response.end(JSON.stringify(payload));
  });
}
