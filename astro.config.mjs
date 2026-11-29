// @ts-check
import { copyFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';

/**
 * Adresse publique du site, utilisée pour les URL canoniques, les balises hreflang,
 * les images de partage (Open Graph) et le sitemap.
 * - Sur Cloudflare (Workers Builds), définissez SITE_URL dans les variables de build : Cloudflare ne la fournit pas.
 * - Pour un build local destiné à la production : SITE_URL=https://www.exemple.ca npm run build.
 * - (URL est la variable fournie par Netlify, ancien hébergeur : conservée sans effet sur Cloudflare.)
 */
const site = process.env.SITE_URL || process.env.URL || 'http://localhost:4321';

if (!process.env.SITE_URL && !process.env.URL && process.argv.includes('build')) {
  console.warn('\n⚠  SITE_URL non défini : les URL canoniques et le sitemap pointeront vers http://localhost:4321.\n');
}

/**
 * Page 404 anglaise pour Cloudflare (`not_found_handling: "404-page"`) : pour /en/xyz/, Cloudflare cherche
 * le 404.html le plus proche en remontant les dossiers (en/404.html, puis 404.html). Astro ne génère
 * qu'en/404/index.html (build.format: 'directory') : on le copie en en/404.html à la fin du build.
 * @type {import('astro').AstroIntegration}
 */
const englishNotFoundPage = {
  name: 'sav3-en-404',
  hooks: {
    'astro:build:done': ({ dir }) => {
      copyFileSync(new URL('en/404/index.html', dir), new URL('en/404.html', dir));
    },
  },
};

export default defineConfig({
  site,
  trailingSlash: 'always',
  integrations: [englishNotFoundPage],
  server: {
    // Domaines de tunnel autorisés pour partager un aperçu local (npm run dev / npm run preview).
    // N'a aucun effet sur le site publié.
    allowedHosts: ['.trycloudflare.com', '.ngrok-free.app', '.ngrok.app', '.devtunnels.ms'],
  },
  build: {
    format: 'directory',
    // Feuilles de style toujours externes : compatible avec la Content-Security-Policy stricte (style-src 'self').
    inlineStylesheets: 'never',
  },
  vite: {
    // `npm run preview` utilise le serveur d'aperçu de Vite, qui a sa propre liste d'hôtes autorisés.
    preview: {
      allowedHosts: ['.trycloudflare.com', '.ngrok-free.app', '.ngrok.app', '.devtunnels.ms'],
    },
    build: {
      // Aucun fichier intégré en data: URI ; tout est servi depuis le domaine du site.
      assetsInlineLimit: 0,
    },
  },
});
