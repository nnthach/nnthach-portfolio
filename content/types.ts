import type { LucideIcon } from 'lucide-react';
import type { SimpleIcon } from 'simple-icons';
import type { techRegistry } from './registry';

export type Localized = { en: string; vi: string };
export type YearMonth = `${number}-${string}`;
export type IconRef = SimpleIcon | LucideIcon;

export type ProjectCategory = 'web' | 'mobile' | 'ai';
export type ProjectFilter = 'all' | ProjectCategory;
export type TechKey = keyof typeof techRegistry;

export type Project = {
  slug: string;
  order: number;
  title: string;
  type: 'client' | 'personal' | 'team';
  period: Localized;
  categories: ProjectCategory[];
  role: Localized;
  cardLine: Localized;
  problem: Localized;
  highlights: Localized[];
  stack: TechKey[];
  /** built by teammates, shown under its own label so it isn't read as Thach's work */
  teamStack?: TechKey[];
  links: { live?: string; github?: string };
  image?: string;
  rebuiltNote?: Localized;
};

export type Experience = {
  company: string;
  role: Localized;
  start: YearMonth;
  end: YearMonth | null;
  tech: string[];
  bullets: Localized[];
};

export type Education = { school: string; degree: Localized; start: YearMonth; end: YearMonth; gpa: string };
export type Service = { key: string; icon: LucideIcon; title: Localized; text: Localized };
export type SkillGroup = { key: string; title: Localized; items: TechKey[] };

export type Profile = {
  name: string;
  title: Localized;
  email: string;
  phone: string;
  phoneHref: string;
  location: Localized;
  timeZone: 'Asia/Ho_Chi_Minh';
  github: string;
  linkedin: string;
  cvPath: string;
  avatar?: string;
  /** full portrait shown in the lightbox */
  photo?: string;
};
