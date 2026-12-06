# GEO and AEO implementation (2026-12-06)

Status: deployed to production in commit `7a7cb9b` (2026-12-06). Later the owner removed the Quick answers section from the About page; `content/answers.ts` stays as the source for `/llms.txt`.

## Plan

1. Structured data: replace the lone `Person` with a linked graph. Low risk; done.
2. AEO content: visible Q&As built only from existing site data and the owner's stated positioning. Low risk; done as DRAFT.
3. `llms.txt`: generated from the same content files. Low risk; done as an experiment.
4. Tests for each of the above, then typecheck, lint, unit and e2e. Done.
5. Owner-dependent items (case studies, n8n write-up, Search Console, robots training preference, off-site profiles): documented in `geo-aeo-strategy.md` §5, not implemented.

## Changes

| File | Change |
|---|---|
| `lib/seo.ts` | `personJsonLd` replaced by `profileJsonLd(locale)`, an `@graph` of three nodes. **ProfilePage** has a per-locale `url` and `inLanguage`, `mainEntity` pointing to the Person and `isPartOf` pointing to the WebSite. **Person** has the stable `@id` `${SITE_URL}/#person`, `url` = site root in both locales, `alternateName` ["Nguyễn Ngọc Thạch", "Thach Nguyen"], `image` (avatar), localized `description`, `email`, `address` (VN), `sameAs` (GitHub, LinkedIn), `alumniOf` FPT University with its Wikipedia `sameAs`, `hasCredential` (Bachelor of Software Engineering) and `knowsAbout`. **WebSite** has `inLanguage` en/vi and the Person as `publisher`. |
| `app/[locale]/(site)/page.tsx` | Uses `profileJsonLd`; renders `QuickAnswers` between Skills and "Ask AI". |
| `content/answers.ts` (new) | Five Q&As (EN + DRAFT VI), each optionally linked to project slugs. Every statement traces to `content/*` or the owner's positioning brief. |
| `components/about/QuickAnswers.tsx` (new) | `<section aria-labelledby>` with an H2, questions as H3 and answers as `<p>`, plus "Project evidence" links via the locale-aware `Link`. Uses the existing type and colour classes, so it adds no new styles. |
| `messages/en.json`, `messages/vi.json` | `about.quickAnswers`, `about.evidence`. |
| `lib/llms.ts` (new), `app/llms.txt/route.ts` (new) | `/llms.txt` per llmstxt.org: a summary, page links, projects, experience, the quick answers and profiles. `force-static`, `text/plain`. The proxy matcher already skips dotted paths, and a static segment takes precedence over `[locale]`. |
| `tests/unit/seo.test.ts` | Graph shape, shared `@id`s, facts, locale parity. |
| `tests/unit/answers.test.ts` (new) | Five complete EN/VI answers, project links resolve, no "agent". |
| `tests/unit/llms.test.ts` (new) | Title/summary format, page and project links, answers, profiles. |
| `tests/e2e/seo.spec.ts` | Home graph (one JSON-LD block), VI graph shares the Person `@id`, `/llms.txt` 200 `text/plain`. |
| `tests/e2e/about.spec.ts` | Quick answers region in EN and VI with locale-correct project links. |

## Deliberately not changed

- Titles, descriptions, canonicals, hreflang, sitemap and robots: these already worked.
- The H1 "About me" and the sidebar H2 name: they are part of the existing UI design.
- Project pages and the project schema: they need confirmed facts.
- No `FAQPage` schema: Google retired FAQ rich results, and the visible Q&A text is what answer engines read.

## Verification run (local)

- Typecheck: pass.
- Lint: 0 errors. The 1 warning in `opengraph-image.tsx` predates this work.
- Vitest: every new and updated test passes. On branch `feat/content-export` only, `content-export.test.ts` reports drift, because the chatbot export lists `DRAFT` comments in `content/` and `answers.ts` adds one. Regenerate it with `npm run export:content` on that branch. The test does not exist on `main`.
- Playwright: 141 passed, 27 skipped.
- Built HTML: one JSON-LD block per home page, three nodes, no dangling `@id` references, `inLanguage` en/vi, and five H3 questions in the server HTML.
- `/llms.txt`: 200, `text/plain; charset=utf-8`, prerendered (`x-nextjs-cache: HIT`).

## After deploy

See `ai-visibility-evaluation.md` §1 for the production checks: Rich Results Test, the Schema.org validator, URL Inspection and curl with crawler user agents.
