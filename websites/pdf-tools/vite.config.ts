import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@ftn/design-system/tokens.css': path.resolve(__dirname, '../../shared/design-system/src/tokens.css'),
      '@ftn/design-system': path.resolve(__dirname, '../../shared/design-system/src/index.ts'),
      '@ftn/seo-utilities': path.resolve(__dirname, '../../shared/seo-utilities/src/index.ts'),
      '@ftn/common-components': path.resolve(__dirname, '../../shared/common-components/src/index.ts'),
      react: path.resolve(__dirname, 'node_modules/react'),
      'react-dom': path.resolve(__dirname, 'node_modules/react-dom')
    }
  },
  build: { sourcemap: false, outDir: 'dist', minify: 'esbuild' }
});