// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO: reemplazar por el dominio propio (.com.py) cuando esté registrado.
export default defineConfig({
  site: 'https://madeja.onrender.com',
  integrations: [sitemap()],
});
