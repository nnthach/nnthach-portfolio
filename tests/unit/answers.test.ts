import { describe, expect, it } from 'vitest';
import { quickAnswers } from '@/content/answers';
import { getProject } from '@/lib/projects';

describe('quick answers', () => {
  it('cover the five questions people ask about Thach, in both languages', () => {
    expect(quickAnswers).toHaveLength(5);
    for (const a of quickAnswers) for (const t of [a.q.en, a.q.vi, a.a.en, a.a.vi]) expect(t.trim().length).toBeGreaterThan(10);
  });

  it('only link to projects that exist', () => {
    for (const slug of quickAnswers.flatMap((a) => a.projects ?? [])) expect(getProject(slug)).toBeDefined();
  });

  it('never use the word "agent" (reserved for the Multi-Agent Workflows badge)', () => {
    expect(JSON.stringify(quickAnswers)).not.toMatch(/agent/i);
  });
});
