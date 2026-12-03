import { ImageResponse } from 'next/og';
import { profile } from '@/content/profile';
import { locales } from '@/i18n/config';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = `${profile.name} — Software Engineer`;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

// shortcut: built-in og font and NT monogram, swap in Sora + the avatar once Thach supplies the photo (Task 13)
export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', gap: 64, padding: 96,
        background: 'linear-gradient(180deg, #121821 0%, #0b0f14 70%)', color: '#eaf3fb' }}>
        <div style={{ width: 220, height: 220, borderRadius: 40, border: '2px solid #2d3b4d', background: '#18202b',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 96, fontWeight: 700, color: '#7dd3fc' }}>NT</div>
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
