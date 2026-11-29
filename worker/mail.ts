/**
 * Envoi d'un courriel par le service de courriel intégré à Cloudflare (liaison `send_email` « EMAIL »,
 * déclarée dans wrangler.jsonc ; D41). Aucune clé ni compte externe : il suffit que le domaine
 * de l'expéditeur soit activé une fois dans Cloudflare (docs/envoi-courriels.md).
 * En local, `wrangler dev` simule la liaison : les courriels sont écrits dans la console, rien n'est envoyé.
 */
import { site } from '../src/config/site';
import type { Email } from './emails';

/** Sous-ensemble de l'API `SendEmail` de Cloudflare utilisé ici. */
interface SendEmail {
  send(message: {
    from: string | { email: string; name: string };
    to: string | string[];
    replyTo?: string;
    subject: string;
    html?: string;
    text?: string;
  }): Promise<{ messageId: string }>;
}

export interface Env {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
  EMAIL?: SendEmail;
}
export interface Ctx {
  waitUntil: (promise: Promise<unknown>) => void;
}

export class SendError extends Error {}

export async function send(env: Env, mail: Email & { to: string[]; replyTo: string }) {
  if (!env.EMAIL) throw new SendError('liaison EMAIL (send_email) absente');
  try {
    await env.EMAIL.send({
      from: site.forms.from,
      to: mail.to,
      replyTo: mail.replyTo,
      subject: mail.subject,
      html: mail.html,
      text: mail.text,
    });
  } catch (error) {
    // Les erreurs de Cloudflare portent un `code` (ex. E_SENDER_DOMAIN_NOT_CONFIGURED, E_RECIPIENT_NOT_ALLOWED).
    const code = (error as { code?: string }).code;
    throw new SendError(`${code ?? 'erreur'} : ${error instanceof Error ? error.message : String(error)}`);
  }
}
