import solid from 'vite-plugin-solid';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    projects: [
      {
        test: { name: 'unit', environment: 'node', include: ['src/**/*.unit.ts', 'scripts/**/*.unit.ts'] },
      },
      {
        plugins: [solid()],
        resolve: { conditions: ['development', 'browser'] },
        test: {
          name: 'components',
          environment: 'happy-dom',
          include: ['src/**/*.spec.tsx'],
          setupFiles: ['src/shared/testing/setup.ts'],
        },
      },
      {
        plugins: [solid({ ssr: true })],
        test: { name: 'ssr', environment: 'node', include: ['src/**/*.ssr.tsx'] },
      },
    ],
  },
});
