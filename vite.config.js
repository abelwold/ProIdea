import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'robots.txt', 'icons/icon-192x192.png', 'icons/icon-512x512.png'],
      workbox: {
        navigateFallback: 'index.html',
        navigateFallbackDenylist: [
          /^\/resume\.(?:pdf|htm)$/,
          /^\/api\//,
          /^\/icons\//,
          /^\/images\//,
          /^\/favicon\.ico$/,
          /^\/robots\.txt$/,
          /^\/sitemap\.xml$/,
        ],
      },
      manifest: {
        name: 'Abel Nerea | Freelance Web Development',
        short_name: 'Abel Nerea',
        start_url: '/',
        display: 'standalone',
        background_color: '#fbfbfe',
        theme_color: '#4936aa',
        description: 'Freelance websites, dashboards and customer tools for small businesses.',
        categories: ['business', 'productivity'],
        icons: [
          { src: '/icons/icon-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512x512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
    }),
  ],
});
