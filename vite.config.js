import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        login: resolve(process.cwd(), 'startups/login/index.html'),
        estante: resolve(process.cwd(), 'startups/estante/estante.html'),
        livro: resolve(process.cwd(), 'startups/tempo lido/livro.html'),
        progressoLeitura: resolve(process.cwd(), 'startups/tempo lido/progresso.html'),
        temporizador: resolve(process.cwd(), 'startups/temporizador/tempo.html'),
      },
    },
  },
});
