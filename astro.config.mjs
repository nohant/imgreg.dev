import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://imgreg.dev',
  output: 'static',
  build: {
    inlineStylesheets: 'always',
  },
});
