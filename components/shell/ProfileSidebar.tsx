'use client';

import { useState } from 'react';
import { ChevronDown, Clock, Download, Mail, MapPin, Phone } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { siGithub } from 'simple-icons';
import { profile } from '@/content/profile';
import type { Locale } from '@/i18n/config';
import { l } from '@/lib/l10n';
import { Icon } from '@/components/ui/Icon';
import { CopyButton } from '@/components/ui/CopyButton';
import { AvatarLightbox } from './AvatarLightbox';
import { LocalClock } from './LocalClock';
import { LocaleSwitch } from './LocaleSwitch';

const LINKEDIN_PATH =
  'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z';

function Row({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <li className="flex min-w-0 items-center gap-3">
      <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-card-2 text-accent">{icon}</span>
      <div className="min-w-0">
        <p className="text-[11px] uppercase tracking-[0.08em] text-muted">{label}</p>
        <div className="truncate text-sm text-text desk:text-[13px]">{children}</div>
      </div>
    </li>
  );
}

export function ProfileSidebar() {
  const t = useTranslations('shell');
  const locale = useLocale() as Locale;
  const [open, setOpen] = useState(false);

  return (
    <aside className="relative rounded-card border border-line bg-card p-4 md:p-6 desk:sticky desk:top-[60px] desk:w-[330px] desk:shrink-0 desk:p-7">
      <div className="flex items-center gap-4 desk:flex-col desk:text-center">
        <AvatarLightbox src={profile.avatar} photo={profile.photo} name={profile.name} />
        <div className="min-w-0">
          <h2 className="text-lg font-medium md:text-xl">{profile.name}</h2>
          <p className="mt-2 inline-block rounded-full bg-card-2 px-3 py-1 text-xs text-muted">{l(profile.title, locale)}</p>
        </div>
      </div>

      <button type="button" aria-expanded={open} aria-controls="profile-more" onClick={() => setOpen((o) => !o)}
        className="absolute right-0 top-0 flex items-center gap-1 rounded-bl-[14px] rounded-tr-card bg-card-2 px-3 py-2 text-xs text-accent desk:hidden">
        <span className="hidden sm:inline">{t('showContacts')}</span>
        <span className="sr-only sm:hidden">{t('showContacts')}</span>
        <ChevronDown size={14} aria-hidden className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      <div id="profile-more" className={`${open ? 'block' : 'hidden'} desk:block`}>
        <hr className="my-5 border-line" />
        <ul className="grid gap-4 md:max-desk:grid-cols-2">
          <Row icon={<Mail size={16} aria-hidden />} label={t('email')}>
            <CopyButton text={profile.email} label={`${t('copyEmail')} ${profile.email}`} labelCopied={t('copied')} labelFailed={t('copyFailed')}
              className="block max-w-full truncate">{profile.email}</CopyButton>
          </Row>
          <Row icon={<Phone size={16} aria-hidden />} label={t('phone')}>
            <a href={profile.phoneHref} className="hover:text-accent">{profile.phone}</a>
          </Row>
          <Row icon={<MapPin size={16} aria-hidden />} label={t('location')}>{l(profile.location, locale)}</Row>
          <Row icon={<Clock size={16} aria-hidden />} label={t('localTime')}><LocalClock /></Row>
        </ul>
        <hr className="my-5 border-line" />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ul aria-label={t('social')} className="flex gap-2">
            <li><a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"
              className="grid size-9 place-items-center rounded-[10px] bg-card-2 text-muted transition-[color,translate] duration-200 hover:-translate-y-0.5 hover:text-accent motion-reduce:hover:translate-y-0"><Icon icon={siGithub} /></a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
              className="grid size-9 place-items-center rounded-[10px] bg-card-2 text-muted transition-[color,translate] duration-200 hover:-translate-y-0.5 hover:text-accent motion-reduce:hover:translate-y-0">
              <svg aria-hidden viewBox="0 0 24 24" width={16} height={16} fill="currentColor"><path d={LINKEDIN_PATH} /></svg></a></li>
          </ul>
          <LocaleSwitch />
        </div>
        <a href={profile.cvPath} download
          className="group mt-5 flex items-center justify-center gap-2 rounded-btn border border-line px-4 py-2.5 font-heading text-sm font-semibold text-text transition-colors hover:border-accent-dim hover:text-accent">
          <Download size={16} aria-hidden className="transition-transform duration-200 group-hover:translate-y-0.5 motion-reduce:transform-none" /> {t('downloadCv')}
        </a>
      </div>
    </aside>
  );
}
