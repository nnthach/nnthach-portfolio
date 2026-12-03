'use client';

import { useRef, useState, type FormEvent } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { CheckCircle2, Send } from 'lucide-react';
import { contactSchema } from '@/lib/contact/schema';
import { profile } from '@/content/profile';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';

type Field = 'name' | 'email' | 'subject' | 'message';
const fields: { name: Field; type?: string; textarea?: boolean; autoComplete?: string; optional?: boolean }[] = [
  { name: 'name', autoComplete: 'name' },
  { name: 'email', type: 'email', autoComplete: 'email' },
  { name: 'subject', optional: true },
  { name: 'message', textarea: true },
];
const input = 'w-full rounded-btn border border-line bg-card-2 px-4 py-3 text-sm text-text placeholder:text-muted/70 transition-colors focus:border-accent-dim aria-[invalid=true]:border-red-400/60';

export function ContactForm() {
  const t = useTranslations('contact');
  const locale = useLocale();
  const toast = useToast();
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  const busy = useRef(false); // state updates are async; the ref blocks a second click in the same tick

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy.current) return;
    const data = { ...Object.fromEntries(new FormData(e.currentTarget)), locale };
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) next[issue.path[0] as Field] ??= t(`errors.${String(issue.path[0])}`);
      setErrors(next);
      return;
    }
    setErrors({});
    busy.current = true;
    setState('sending');
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error(String(res.status));
      setState('sent');
      toast.show(t('sent'));
    } catch {
      setState('failed');
    } finally {
      busy.current = false;
    }
  }

  if (state === 'sent') {
    return (
      <div className="rounded-card border border-line bg-card-2 p-6 text-center">
        <CheckCircle2 size={28} className="mx-auto text-accent" aria-hidden />
        <p className="mt-3 font-semibold">{t('sent')}</p>
        <p className="mt-1 text-sm text-muted">{t('sentText')}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      {fields.map((f) => {
        const id = `contact-${f.name}`;
        const err = errors[f.name];
        const props = {
          id, name: f.name, autoComplete: f.autoComplete,
          'aria-invalid': err ? true : undefined,
          'aria-describedby': `${id}-error`,
          className: input,
        };
        return (
          <div key={f.name} className={f.textarea || f.name === 'subject' ? 'sm:col-span-2' : ''}>
            <label htmlFor={id} className="mb-1.5 block text-sm text-muted">
              {t(`fields.${f.name}`)}{f.optional && <span className="text-muted/70"> {t('optional')}</span>}
            </label>
            {f.textarea ? <textarea rows={6} {...props} /> : <input type={f.type ?? 'text'} {...props} />}
            <p id={`${id}-error`} aria-live="polite" className="mt-1 min-h-5 text-xs text-red-300">{err}</p>
          </div>
        );
      })}
      {/* honeypot: hidden from people and assistive tech, bots fill it */}
      <div aria-hidden className="hidden">
        <input name="company" tabIndex={-1} autoComplete="off" />
      </div>
      {state === 'failed' && (
        <p role="alert" className="sm:col-span-2 rounded-btn border border-red-400/40 bg-card-2 px-4 py-3 text-sm text-red-200">
          {t('failed')} <a href={`mailto:${profile.email}`} className="underline hover:text-accent">{profile.email}</a>
        </p>
      )}
      <div className="sm:col-span-2 flex justify-end">
        <Button type="submit" variant="secondary" disabled={state === 'sending'} className="disabled:opacity-60">
          <Send size={16} aria-hidden />{state === 'sending' ? t('sending') : t('send')}
        </Button>
      </div>
    </form>
  );
}
