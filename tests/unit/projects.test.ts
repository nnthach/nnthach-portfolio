import { existsSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { techRegistry } from '@/content/registry';
import { filterProjects, getNeighbors, getProject, getProjects, parseFilter } from '@/lib/projects';

describe('projects', () => {
  test('order matches the spec', () => {
    expect(getProjects().map((p) => p.slug)).toEqual(['artle-bakeshop', 'ask-thach', 'ev-battery-swap', 'ecommerce-bakery', 'buddy-verse', 'toyshelf']);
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
    expect(filterProjects(getProjects(), 'mobile').map((p) => p.slug)).toEqual(['ev-battery-swap', 'buddy-verse', 'toyshelf']);
    expect(filterProjects(getProjects(), 'all')).toHaveLength(6);
    expect(filterProjects(getProjects(), 'ai').map((p) => p.slug)).toEqual(['ask-thach', 'ecommerce-bakery', 'buddy-verse']);
  });

  test('neighbors', () => {
    const n = getNeighbors('artle-bakeshop');
    expect(n.prev).toBeUndefined();
    expect(n.next?.slug).toBe('ask-thach');
    expect(getNeighbors('ask-thach').next?.slug).toBe('ev-battery-swap');
    expect(getNeighbors('buddy-verse').next?.slug).toBe('toyshelf');
    expect(getNeighbors('toyshelf').next).toBeUndefined();
  });

  test('ask thach links the live app only (the repo is private)', () => {
    expect(getProject('ask-thach')?.links).toEqual({ live: 'https://portfolio-chatbot-olive-one.vercel.app' });
  });

  test('toyshelf links the live web portal and its repo', () => {
    expect(getProject('toyshelf')?.links).toEqual({ live: 'https://toy-shelf-management.vercel.app', github: 'https://github.com/nnthach/ToyShelf-Management' });
  });

  test('toyshelf is a team project whose .NET + MySQL backend is listed as team stack', () => {
    const t = getProject('toyshelf');
    expect(t?.type).toBe('team');
    expect(t?.teamStack).toEqual(['dotnet', 'mysql']);
    expect(t?.stack).not.toContain('dotnet');
  });

  test('ev battery swap role is full-stack, not frontend with a backend team', () => {
    const e = getProject('ev-battery-swap');
    expect(e?.role.en).toMatch(/^Full-stack developer/);
    expect(e?.role.vi).toMatch(/^Full-stack developer/);
    expect(JSON.stringify(e)).not.toMatch(/backend engineers|đội backend|kỹ sư backend/);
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
