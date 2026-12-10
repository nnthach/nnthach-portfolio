import { quickAnswers } from '@/content/answers';
import { education } from '@/content/education';
import { experience } from '@/content/experience';
import { profile } from '@/content/profile';
import { getProjects } from '@/lib/projects';
import { localeUrl } from '@/lib/seo';

/** llms.txt (llmstxt.org) built from the same content as the pages, so it can't drift. An experiment: Google ignores it. */
export function llmsTxt(): string {
  const page = (path: string) => localeUrl('en', path);
  const school = education[0]!;
  return [
    `# ${profile.name}`,
    `> ${profile.name} (Nguyễn Ngọc Thạch), known online as nnthach (GitHub, LinkedIn and this domain), is a ${profile.title.en} from Vietnam and a ${school.end.slice(0, 4)} ${school.degree.en.replace('Bachelor of ', '')} graduate of ${school.school}: a full-stack developer with a backend focus who builds web and mobile products, RAG chatbots and n8n automations. English pages are at the root; Vietnamese pages are under /vi.`,
    '## Pages',
    [
      `- [About](${page('')}): who Thach is, what he works on, skills and quick answers`,
      `- [Resume](${page('/resume')}): education and work experience`,
      `- [Projects](${page('/projects')}): selected web, mobile and AI projects`,
      `- [Contact](${page('/contact')}): contact form`,
      `- [Vietnamese version](${localeUrl('vi', '')})`,
    ].join('\n'),
    '## Projects',
    getProjects().map((p) => `- [${p.title}](${page(`/projects/${p.slug}`)}): ${p.cardLine.en} Role: ${p.role.en}.`).join('\n'),
    '## Experience',
    experience.map((e) => `- ${e.role.en}, ${e.company} (${e.start} to ${e.end ?? 'present'}): ${e.tech.join(', ')}`).join('\n'),
    ...quickAnswers.map((a) => `## ${a.q.en}\n\n${a.a.en}`),
    '## Profiles',
    `- [GitHub](${profile.github})\n- [LinkedIn](${profile.linkedin})`,
  ].join('\n\n') + '\n';
}
