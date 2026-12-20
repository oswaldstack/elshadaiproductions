import prerender from './scripts/prerender.mjs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  appType: 'mpa',
  plugins: [react(), prerender()],
  server: {
    watch: {
      ignored: ['**/.agents/**'],
    },
  },
});
