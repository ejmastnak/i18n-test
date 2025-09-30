// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite'
import tailwind from '@astrojs/tailwind';

const env = loadEnv(process.env.NODE_ENV, process.cwd(), "");

export default defineConfig({
  integrations: [tailwind()],
  i18n: {
    locales: env.PUBLIC_SUPPORTED_LOCALES.split(","),
    defaultLocale: env.PUBLIC_DEFAULT_LOCALE,
    routing: "manual",
  },
  vite: {
    resolve: {
      alias: {
        '@': '/src',
      },
    },
  },
});

