import type { Locale } from '@/i18n/config';
import type { YearMonth } from '@/content/types';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const parse = (ym: YearMonth) => ym.split('-').map(Number) as [number, number];

export function monthsInclusive(start: YearMonth, end: YearMonth) {
  const [y1, m1] = parse(start);
  const [y2, m2] = parse(end);
  return (y2 - y1) * 12 + (m2 - m1) + 1;
}

export function formatDuration(months: number, locale: Locale) {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const [yu, mu] = locale === 'vi' ? ['năm', 'tháng'] : ['yr', 'mo'];
  return [y && `${y} ${yu}`, m && `${m} ${mu}`].filter(Boolean).join(' ');
}

export function formatYearMonth(ym: YearMonth, locale: Locale) {
  const [y, m] = parse(ym);
  return locale === 'vi' ? `Tháng ${m}/${y}` : `${MONTHS[m - 1]} ${y}`;
}

export function formatPeriod(start: YearMonth, end: YearMonth | null, locale: Locale, now = new Date()) {
  const endYm = (end ?? `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`) as YearMonth;
  const endLabel = end ? formatYearMonth(end, locale) : locale === 'vi' ? 'Hiện tại' : 'Present';
  return `${formatYearMonth(start, locale)} — ${endLabel} • ${formatDuration(monthsInclusive(start, endYm), locale)}`;
}
