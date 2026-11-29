/**
 * Envoi d'un courriel par l'API Resend (secret RESEND_API_KEY).
 * Sans clé : FORMS_DRY_RUN = "true" (fichier .dev.vars en local) écrit le courriel dans la console ;
 * sinon, l'envoi échoue (SendError).
 */
import { site } from '../src/config/site';
import type { Email } from './emails';

export interface Env {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
  RESEND_API_KEY?: string;
  FORMS_DRY_RUN?: string;
}
export interface Ctx {
  waitUntil: (promise: Promise<unknown>) => void;
}

export class SendError extends Error {}

export async function send(env: Env, mail: Email & { to: string[]; replyTo: string }) {
  if (!env.RESEND_API_KEY) {
    if (env.FORMS_DRY_RUN === 'true') {
      console.log(`[dry-run] À : ${mail.to.join(', ')} | Répondre à : ${mail.replyTo} | Objet : ${mail.subject}\n${mail.text}`);
      return;
    }
    throw new SendError('RESEND_API_KEY manquant');
  }
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: site.forms.from,
      to: mail.to,
      reply_to: mail.replyTo,
      subject: mail.subject,
      html: mail.html,
      text: mail.text,
    }),
  });
  if (!response.ok) throw new SendError(`Resend ${response.status} : ${(await response.text()).slice(0, 300)}`);
}
