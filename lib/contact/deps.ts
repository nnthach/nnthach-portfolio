import { Resend } from 'resend';
import type { Mailer } from './handler';

type Env = { RESEND_API_KEY?: string; CONTACT_TO_EMAIL?: string; NODE_ENV?: string };

// shortcut: no rate limiting, add Upstash if spam gets past the honeypot
export function createContactDeps(env: Env): { mailer: Mailer } {
  const { RESEND_API_KEY: key, CONTACT_TO_EMAIL: to = 'nguyenngocthach2301@gmail.com', NODE_ENV } = env;
  if (key) {
    const resend = new Resend(key);
    return {
      mailer: {
        async send(m) {
          // onboarding@resend.dev only delivers to the Resend account owner until a domain is verified
          const { error } = await resend.emails.send({ from: 'Portfolio <onboarding@resend.dev>', to, ...m });
          if (error) throw new Error(error.message);
        },
      },
    };
  }
  return {
    mailer: {
      async send(m) {
        if (NODE_ENV === 'production') throw new Error('RESEND_API_KEY is not set');
        console.info('[contact:dev mailer]', m.subject, '\n', m.text);
      },
    },
  };
}
