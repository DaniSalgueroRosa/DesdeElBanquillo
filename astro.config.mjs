// @ts-check
import { defineConfig } from 'astro/config';

// La URL definitiva se cambia en la fase 5 (Cloudflare Pages) y al registrar el dominio.
export default defineConfig({
  site: 'https://desdeelbanquillo.pages.dev',
  trailingSlash: 'ignore',
});
