import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  root: '..',
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    include: ['Frontend/src/**/__tests__/**/*.test.{js,jsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov'],
      reportsDirectory: 'Frontend/coverage',
    },
  },
});
