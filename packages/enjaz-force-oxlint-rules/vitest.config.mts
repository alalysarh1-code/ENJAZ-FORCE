import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    root: 'packages/enjaz-force-oxlint-rules',
    include: ['rules/**/*.spec.ts'],
    globals: true,
  },
});
