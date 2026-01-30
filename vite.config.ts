/// <reference types="vitest" />
/// <reference types="vite/client" />

import fs from 'node:fs';
import path from 'node:path';

import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';
import { defineConfig, loadEnv, type UserConfig } from 'vite';
import viteCompression from 'vite-plugin-compression';

/* Common Config for both PROD and DEV mode */
const commonConfig: UserConfig = {
  plugins: [
    react(),
    tailwindcss(),
    viteCompression({
      algorithm: 'gzip',
      deleteOriginFile: false,
    }),
    visualizer({
      brotliSize: true,
      gzipSize: true,
      open: false,
      sourcemap: false,
      filename: 'dist/stats.html',
    }),
  ],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    css: true,
    testTimeout: 5000,
    reporters: ['verbose'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html', 'lcov'],
      reportsDirectory: './coverage',
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    host: 'app.todoapp.local',
  },
};

export default defineConfig(({ mode }): UserConfig => {
  /* Load environment variables based on the mode */
  const env = loadEnv(mode, process.cwd(), '');
  const PORT = parseInt(env.PORT) || 5173;

  /* Build HTTPS config from environment variables */
  const httpsKeyPath = env.VITE_SSL_KEY_PATH;
  const httpsCertPath = env.VITE_SSL_CERT_PATH;
  const httpsConfig =
    httpsKeyPath && httpsCertPath
      ? {
          key: fs.readFileSync(path.resolve(__dirname, httpsKeyPath)),
          cert: fs.readFileSync(path.resolve(__dirname, httpsCertPath)),
        }
      : undefined;

  const serverConfig = {
    ...commonConfig.server,
    strictPort: true,
    port: PORT,
    ...(httpsConfig && { https: httpsConfig }),
  };

  /* Production-specific configuration */
  if (mode === 'production') {
    return {
      ...commonConfig,
      build: {
        sourcemap: 'hidden',
        minify: 'esbuild',
      },
      server: serverConfig,
    };
  }

  /* Development-specific configuration */
  if (mode === 'development') {
    return {
      ...commonConfig,
      build: {
        sourcemap: 'inline',
      },
      server: serverConfig,
    };
  }

  return {
    ...commonConfig,
    server: serverConfig,
  };
});
