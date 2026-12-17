// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Netlify define `URL` en cada build con el dominio principal del sitio.
// TODO: reemplazar el valor de respaldo si se conecta un dominio propio y se buildea fuera de Netlify.
const site = process.env.URL ?? 'https://aldaconstrucciones.netlify.app';

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      lastmod: new Date(),
      changefreq: 'monthly',
    }),
  ],
  image: {
    responsiveStyles: true,
  },
});
