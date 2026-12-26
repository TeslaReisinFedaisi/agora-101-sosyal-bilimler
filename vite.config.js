import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/agora-101-sosyal-bilimler/' : '/',
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
  },
});
