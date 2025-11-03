/// <reference types='vitest' />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig(() => ({
  root: __dirname,
  cacheDir: '../../node_modules/.vite/apps/todo-react',
  server: {
    port: 4200,
    host: 'localhost',
  },
  resolve: {
    alias: {
      '@todo-monorepo/shared-types': resolve(__dirname, '../../libs/shared/types/src/index.ts'),
      '@todo-monorepo/shared-data-access': resolve(__dirname, '../../libs/shared/data-access/src/index.ts'),
    },
  },
  preview: {
    port: 4200,
    host: 'localhost',
  },
  plugins: [react()],
  // Uncomment this if you are using workers.
  // worker: {
  //  plugins: [],
  // },
  build: {
    outDir: './dist',
    emptyOutDir: true,
    reportCompressedSize: true,
    commonjsOptions: {
      transformMixedEsModules: true,
    },
  },
}));
