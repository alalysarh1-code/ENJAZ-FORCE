import path from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: {
      '@/': `${path.resolve(__dirname, 'src')}/`,
    },
  },
  test: {
    name: 'enjaz-force-cli',
    environment: 'node',
    include: ['src/**/*.spec.ts'],
  },
});
