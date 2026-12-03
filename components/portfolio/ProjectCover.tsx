import { ViewTransition } from 'react';
import Image from 'next/image';
import { techRegistry } from '@/content/registry';
import type { Project } from '@/content/types';
import { Icon } from '@/components/ui/Icon';

type Props = { project: Project; typeLabel: string; size?: 'card' | 'hero' };

/** Real image when the project has one, otherwise a generated cover in the site style (spec §7.6). */
export function ProjectCover({ project, typeLabel, size = 'card' }: Props) {
  const hero = size === 'hero';
  return (
    <ViewTransition name={`cover-${project.slug}`} share="morph" default="none">
    <div className="relative aspect-[16/10] overflow-hidden rounded-inner border border-line bg-card-2">
      {project.image ? (
        <Image src={project.image} alt="" fill sizes={hero ? '(min-width: 1250px) 860px, 100vw' : '(min-width: 768px) 400px, 100vw'}
          className="cover-img object-cover" priority={hero} />
      ) : (
        <div aria-hidden className="cover-img absolute inset-0 flex flex-col justify-between p-5"
          style={{ background: 'radial-gradient(120% 90% at 100% 0%, rgba(125,211,252,.16), transparent 60%)' }}>
          <span className="w-fit rounded-full border border-accent-dim px-2.5 py-0.5 text-[11px] font-normal uppercase tracking-[0.08em] text-accent">{typeLabel}</span>
          <div>
            <p className={`font-heading font-semibold leading-tight text-text ${hero ? 'text-3xl md:text-4xl' : 'text-xl'}`}>{project.title}</p>
            <div className="mt-3 flex gap-2.5 text-muted">
              {project.stack.slice(0, 4).map((k) => <Icon key={k} icon={techRegistry[k].icon} size={hero ? 22 : 16} />)}
            </div>
          </div>
        </div>
      )}
    </div>
    </ViewTransition>
  );
}
