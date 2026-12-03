import { expect, test } from 'vitest';
import { formatDuration, formatPeriod, monthsInclusive } from '@/lib/dates';

test('monthsInclusive counts both ends', () => {
  expect(monthsInclusive('2026-05', '2026-10')).toBe(6);
  expect(monthsInclusive('2026-03', '2026-05')).toBe(3);
  expect(monthsInclusive('2025-01', '2025-04')).toBe(4);
});

test('formatDuration en/vi', () => {
  expect(formatDuration(6, 'en')).toBe('6 mo');
  expect(formatDuration(22, 'en')).toBe('1 yr 10 mo');
  expect(formatDuration(12, 'en')).toBe('1 yr');
  expect(formatDuration(6, 'vi')).toBe('6 tháng');
  expect(formatDuration(22, 'vi')).toBe('1 năm 10 tháng');
});

test('formatPeriod en/vi', () => {
  expect(formatPeriod('2026-05', '2026-10', 'en')).toBe('May 2026 — Oct 2026 • 6 mo');
  expect(formatPeriod('2026-05', '2026-10', 'vi')).toBe('Tháng 5/2026 — Tháng 10/2026 • 6 tháng');
});

test('formatPeriod open-ended uses Present', () => {
  const now = new Date('2026-12-15');
  expect(formatPeriod('2026-11', null, 'en', now)).toBe('Nov 2026 — Present • 2 mo');
  expect(formatPeriod('2026-11', null, 'vi', now)).toBe('Tháng 11/2026 — Hiện tại • 2 tháng');
});
