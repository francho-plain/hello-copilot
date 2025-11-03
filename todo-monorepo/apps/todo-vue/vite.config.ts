/// <reference types='vitest' />
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'path';

export default defineConfig(() => ({
  root: __dirname,
  cacheDir: '../../node_modules/.vite/apps/todo-vue',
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
    port: 4300,
    host: 'localhost',
  },
  plugins: [vue()],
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
