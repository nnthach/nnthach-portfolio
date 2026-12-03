import { describe, expect, test, vi } from 'vitest';
import { contactSchema } from '@/lib/contact/schema';
import { handleContact, type Mailer } from '@/lib/contact/handler';
import { createContactDeps } from '@/lib/contact/deps';

const valid = {
  name: 'Nguyễn Văn Ă',
  email: 'recruiter@example.com',
  subject: 'Hello',
  message: 'Chào Thạch, mình muốn trao đổi về một vị trí.',
  company: '',
  locale: 'vi',
};

const mailer = () => ({ send: vi.fn<Mailer['send']>().mockResolvedValue() });

describe('contactSchema', () => {
  test('accepts Vietnamese text', () => expect(contactSchema.safeParse(valid).success).toBe(true));
  test('rejects whitespace-only message', () =>
    expect(contactSchema.safeParse({ ...valid, message: '          ' }).success).toBe(false));
  test('rejects bad email', () => expect(contactSchema.safeParse({ ...valid, email: 'x' }).success).toBe(false));
  test('rejects 5001-char message', () =>
    expect(contactSchema.safeParse({ ...valid, message: 'a'.repeat(5001) }).success).toBe(false));
  test('empty subject becomes undefined', () =>
    expect(contactSchema.parse({ ...valid, subject: '  ' }).subject).toBeUndefined());
});

describe('handleContact', () => {
  test('sends a valid message with reply-to and diacritics intact', async () => {
    const m = mailer();
    const res = await handleContact(valid, { mailer: m });
    expect(res).toEqual({ status: 200, body: { ok: true } });
    const sent = m.send.mock.calls[0]![0];
    expect(sent.subject).toBe('[Portfolio] Hello — Nguyễn Văn Ă');
    expect(sent.replyTo).toBe('recruiter@example.com');
    expect(sent.text).toContain('Chào Thạch, mình muốn trao đổi về một vị trí.');
    expect(sent.text).toContain('Locale: vi');
  });

  test('missing subject uses "New message"', async () => {
    const m = mailer();
    await handleContact({ ...valid, subject: '' }, { mailer: m });
    expect(m.send.mock.calls[0]![0].subject).toBe('[Portfolio] New message — Nguyễn Văn Ă');
  });

  test('invalid body returns 400 with field errors and does not send', async () => {
    const m = mailer();
    const res = await handleContact({ ...valid, email: 'x' }, { mailer: m });
    expect(res.status).toBe(400);
    expect(res.body.errors?.email).toBeTruthy();
    expect(m.send).not.toHaveBeenCalled();
  });

  test('filled honeypot returns 200 silently', async () => {
    const m = mailer();
    const res = await handleContact({ ...valid, company: 'Spam Inc' }, { mailer: m });
    expect(res.status).toBe(200);
    expect(m.send).not.toHaveBeenCalled();
  });

  test('mailer failure returns 502', async () => {
    const m = { send: vi.fn<Mailer['send']>().mockRejectedValue(new Error('down')) };
    expect((await handleContact(valid, { mailer: m })).status).toBe(502);
  });

  test('html escapes user input', async () => {
    const m = mailer();
    await handleContact({ ...valid, message: '<script>alert(1)</script> hello there' }, { mailer: m });
    expect(m.send.mock.calls[0]![0].html).not.toContain('<script>');
  });

  test('production without RESEND_API_KEY yields 502 instead of pretending to send', async () => {
    const deps = createContactDeps({ NODE_ENV: 'production' });
    expect((await handleContact(valid, deps)).status).toBe(502);
  });
});
