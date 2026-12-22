import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true,
    port: 5173,
  },
  build: {
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks: {
          'catalog-vn-asian': ['./src/data/catalog/vn_asian_curated.json'],
          'catalog-global': ['./src/data/catalog/global_verified.json'],
        },
      },
    },
  },
});
