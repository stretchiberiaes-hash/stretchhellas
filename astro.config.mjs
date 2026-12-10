import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Dominio definitivo de la web nueva (comprado en IONOS).
// Las alternativas de idioma (hreflang) se declaran en el <head> de cada
// página, porque las URL de ES y EN no comparten slug.
export default defineConfig({
  // Dominio griego pendiente de comprar: se define con SITE_URL al publicar.
  site: process.env.SITE_URL || 'https://dominio-griego-pendiente.gr',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
});
