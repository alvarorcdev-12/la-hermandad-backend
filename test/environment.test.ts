import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { afterEach, describe, expect, it } from 'vitest';

const directories: string[] = [];
const moduleUrl = pathToFileURL(resolve('dist/app.module.js')).href;
const prismaUrl = pathToFileURL(resolve('dist/prisma.service.js')).href;
const testingUrl = import.meta.resolve('@nestjs/testing');
const configUrl = import.meta.resolve('@nestjs/config');
const coreUrl = import.meta.resolve('@nestjs/core');

function runApplication(stage?: string, fileStage?: string) {
  const directory = mkdtempSync(join(tmpdir(), 'hermandad-environment-'));
  directories.push(directory);
  if (fileStage !== undefined) {
    writeFileSync(join(directory, '.env'), `STAGE=${fileStage}\n`);
  }
  const environment: NodeJS.ProcessEnv = {
    ...process.env,
    JWT_SECRET: 'test-only-secret',
    NODE_ENV: (stage ?? fileStage) === 'dev' ? 'production' : 'development',
  };
  delete environment.STAGE;
  if (stage !== undefined) environment.STAGE = stage;

  return spawnSync(
    process.execPath,
    [
      '--input-type=module',
      '-e',
      `
    import assert from 'node:assert/strict';
    const { AppModule } = await import(${JSON.stringify(moduleUrl)});
    const { PrismaService } = await import(${JSON.stringify(prismaUrl)});
    const { Test } = await import(${JSON.stringify(testingUrl)});
    const { ConfigService } = await import(${JSON.stringify(configUrl)});
    const { ModulesContainer } = await import(${JSON.stringify(coreUrl)});
    const module = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(PrismaService).useValue({}).compile();
    try {
      const enabled = process.env.STAGE === 'dev';
      assert.equal(module.get(ConfigService).get('stage'), process.env.STAGE);
      const modules = [...module.get(ModulesContainer).values()];
      assert.equal(modules.some(item => item.metatype.name === 'SeedModule'), enabled);
      assert.equal(modules.some(item => [...item.controllers.keys()]
        .some(controller => controller.name === 'SeedController')), enabled);
      assert.equal(modules.some(item => [...item.providers.keys()]
        .some(provider => typeof provider === 'function' && provider.name === 'SeedService')), enabled);
    } finally {
      await module.close();
    }
  `,
    ],
    { cwd: directory, env: environment, encoding: 'utf8', timeout: 15000 },
  );
}

afterEach(() => {
  for (const directory of directories.splice(0)) {
    rmSync(directory, { recursive: true, force: true });
  }
});

describe('Application environment and seed registration', () => {
  it.each(['dev', 'prod'])(
    'registers seed only for dev with STAGE=%s',
    (stage) => {
      const result = runApplication(stage);
      expect(result.stderr).toBe('');
      expect(result.status).toBe(0);
    },
  );

  it.each(['dev', 'prod'])(
    'loads STAGE=%s from .env before registering modules',
    (stage) => {
      const result = runApplication(undefined, stage);
      expect(result.stderr).toBe('');
      expect(result.status).toBe(0);
    },
  );

  it('gives the deployment environment precedence over .env', () => {
    const result = runApplication('prod', 'dev');
    expect(result.stderr).toBe('');
    expect(result.status).toBe(0);
  });

  it.each([undefined, '', 'production', 'DEV'])(
    'rejects missing or invalid STAGE=%s',
    (stage) => {
      const result = runApplication(stage);
      expect(result.status).not.toBe(0);
      expect(result.stderr).toContain(
        'STAGE es obligatorio y debe ser "dev" o "prod".',
      );
    },
  );
});
