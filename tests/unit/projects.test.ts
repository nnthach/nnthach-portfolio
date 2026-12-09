import { existsSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { techRegistry } from '@/content/registry';
import { filterProjects, getNeighbors, getProject, getProjects, parseFilter } from '@/lib/projects';

describe('projects', () => {
  test('order matches the spec', () => {
    expect(getProjects().map((p) => p.slug)).toEqual(['artle-bakeshop', 'ask-thach', 'ev-battery-swap', 'ecommerce-bakery', 'buddy-verse']);
  });

  test('every stack key exists in the registry', () => {
    for (const p of getProjects()) for (const k of p.stack) expect(techRegistry[k]).toBeDefined();
  });

  test('buddy verse carries the rebuilt note verbatim', () => {
    expect(getProject('buddy-verse')?.rebuiltNote?.en).toBe(
      "This early version called the AI APIs directly from the app. If I rebuilt it today, I'd move those calls behind a backend proxy so API keys never ship inside the app.",
    );
  });

  test('ev battery swap links only the mobile repo', () => {
    expect(getProject('ev-battery-swap')?.links).toEqual({ github: 'https://github.com/nnthach/EV-Battery-Swap-Mobile' });
  });

  test('parseFilter falls back to all', () => {
    expect(parseFilter('ai')).toBe('ai');
    expect(parseFilter('foo')).toBe('all');
    expect(parseFilter(undefined)).toBe('all');
    expect(parseFilter(['web', 'ai'])).toBe('all');
  });

  test('filterProjects by category', () => {
    expect(filterProjects(getProjects(), 'mobile').map((p) => p.slug)).toEqual(['ev-battery-swap', 'buddy-verse']);
    expect(filterProjects(getProjects(), 'all')).toHaveLength(5);
    expect(filterProjects(getProjects(), 'ai').map((p) => p.slug)).toEqual(['ask-thach', 'ecommerce-bakery', 'buddy-verse']);
  });

  test('neighbors', () => {
    const n = getNeighbors('artle-bakeshop');
    expect(n.prev).toBeUndefined();
    expect(n.next?.slug).toBe('ask-thach');
    expect(getNeighbors('ask-thach').next?.slug).toBe('ev-battery-swap');
    expect(getNeighbors('buddy-verse').next).toBeUndefined();
  });

  test('ask thach links the live app only (the repo is private)', () => {
    expect(getProject('ask-thach')?.links).toEqual({ live: 'https://portfolio-chatbot-olive-one.vercel.app' });
  });

  test('every project has a screenshot and the file exists', () => {
    for (const p of getProjects()) {
      expect(p.image, p.slug).toBe(`/images/projects/${p.slug}.jpg`);
      expect(existsSync(`public${p.image}`), p.image).toBe(true);
    }
  });

  test('unknown slug returns undefined', () => {
    expect(getProject('nope')).toBeUndefined();
  });
});
