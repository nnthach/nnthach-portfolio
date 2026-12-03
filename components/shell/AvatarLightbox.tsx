'use client';

import { useRef } from 'react';
import { useTranslations } from 'next-intl';

type Props = { src?: string; name: string };

function Avatar({ src, name, className }: Props & { className: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  if (src) return <img src={src} alt={name} className={`${className} object-cover`} />;
  return <span aria-hidden className={`${className} grid place-items-center bg-gradient-to-br from-line to-card-2 font-heading text-muted`}>NT</span>;
}

export function AvatarLightbox({ src, name }: Props) {
  const t = useTranslations('shell');
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" aria-label={t('viewPhoto')} onClick={() => ref.current?.showModal()}
        className="shrink-0 overflow-hidden rounded-[18px] border border-line transition-transform duration-300 hover:scale-[1.03]">
        <Avatar src={src} name={name} className="size-20 text-2xl desk:size-28 desk:text-3xl" />
      </button>
      {/* native dialog: Esc closes it and focus returns to the opener */}
      <dialog ref={ref} aria-label={name} onClick={(e) => e.target === ref.current && ref.current?.close()}
        className="lightbox m-auto rounded-[22px] bg-transparent p-0 backdrop:bg-black/60 backdrop:backdrop-blur-sm">
        <Avatar src={src} name={name} className="size-72 rounded-[22px] text-7xl md:size-96" />
        <button type="button" onClick={() => ref.current?.close()} className="sr-only focus:not-sr-only">{t('closePhoto')}</button>
      </dialog>
    </>
  );
}
