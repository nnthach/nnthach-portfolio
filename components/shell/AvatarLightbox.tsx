'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { useTranslations } from 'next-intl';

type Props = { src?: string; photo?: string; name: string };

const Monogram = ({ className }: { className: string }) => (
  <span aria-hidden className={`${className} grid place-items-center bg-gradient-to-br from-line to-card-2 font-heading text-muted`}>NT</span>
);

export function AvatarLightbox({ src, photo, name }: Props) {
  const t = useTranslations('shell');
  const ref = useRef<HTMLDialogElement>(null);
  const full = photo ?? src;
  return (
    <>
      <button type="button" aria-label={t('viewPhoto')} onClick={() => ref.current?.showModal()}
        className="shrink-0 overflow-hidden rounded-[18px] border border-line transition-transform duration-300 hover:scale-[1.03]">
        {src
          ? <Image src={src} alt={name} width={112} height={112} sizes="(min-width: 1250px) 112px, 80px" loading="eager" className="size-20 object-cover desk:size-28" />
          : <Monogram className="size-20 text-2xl desk:size-28 desk:text-3xl" />}
      </button>
      {/* native dialog: Esc closes it and focus returns to the opener */}
      <dialog ref={ref} aria-label={name} onClick={(e) => e.target === ref.current && ref.current?.close()}
        className="lightbox m-auto rounded-[22px] bg-transparent p-0 backdrop:bg-black/60 backdrop:backdrop-blur-sm">
        {full
          ? <Image src={full} alt={name} width={800} height={1200} sizes="(min-width: 768px) 512px, 90vw" loading="lazy"
              className="h-auto max-h-[85vh] w-auto max-w-[90vw] rounded-[22px] object-contain" />
          : <Monogram className="size-72 rounded-[22px] text-7xl md:size-96" />}
        <button type="button" onClick={() => ref.current?.close()} className="sr-only focus:not-sr-only">{t('closePhoto')}</button>
      </dialog>
    </>
  );
}
