// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO: reemplazar por el dominio real (.com.py) cuando esté registrado.
export default defineConfig({
  site: 'https://madeja.com.py',
  integrations: [sitemap()],
});
