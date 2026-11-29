/**
 * Gabarits des courriels (design Claude Design, docs/courriles exemples/, intégré le 29/11/2026).
 * Les fichiers de worker/courriels/ sont importés comme texte (règle « Text » de wrangler.jsonc). HTML en .hbs (le type « *.html » est déjà pris par Astro), texte brut en .txt.
 *
 * Les gabarits utilisent un sous-ensemble de la syntaxe Handlebars : {{variable}}, {{#if x}}…{{/if}},
 * {{#each lignes}}…{{this.champ}}…{{/each}}, sans imbrication. Handlebars lui-même ne peut pas compiler
 * dans un Worker (new Function interdit) : ce petit moteur suffit et n'ajoute aucune dépendance.
 * Pour modifier un courriel : modifier le gabarit dans worker/courriels/ (et sa version .txt).
 */
import AFrHtml from './courriels/A-soumission-equipe.fr.hbs';
import AFrText from './courriels/A-soumission-equipe.fr.txt';
import BFrHtml from './courriels/B-soumission-client.fr.hbs';
import BFrText from './courriels/B-soumission-client.fr.txt';
import BEnHtml from './courriels/B-soumission-client.en.hbs';
import BEnText from './courriels/B-soumission-client.en.txt';
import CFrHtml from './courriels/C-candidature-equipe.fr.hbs';
import CFrText from './courriels/C-candidature-equipe.fr.txt';
import DFrHtml from './courriels/D-candidature-client.fr.hbs';
import DFrText from './courriels/D-candidature-client.fr.txt';
import DEnHtml from './courriels/D-candidature-client.en.hbs';
import DEnText from './courriels/D-candidature-client.en.txt';
import subjects from './courriels/objets.json';

export type TemplateName = keyof typeof templates;

const templates = {
  'A-soumission-equipe.fr': { html: AFrHtml, text: AFrText },
  'B-soumission-client.fr': { html: BFrHtml, text: BFrText },
  'B-soumission-client.en': { html: BEnHtml, text: BEnText },
  'C-candidature-equipe.fr': { html: CFrHtml, text: CFrText },
  'D-candidature-client.fr': { html: DFrHtml, text: DFrText },
  'D-candidature-client.en': { html: DEnHtml, text: DEnText },
};

export type TemplateData = Record<string, unknown>;

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

/** Vrai au sens de Handlebars : ni vide, ni tableau vide, ni false/null/undefined/0. */
const truthy = (v: unknown) => (Array.isArray(v) ? v.length > 0 : Boolean(v));

function lookup(data: TemplateData, key: string, item?: unknown): unknown {
  if (key.startsWith('this.')) return item && typeof item === 'object' ? (item as Record<string, unknown>)[key.slice(5)] : undefined;
  return data[key];
}

/** Rend un gabarit. `escape` : true pour le HTML (valeurs échappées une seule fois, ici), false pour le texte et l'objet. */
export function render(template: string, data: TemplateData, escape: boolean): string {
  // Les valeurs sont mises de côté et réinsérées à la fin : un texte saisi par un client qui contiendrait
  // « {{…}} » n'est donc jamais interprété comme une variable.
  const slots: string[] = [];
  const value = (key: string, item?: unknown) => {
    const v = lookup(data, key, item);
    const s = v === undefined || v === null ? '' : String(v);
    slots.push(escape ? escapeHtml(s) : s);
    return `\u0000${slots.length - 1}\u0000`;
  };
  // 1. Boucles (le contenu ne référence que {{this.x}} et les variables globales).
  let out = template.replace(/\{\{#each (\w+)\}\}([\s\S]*?)\{\{\/each\}\}/g, (_, key: string, inner: string) => {
    const list = data[key];
    return Array.isArray(list)
      ? list.map((item) => inner.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (__, k: string) => value(k, item))).join('')
      : '';
  });
  // 2. Conditions (non imbriquées).
  out = out.replace(/\{\{#if (\w+)\}\}([\s\S]*?)\{\{\/if\}\}/g, (_, key: string, inner: string) => (truthy(data[key]) ? inner : ''));
  // 3. Variables.
  out = out.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, k: string) => value(k));
  return out.replace(/\u0000(\d+)\u0000/g, (_, i: string) => slots[Number(i)]);
}

/** Objet, HTML et texte d'un courriel. */
export function renderEmail(name: TemplateName, data: TemplateData) {
  const t = templates[name];
  return {
    subject: render((subjects as Record<string, string>)[name], data, false).replace(/[\r\n\t]+/g, ' ').slice(0, 200),
    html: render(t.html, data, true),
    text: render(t.text, data, false),
  };
}
