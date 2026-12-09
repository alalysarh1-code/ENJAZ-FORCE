import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    root: 'packages/enjaz-force-docs',
    include: ['scripts/**/*.spec.ts'],
    globals: true,
  },
});
