import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@ftn/design-system/tokens.css': path.resolve(__dirname, '../shared/design-system/src/tokens.css'),
      '@ftn/design-system': path.resolve(__dirname, '../shared/design-system/src/index.ts'),
      react: path.resolve(__dirname, 'node_modules/react'),
      'react-dom': path.resolve(__dirname, 'node_modules/react-dom')
    }
  },
  build: { sourcemap: false, outDir: 'dist', minify: 'esbuild' },
  server: {
    port: 5179,
    proxy: { '/owner': 'http://127.0.0.1:8787' }
  }
});