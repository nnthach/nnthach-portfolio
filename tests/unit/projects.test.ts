import { describe, expect, test } from 'vitest';
import { techRegistry } from '@/content/registry';
import { filterProjects, getNeighbors, getProject, getProjects, parseFilter } from '@/lib/projects';

describe('projects', () => {
  test('order matches the spec', () => {
    expect(getProjects().map((p) => p.slug)).toEqual(['artle-bakeshop', 'ecommerce-bakery', 'ev-battery-swap', 'buddy-verse']);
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
    expect(filterProjects(getProjects(), 'all')).toHaveLength(4);
  });

  test('neighbors', () => {
    const n = getNeighbors('artle-bakeshop');
    expect(n.prev).toBeUndefined();
    expect(n.next?.slug).toBe('ecommerce-bakery');
    expect(getNeighbors('buddy-verse').next).toBeUndefined();
  });

  test('unknown slug returns undefined', () => {
    expect(getProject('nope')).toBeUndefined();
  });
});
