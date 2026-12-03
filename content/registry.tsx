import { Bot, BookOpenText, Cable, Database, Image, Network, Sparkles, Terminal, Workflow } from 'lucide-react';
import {
  siClaude, siDocker, siDotnet, siExpo, siExpress, siFastapi, siFirebase, siGit, siGithubactions, siGooglegemini,
  siJavascript, siMongodb, siMysql, siN8n, siNestjs, siNextdotjs, siNodedotjs, siPostgresql, siPydantic, siPython,
  siRabbitmq, siReact, siRedis, siSupabase, siTailwindcss, siTypescript,
} from 'simple-icons';
import type { IconRef } from './types';

const t = (label: string, icon: IconRef) => ({ label, icon });

// Concepts and brands missing from simple-icons (SQL Server, OpenAI/Codex, Cohere, BullMQ, SignalR) use Lucide.
export const techRegistry = {
  javascript: t('JavaScript', siJavascript),
  typescript: t('TypeScript', siTypescript),
  react: t('React', siReact),
  nextjs: t('Next.js', siNextdotjs),
  reactNative: t('React Native', siReact),
  tailwind: t('Tailwind CSS', siTailwindcss),
  nodejs: t('Node.js', siNodedotjs),
  nestjs: t('NestJS', siNestjs),
  express: t('Express', siExpress),
  python: t('Python', siPython),
  fastapi: t('FastAPI', siFastapi),
  websocket: t('WebSocket', Cable),
  rabbitmq: t('RabbitMQ', siRabbitmq),
  postgresql: t('PostgreSQL', siPostgresql),
  mysql: t('MySQL', siMysql),
  sqlserver: t('SQL Server', Database),
  mongodb: t('MongoDB', siMongodb),
  supabase: t('Supabase', siSupabase),
  redis: t('Redis', siRedis),
  aiChatbots: t('AI Chatbots & Assistants', Bot),
  rag: t('RAG (Retrieval-Augmented Generation)', BookOpenText),
  aiImage: t('AI Image Generation', Image),
  prompt: t('Prompt Engineering', Sparkles),
  n8n: t('Workflow Automation (n8n)', siN8n),
  multiAgent: t('Multi-Agent Workflows', Network),
  docker: t('Docker', siDocker),
  githubActions: t('GitHub Actions', siGithubactions),
  git: t('Git', siGit),
  claude: t('Claude', siClaude),
  codex: t('Codex', Terminal),
  // project-only stack entries
  pgvector: t('pgvector', siPostgresql),
  cohere: t('Cohere embeddings', Sparkles),
  bullmq: t('BullMQ', Workflow),
  pydantic: t('Pydantic', siPydantic),
  expo: t('Expo', siExpo),
  gemini: t('Gemini API', siGooglegemini),
  removebg: t('remove.bg API', Image),
  firebase: t('Firebase Storage', siFirebase),
  signalr: t('SignalR', Cable),
  dotnet: t('.NET', siDotnet),
};
