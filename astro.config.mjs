import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://syncitec.com',
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    {
      name: 'exclude-development-playground',
      hooks: {
        'astro:build:done': async ({ logger }) => {
          const { rm } = await import('node:fs/promises');
          await rm(new URL('./dist/design-system/', import.meta.url), {
            recursive: true,
            force: true,
          });
          logger.info('Excluded /design-system/ from production output.');
        },
      },
    },
  ],
});
