// vitest.config.ts or vitest.config.js
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,  // <--- ADD THIS LINE!
    environment: 'jsdom',
    setupFiles: './src/setupTests.js'
  },
});
