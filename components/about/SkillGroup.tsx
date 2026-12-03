import { techRegistry } from '@/content/registry';
import type { TechKey } from '@/content/types';
import { Icon } from '@/components/ui/Icon';

export function SkillBadge({ tech }: { tech: TechKey }) {
  const { label, icon } = techRegistry[tech];
  return (
    <li className="group flex items-center gap-2 rounded-full border border-line bg-card-2 py-1.5 pl-2.5 pr-3.5 text-[13px] font-normal transition-colors hover:border-accent-dim">
      <Icon icon={icon} size={14} className="text-muted transition-colors group-hover:text-accent" />
      {label}
    </li>
  );
}

export function SkillGroup({ title, items }: { title: string; items: TechKey[] }) {
  return (
    <div>
      <h3 className="mb-3 text-[11px] font-medium uppercase tracking-[0.08em] text-muted">{title}</h3>
      <ul className="flex flex-wrap gap-2">
        {items.map((k) => <SkillBadge key={k} tech={k} />)}
      </ul>
    </div>
  );
}
