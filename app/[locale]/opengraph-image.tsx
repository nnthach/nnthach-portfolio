import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { profile } from '@/content/profile';
import { locales } from '@/i18n/config';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = `${profile.name} — Software Engineer`;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

// shortcut: built-in og font, load Sora here if the preview typography matters
export default async function OgImage() {
  const avatar = `data:image/jpeg;base64,${(await readFile(join(process.cwd(), 'public', profile.avatar!))).toString('base64')}`;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', gap: 64, padding: 96,
        background: 'linear-gradient(180deg, #121821 0%, #0b0f14 70%)', color: '#f8fbfe' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={avatar} width={260} height={260} alt="" style={{ borderRadius: 40, border: '2px solid #2d3b4d' }} />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: -2 }}>{profile.name}</div>
          <div style={{ marginTop: 16, fontSize: 40, color: '#7dd3fc' }}>{profile.title.en}</div>
          <div style={{ marginTop: 32, width: 72, height: 8, borderRadius: 4, background: '#7dd3fc' }} />
        </div>
      </div>
    ),
    size,
  );
}
