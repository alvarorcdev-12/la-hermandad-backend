import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    env: { STAGE: 'dev' },
    include: ['test/openapi.test.ts', 'test/environment.test.ts'],
  },
});
