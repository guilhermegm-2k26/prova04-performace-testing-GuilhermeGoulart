import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawn } from 'node:child_process';
import { createLocalApi } from './local-api.mjs';

const args = process.argv.slice(2);
const environmentArgs = args.map(value => value.replace(/^(?:--env=|-e=)/, ''));
const configuredBaseUrl =
  environmentArgs
    .find(value => value.startsWith('BASE_URL='))
    ?.slice('BASE_URL='.length) || process.env.BASE_URL;
const server = configuredBaseUrl ? null : createLocalApi();
let baseUrl = configuredBaseUrl;

if (server) {
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  baseUrl = `http://127.0.0.1:${server.address().port}/api`;
}

const outputDirectory = resolve('src/output');
const run = {
  startedAt: new Date().toISOString(),
  target: server ? 'local-fixtures' : 'configured-api',
  baseUrl,
  smoke: environmentArgs.includes('SMOKE=true') || process.env.SMOKE === 'true'
};

try {
  mkdirSync(outputDirectory, { recursive: true });
  for (const filename of ['summary.json', 'report.html', 'run.json']) {
    rmSync(resolve(outputDirectory, filename), { force: true });
  }

  console.log(`Alvo da execução: ${run.target} — ${baseUrl}`);
  const child = spawn(
    'k6',
    [
      'run',
      '--summary-export',
      resolve(outputDirectory, 'summary.json'),
      ...args,
      'src/tests/Tests.spec.js'
    ],
    {
      stdio: 'inherit',
      env: {
        ...process.env,
        BASE_URL: baseUrl,
        TARGET_LABEL: run.target,
        K6_WEB_DASHBOARD: 'true',
        K6_WEB_DASHBOARD_PORT: '-1',
        K6_WEB_DASHBOARD_EXPORT: resolve(outputDirectory, 'report.html')
      }
    }
  );

  process.exitCode = await new Promise((resolve, reject) => {
    child.once('error', reject);
    child.once('exit', code => resolve(code ?? 1));
  });
} finally {
  server?.close();
  run.finishedAt = new Date().toISOString();
  run.exitCode = process.exitCode ?? 1;
  writeFileSync(
    resolve(outputDirectory, 'run.json'),
    JSON.stringify(run, null, 2)
  );
}
