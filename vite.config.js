import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Multi-page app: every surface has its own HTML entry so its global styles
// (body background, fonts, keyframes) never leak into the others.
//   /          marketing website
//   /app/      customer app
//   /vendor/   vendor (store) app
//   /admin/    operations dashboard
//   /waitlist  pre-launch waitlist (ads landing page), plain HTML + JS
export default defineConfig({
  plugins: [react()],
  build: {
    // Design images live in public/assets, so bundles go somewhere else.
    assetsDir: 'static',
    chunkSizeWarningLimit: 2000,
    rollupOptions: {
      input: {
        website: resolve(__dirname, 'index.html'),
        app: resolve(__dirname, 'app/index.html'),
        vendor: resolve(__dirname, 'vendor/index.html'),
        admin: resolve(__dirname, 'admin/index.html'),
        waitlist: resolve(__dirname, 'waitlist/index.html'),
      },
    },
  },
  server: {
    port: 5173,
  },
});
