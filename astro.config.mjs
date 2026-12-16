import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://abonnement-iptv.cloud',
  output: 'static',
  trailingSlash: 'always',
  adapter: cloudflare({
    imageService: 'compile'
  }),
  integrations: [
    sitemap({
      filter: (page) => {
        const excluded = [
          '/404',
          '/admin',
          '/landing-v2/',
          '/landing-v3/',
          '/privacy/',
          '/terms/',
          '/dmca/',
          '/disclaimer/',
          '/refund/'
        ];
        return !excluded.some((path) => page.includes(path));
      },
      serialize(item) {
        if (item.url === 'https://abonnement-iptv.cloud/') {
          item.priority = 1.0;
        } else if (
          item.url.includes('/iptv-premium/') ||
          item.url.includes('/abonnement-iptv-12-mois/') ||
          item.url.includes('/meilleur-iptv/') ||
          item.url.includes('/french-iptv/')
        ) {
          item.priority = 0.9;
        } else if (item.url.includes('/guides/') || item.url.includes('/compare/')) {
          item.priority = 0.8;
        } else {
          item.priority = 0.7;
        }
        return item;
      }
    })
  ],
  vite: {
    plugins: [tailwindcss()]
  },
  build: {
    inlineStylesheets: 'auto'
  }
});
