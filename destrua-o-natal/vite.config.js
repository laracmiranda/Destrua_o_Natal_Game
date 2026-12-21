import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    // host: true expõe o servidor na rede local, para abrir o jogo no celular pelo IP do computador (ex.: http://192.168.0.10:5173).
    host: true,
  },
  build: {
    // O Phaser sozinho tem ~1 MB; sem isso o Vite reclama a cada build.
    chunkSizeWarningLimit: 1600,
  },
});