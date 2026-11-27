import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  root: path.join(__dirname, 'web'),
  plugins: [react(), tailwindcss()],
  server: {
    port: 5175,
    proxy: {
      '/api': 'http://127.0.0.1:3050',
      '/jabar-assets': 'http://127.0.0.1:3050'
    }
  },
  build: {
    outDir: path.join(__dirname, 'web', 'dist'),
    emptyOutDir: true
  }
});
