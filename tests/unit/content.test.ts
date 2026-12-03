import { describe, expect, test } from 'vitest';
import { about, services } from '@/content/about';
import { skillGroups } from '@/content/skills';
import { techRegistry } from '@/content/registry';
import { experience } from '@/content/experience';
import { education } from '@/content/education';
import { profile } from '@/content/profile';
import { projects } from '@/content/projects';

const INTRO = [
  "Hi, I'm Thach, a Software Engineer who enjoys turning ideas into real-world products.",
  'I build across the full stack, from user-facing interfaces to backend systems, for both web and mobile applications. I care about creating software that is fast, reliable, and genuinely useful, not just technically sound, but meaningful to the people who use it.',
  "I'm also passionate about AI and constantly exploring ways to make it practical. Whether it's integrating AI into products, building intelligent applications, or automating workflows, I enjoy using technology to simplify everyday tasks and create smarter solutions.",
  "Have an idea worth building? Let's make it happen.",
].join('\n\n');

function collectLocalized(value: unknown, out: { en: unknown; vi: unknown }[] = []) {
  if (value && typeof value === 'object') {
    const o = value as Record<string, unknown>;
    if ('en' in o && 'vi' in o) out.push(o as { en: unknown; vi: unknown });
    else for (const v of Object.values(o)) collectLocalized(v, out);
  }
  return out;
}

const all = { about, services, skillGroups, experience, education, profile, projects };

describe('content', () => {
  test('every localized string has non-empty en and vi', () => {
    const items = collectLocalized(all);
    expect(items.length).toBeGreaterThan(50);
    for (const i of items) {
      expect(typeof i.en === 'string' && i.en.trim()).toBeTruthy();
      expect(typeof i.vi === 'string' && i.vi.trim()).toBeTruthy();
    }
  });

  test('about intro is verbatim from the spec', () => {
    expect(about.intro.en).toBe(INTRO);
  });

  test('six services in order', () => {
    expect(services.map((s) => s.title.en)).toEqual([
      'Web Development', 'Mobile Apps', 'AI Solutions', 'Workflow Automation', 'Building Real Products', 'Problem Solving',
    ]);
  });

  test('skill groups and badges match the spec', () => {
    expect(skillGroups.map((g) => g.title.en)).toEqual([
      'Frontend & Mobile', 'Backend', 'Database', 'AI & Automation', 'DevOps & Tools',
    ]);
    expect(skillGroups.map((g) => g.items.map((k) => techRegistry[k].label))).toEqual([
      ['JavaScript', 'TypeScript', 'React', 'Next.js', 'React Native', 'Tailwind CSS'],
      ['Node.js', 'NestJS', 'Express', 'Python', 'FastAPI', 'WebSocket', 'RabbitMQ'],
      ['PostgreSQL', 'MySQL', 'SQL Server', 'MongoDB', 'Supabase', 'Redis'],
      ['AI Chatbots & Assistants', 'RAG (Retrieval-Augmented Generation)', 'AI Image Generation', 'Prompt Engineering', 'Workflow Automation (n8n)', 'Multi-Agent Workflows'],
      ['Docker', 'GitHub Actions', 'Git', 'Claude', 'Codex'],
    ]);
  });

  test('no Go or Gin anywhere in the registry', () => {
    for (const t of Object.values(techRegistry)) expect(t.label).not.toMatch(/^(Go|Golang|Gin)$/);
  });

  test('"agent" only appears in the Multi-Agent Workflows badge', () => {
    const en = JSON.stringify(collectLocalized(all).map((i) => i.en)) +
      JSON.stringify(Object.values(techRegistry).map((t) => t.label));
    expect(en.replaceAll('Multi-Agent Workflows', '')).not.toMatch(/agent/i);
  });

  test('experience matches the CV', () => {
    expect(experience.map((e) => e.company)).toEqual(['Tiximax Logistic', 'DuoTech', 'Amazing Tech']);
    expect(experience.map((e) => e.bullets.length)).toEqual([7, 3, 2]);
    expect(experience[0]).toMatchObject({ start: '2026-05', end: '2026-10' });
  });

  test('education and profile', () => {
    expect(education[0]).toMatchObject({ school: 'FPT University', gpa: '3.1/4.0', start: '2022-10', end: '2026-10' });
    expect(profile.phoneHref).toBe('tel:+84903532335');
    expect(profile.github).toBe('https://github.com/nnthach');
    expect(profile.linkedin).toBe('https://www.linkedin.com/in/nnthach/');
    expect(profile.cvPath).toBe('/cv/Nguyen-Ngoc-Thach-CV.pdf');
  });
});

test('buddy verse keeps the team backend out of Thach’s own stack (spec §5.7)', () => {
  const p = projects.find((x) => x.slug === 'buddy-verse')!;
  expect(p.stack).not.toContain('dotnet');
  expect(p.teamStack).toEqual(['dotnet', 'mysql']);
});

test('visible copy uses no dashes as punctuation (owner preference)', () => {
  const text = JSON.stringify([about, services, skillGroups, experience, education, profile, projects]);
  expect(text).not.toMatch(/ [—–-] |—/);
});
