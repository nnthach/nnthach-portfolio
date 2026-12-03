import { contactSchema } from './schema';

export type Mailer = { send(m: { subject: string; text: string; html: string; replyTo: string }): Promise<void> };
export type ContactResponse = { ok: boolean; errors?: Record<string, string> };

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export async function handleContact(
  body: unknown,
  deps: { mailer: Mailer },
): Promise<{ status: 200 | 400 | 502; body: ContactResponse }> {
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) errors[String(issue.path[0])] ??= issue.code;
    return { status: 400, body: { ok: false, errors } };
  }
  const { name, email, subject, message, company, locale } = parsed.data;
  if (company) return { status: 200, body: { ok: true } };

  const text = `From: ${name} <${email}>\nLocale: ${locale}\n\n${message}`;
  const html = `<p><strong>From:</strong> ${escape(name)} &lt;${escape(email)}&gt;<br><strong>Locale:</strong> ${locale}</p><p style="white-space:pre-wrap">${escape(message)}</p>`;
  try {
    await deps.mailer.send({ subject: `[Portfolio] ${subject ?? 'New message'} — ${name}`, text, html, replyTo: email });
    return { status: 200, body: { ok: true } };
  } catch (err) {
    console.error('contact: send failed', err);
    return { status: 502, body: { ok: false } };
  }
}
