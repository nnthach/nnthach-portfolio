import type { QuickAnswer } from '@/content/answers';
import type { Locale } from '@/i18n/config';
import { Link } from '@/i18n/routing';
import { l } from '@/lib/l10n';
import { getProject } from '@/lib/projects';

/** Plain question/answer pairs in the server HTML, so search engines and AI answer engines can quote them. */
export function QuickAnswers({ items, locale, title, evidence }: { items: QuickAnswer[]; locale: Locale; title: string; evidence: string }) {
  return (
    <section className="mt-10" aria-labelledby="quick-answers">
      <h2 id="quick-answers" className="mb-5 text-lg font-semibold md:text-xl">{title}</h2>
      <div className="space-y-5">
        {items.map((item) => (
          <div key={item.q.en}>
            <h3 className="font-medium">{l(item.q, locale)}</h3>
            <p className="mt-1.5 text-muted">{l(item.a, locale)}</p>
            {item.projects && (
              <p className="mt-1.5 text-sm text-muted">
                {evidence}{' '}
                {item.projects.map((slug, i) => (
                  <span key={slug}>
                    {i > 0 && ', '}
                    <Link href={`/projects/${slug}`} className="text-accent hover:underline">{getProject(slug)!.title}</Link>
                  </span>
                ))}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
