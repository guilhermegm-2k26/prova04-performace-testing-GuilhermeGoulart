import { mkdirSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const outputDirectory = resolve('src/output');
mkdirSync(outputDirectory, { recursive: true });
for (const filename of ['summary.json', 'report.html']) {
  rmSync(resolve(outputDirectory, filename), { force: true });
}

const result = spawnSync(
  'k6',
  [
    'run',
    '--summary-export',
    resolve(outputDirectory, 'summary.json'),
    ...process.argv.slice(2),
    'src/tests/Tests.spec.js'
  ],
  {
    stdio: 'inherit',
    env: {
      ...process.env,
      K6_WEB_DASHBOARD: 'true',
      K6_WEB_DASHBOARD_PORT: '-1',
      K6_WEB_DASHBOARD_EXPORT: resolve(outputDirectory, 'report.html')
    }
  }
);

if (result.error) {
  throw new Error(
    'Não foi possível executar o k6. Confira k6 version no terminal.',
    {
      cause: result.error
    }
  );
}

process.exitCode = result.status ?? 1;
