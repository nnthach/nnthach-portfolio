import type { SkillGroup } from './types';

export const skillGroups: SkillGroup[] = [
  { key: 'frontend', title: { en: 'Frontend & Mobile', vi: 'Frontend & Mobile' },
    items: ['javascript', 'typescript', 'react', 'nextjs', 'reactNative', 'tailwind'] },
  { key: 'backend', title: { en: 'Backend', vi: 'Backend' },
    items: ['nodejs', 'nestjs', 'express', 'python', 'fastapi', 'websocket', 'rabbitmq'] },
  { key: 'database', title: { en: 'Database', vi: 'Cơ sở dữ liệu' },
    items: ['postgresql', 'mysql', 'sqlserver', 'mongodb', 'supabase', 'redis'] },
  { key: 'ai', title: { en: 'AI & Automation', vi: 'AI & Tự động hoá' },
    items: ['aiChatbots', 'rag', 'aiImage', 'prompt', 'n8n', 'multiAgent'] },
  { key: 'devops', title: { en: 'DevOps & Tools', vi: 'DevOps & Công cụ' },
    items: ['docker', 'githubActions', 'git', 'claude', 'codex'] },
];
