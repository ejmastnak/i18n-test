// @ts-check
import { defineConfig } from 'astro/config';
import { LOCALES, DEFAULT_LOCALE, } from '/src/i18n/config';

import sitemap from "./src/integrations/sitemap.js";
import redirects from "./src/integrations/redirects.js";

export default defineConfig({
  i18n: {
    locales: LOCALES,
    defaultLocale: DEFAULT_LOCALE,
    routing: {
      prefixDefaultLocale: true,
    },
  },
  vite: {
    resolve: {
      alias: {
        '@': '/src',
      },
    },
  },
  site: "https://example.com",
  trailingSlash: 'never',
  build: {
    format: 'file'
  },
  integrations: [
    sitemap(),
    redirects(),
  ],
});

