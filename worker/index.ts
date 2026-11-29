/**
 * Worker Cloudflare du site (D39). Le site reste statique : ce script ne reçoit que /api/*
 * (voir `run_worker_first` dans wrangler.jsonc) ; tout le reste est servi par ASSETS.
 *
 * POST /api/soumission  → courriel à l'équipe (site.forms.quoteTo) [+ confirmation au client]
 * POST /api/candidature → courriel à l'équipe (site.forms.careersTo) [+ confirmation au candidat]
 * La confirmation n'est envoyée que si site.forms.sendConfirmation est vrai (désactivée : plan gratuit, D41).
 *
 * Envoi par le service de courriel de Cloudflare (liaison EMAIL, worker/mail.ts ; D41). Si l'envoi à l'équipe
 * échoue (domaine pas encore activé, par exemple), le formulaire affiche un autre moyen de joindre l'entreprise.
 *
 * Réponse : JSON pour l'envoi en arrière-plan (scripts/forms.ts, en-tête Accept: application/json) ;
 * redirection 303 vers la page Merci pour l'envoi classique sans JavaScript.
 */
import { site } from '../src/config/site';
import { useT } from '../src/i18n';
import { path, type Lang } from '../src/i18n/routes';
import { clientEmail, teamEmail } from './emails';
import { parseSubmission, ValidationError, type FormName } from './forms';
import { send, type Ctx, type Env } from './mail';

const FORMS: Record<string, FormName> = { '/api/soumission': 'soumission', '/api/candidature': 'candidature' };
const MAX_BODY = 32 * 1024;

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });

/** Page d'erreur minimale pour l'envoi sans JavaScript. */
function errorPage(lang: Lang, status: number, form: FormName) {
  const t = useT(lang);
  const message = t.forms.errors.failed.replace('{phone}', site.contact.phone ?? '').replace('{email}', site.contact.email ?? '');
  const back = path(form === 'soumission' ? 'quote' : 'careers', lang);
  return new Response(
    `<!doctype html><html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>SAV3GROUP</title>` +
      `<body style="font-family:Arial,sans-serif;max-width:36rem;margin:4rem auto;padding:0 1rem;color:#0f1e36;line-height:1.6">` +
      `<p>${message.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</p><p><a href="${back}" style="color:#136d9d">${t.forms.backToForm}</a></p></body></html>`,
    { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } },
  );
}

async function handleForm(request: Request, env: Env, ctx: Ctx, form: FormName): Promise<Response> {
  const wantsJson = (request.headers.get('Accept') ?? '').includes('application/json');
  const origin = new URL(request.url).origin;

  // Formulaires du site seulement (même origine), corps de taille raisonnable.
  const from = request.headers.get('Origin');
  if (from && from !== origin) return json(403, { ok: false, error: 'origin' });
  if (Number(request.headers.get('Content-Length') ?? 0) > MAX_BODY) return json(413, { ok: false, error: 'size' });

  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return json(400, { ok: false, error: 'body' });
  }
  const lang: Lang = data.get('langue') === 'en' ? 'en' : 'fr';
  const done = () => (wantsJson ? json(200, { ok: true }) : Response.redirect(`${origin}${path('thanks', lang)}`, 303));

  // Piège à robots : champ invisible rempli → on fait comme si tout allait bien, sans rien envoyer.
  if (typeof data.get('bot-field') === 'string' && data.get('bot-field') !== '') return done();

  let submission;
  try {
    submission = parseSubmission(form, data);
  } catch (error) {
    if (error instanceof ValidationError) return wantsJson ? json(400, { ok: false, error: 'invalid', field: error.message }) : errorPage(lang, 400, form);
    throw error;
  }

  const now = new Date();
  try {
    // 1. L'équipe doit recevoir la demande : sinon, échec visible pour le client.
    await send(env, {
      ...teamEmail(submission, origin, now),
      to: form === 'soumission' ? site.forms.quoteTo : site.forms.careersTo,
      replyTo: submission.email,
    });
  } catch (error) {
    console.error(`Envoi à l'équipe impossible (${form}) :`, error instanceof Error ? error.message : error);
    return wantsJson ? json(502, { ok: false, error: 'send' }) : errorPage(lang, 502, form);
  }

  // 2. Confirmation au client (si activée, site.forms.sendConfirmation) : en arrière-plan ;
  //    un échec ne remet pas en cause la demande, déjà transmise.
  if (site.forms.sendConfirmation) ctx.waitUntil(
    send(env, { ...clientEmail(submission, origin), to: [submission.email], replyTo: site.forms.replyTo }).catch((error) =>
      console.error(`Confirmation au client impossible (${form}) :`, error instanceof Error ? error.message : error),
    ),
  );

  return done();
}

export default {
  async fetch(request: Request, env: Env, ctx: Ctx): Promise<Response> {
    const url = new URL(request.url);
    const form = FORMS[url.pathname.replace(/\/$/, '')];
    if (form) {
      if (request.method !== 'POST') return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
      return handleForm(request, env, ctx, form);
    }
    if (url.pathname.startsWith('/api/')) return json(404, { ok: false, error: 'not-found' });
    return env.ASSETS.fetch(request);
  },
};
