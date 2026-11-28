import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg'],
      manifest: {
        name: 'AbueliA — Aprende IA Sin Miedo',
        short_name: 'AbueliA',
        description:
          'Educación multiversal e interactiva sobre Inteligencia Artificial para Colombia, centrada en personas mayores y adaptable por edad.',
        theme_color: '#0F4C81',
        background_color: '#FAF6F0',
        display: 'standalone',
        lang: 'es-CO',
        icons: [
          {
            src: 'icon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,json}'],
      },
    }),
  ],
});
