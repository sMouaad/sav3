/**
 * Types minimaux de l'environnement Cloudflare Workers utilisés par worker/ (pour `astro check`,
 * sans ajouter @cloudflare/workers-types, qui entre en conflit avec les types DOM du site).
 */

/* Gabarits de courriels importés comme texte (règle « Text » de wrangler.jsonc). */
declare module '*.hbs' {
  const content: string;
  export default content;
}
declare module '*.txt' {
  const content: string;
  export default content;
}
