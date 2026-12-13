import { solidStart } from '@solidjs/start/config';
import { nitro } from 'nitro/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  // base: '/CodingBootcampTestimonialsSlider/',
  plugins: [
    solidStart({ appRoot: './src/app' }),
    nitro({ prerender: { routes: ['/'], crawlLinks: false } }),
  ],
});
