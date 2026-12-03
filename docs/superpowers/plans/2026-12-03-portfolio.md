# Portfolio (Nguyen Ngoc Thach) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build Thach's bilingual (EN default, VI) recruiter portfolio. It keeps the vCard skeleton, uses the "Ice / Sky" identity, has four routed tabs, data-driven projects and a working contact form.

**Architecture:**
- Next.js App Router with a `[locale]` segment and next-intl (`localePrefix: 'as-needed'`, `localeDetection: false`). Every page is statically generated.
- A persistent `SiteShell` layout (profile sidebar, main card, tab nav) wraps the route content. Only the content area animates.
- All copy lives in typed `content/` modules (`{ en, vi }`) and `messages/*.json`.
- The contact form posts to one route handler. The handler's mailer is injected, so it can run as a mock until Thach provisions accounts.

**Tech Stack:**
- Next.js (current stable), React, TypeScript strict
- Tailwind CSS v4, `motion`, `next-intl`
- `lucide-react`, `simple-icons`
- `zod`, `resend`, `@vercel/analytics`
- Vitest + Testing Library (unit), Playwright + `@axe-core/playwright` (e2e)
- pnpm

**Spec:** `docs/specs/2026-12-03-portfolio-design.md`. Every task implicitly includes the spec section it names. Copy marked "verbatim" must be taken from the spec character for character.

## Global Constraints

- **No invented facts.** Every string traces to spec §5 or the CV. Lines marked DRAFT in the spec are copied as written and flagged in code with a `// DRAFT` comment.
- **"agent" / "multi-agent"** appear only in the skill badge `Multi-Agent Workflows`.
- **Excluded skills:** Go and Gin. There is no Blog, Certificates or map.
- **Colour tokens (verbatim §7.1):**
  - `--bg #0b0f14`, `--card #121821`, `--card-2 #18202b`, `--line #253141`
  - `--text #eaf3fb`, `--muted #93a4b8`
  - `--accent #7dd3fc`, `--accent-dim rgba(125,211,252,.35)`
  - `--btn #e0f2fe`, `--btn-text #0b0f14`
- **Fonts:** Sora (headings 500/600/700) and Inter (body 400/500/600), through `next/font` with `latin` and `vietnamese` subsets.
- **Radii:** outer card 18px, inner card 14px, pills 999px, buttons 12px, avatar 18px.
- **Motion:**
  - Easing `cubic-bezier(.22,1,.36,1)`. Hover 200ms, content 400–500ms.
  - Animate only transform and opacity.
  - Under `prefers-reduced-motion: reduce`, only opacity fades of 150ms or less remain.
  - Hover glow and the magnetic effect apply only when `(pointer: fine)` matches.
- **Locales:** `en` at `/`, `vi` at `/vi`. No redirect based on browser language or cookie. Both locales always build.
- **Cut (ponytail, agreed with Thach):** no rate limiting, no pagination, no locale env gating, one site-wide OG image, no animation-detail e2e tests.
- **Site URL:** from `NEXT_PUBLIC_SITE_URL`. Never hard-code a domain.
- **Secrets:** env vars only. Document them in `.env.example`. `.gitignore` covers `.env*` (except `.env.example`) and `.superpowers/`.
- **Accessibility:** WCAG 2.1 AA. Focus ring is 2px `--accent` with a 2px offset. Tabs are links with `aria-current="page"`.

## Review Focus

1. **Vietnamese text in the contact form.** A name like "Nguyễn Văn Ă" or a message with diacritics must arrive intact in the email subject and body. Tested in Task 10.
2. **Unknown inputs in the URL.** `?filter=foo` falls back to `all`. An unknown project slug renders the 404 page inside the shell, not a crash. Tested in Tasks 8 and 9.
3. **Clipboard unavailable or denied** (insecure context, or the user blocked it). The copy button shows an error toast that includes the email address as text, instead of failing silently. Tested in Task 5.
4. **Resend not configured in production** (missing `RESEND_API_KEY`). The API returns 502 and the form shows the fallback email, instead of pretending it sent. Tested in Task 10.
5. **Double-submit and whitespace-only fields.** Fields are trimmed before validation, so a message of spaces is rejected. The submit button is disabled while sending, so a double click sends one email. Tested in Task 10.

---

## File Map

```
app/[locale]/layout.tsx                  html/body, fonts, NextIntlClientProvider, Analytics
app/[locale]/(site)/layout.tsx           SiteShell
app/[locale]/(site)/template.tsx         route-enter animation wrapper
app/[locale]/(site)/page.tsx             About
app/[locale]/(site)/resume/page.tsx
app/[locale]/(site)/portfolio/page.tsx
app/[locale]/(site)/portfolio/[slug]/page.tsx
app/[locale]/(site)/contact/page.tsx
app/[locale]/(site)/not-found.tsx
app/[locale]/opengraph-image.tsx         site OG
app/[locale]/(site)/portfolio/[slug]/opengraph-image.tsx
app/api/contact/route.ts
app/sitemap.ts, app/robots.ts
app/globals.css                          tokens + Tailwind theme
i18n/config.ts, i18n/routing.ts, i18n/request.ts, middleware.ts
messages/en.json, messages/vi.json
content/types.ts, content/registry.tsx, content/profile.ts, content/about.ts,
content/skills.ts, content/experience.ts, content/education.ts, content/projects.ts
lib/l10n.ts, lib/dates.ts, lib/ask-ai.ts, lib/locale-path.ts, lib/projects.ts,
lib/seo.ts, lib/contact/schema.ts, lib/contact/handler.ts, lib/contact/deps.ts
components/motion/{Reveal,useCursorGlow,MagneticButton,useReducedMotionSafe}.tsx
components/shell/{SiteShell,ProfileSidebar,TabNav,LocaleSwitch,LocalClock,AvatarLightbox}.tsx
components/ui/{PageHeader,Button,CopyButton,Toast,Icon}.tsx
components/about/{ServiceCard,SkillGroup,SkillBadge,AskAIRow}.tsx
components/resume/{Timeline,TimelineItem}.tsx
components/portfolio/{ProjectFilter,ProjectCard,ProjectCover,ProjectDetail}.tsx
components/contact/ContactForm.tsx
public/cv/Nguyen-Ngoc-Thach-CV.pdf, public/avatar.(webp|placeholder), public/projects/
tests/unit/**, tests/e2e/**
```

---

### Task 1: Project scaffold and tooling

**Files:**
- Create: the Next.js app via `create-next-app`, `vitest.config.ts`, `playwright.config.ts`, `.env.example`, `.gitignore`, `.prettierrc`, `tests/unit/smoke.test.ts`, `tests/e2e/smoke.spec.ts`

**Interfaces:**
- Produces: these scripts: `pnpm dev`, `pnpm build`, `pnpm test` (vitest run), `pnpm e2e` (playwright against `pnpm build && pnpm start` on port 3000), `pnpm lint`, `pnpm typecheck`

- [ ] **Step 1:** `git init` in `/Users/nttn/Developer/porfolio`. Keep the existing `docs/` and `.superpowers/` folders.
- [ ] **Step 2:** Scaffold the app:
  ```bash
  pnpm create next-app@latest . --ts --tailwind --eslint --app --no-src-dir --import-alias "@/*" --use-pnpm
  ```
  If it refuses because the directory isn't empty, scaffold into a temp folder and move the files over. Turn on `"strict": true` and `"noUncheckedIndexedAccess": true` in `tsconfig.json`.
- [ ] **Step 3:** Install the dependencies:
  ```bash
  pnpm add next-intl motion lucide-react simple-icons zod resend @vercel/analytics
  pnpm add -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom @playwright/test @axe-core/playwright prettier
  ```
- [ ] **Step 4:** Configure tooling:
  - `.gitignore` adds `.superpowers/` and `.env*` with `!.env.example`.
  - `.env.example` lists `RESEND_API_KEY=`, `CONTACT_TO_EMAIL=nguyenngocthach2301@gmail.com` and `NEXT_PUBLIC_SITE_URL=http://localhost:3000`.
  - Vitest uses jsdom with the `@/` alias.
  - Playwright projects: `desktop` (1440×900) and `mobile` (390×844, `isMobile`). `webServer` runs `pnpm build && pnpm start`.
- [ ] **Step 5:** Write the smoke tests:
  - `tests/unit/smoke.test.ts` asserts `1 + 1 === 2`.
  - `tests/e2e/smoke.spec.ts` asserts that `GET /` returns status 200.
- [ ] **Step 6:** Run `pnpm test && pnpm typecheck && pnpm lint && pnpm e2e`. Expected: all pass.
- [ ] **Step 7:** Commit with message `chore: scaffold next.js app with test tooling`.

---

### Task 2: Design tokens, fonts, i18n routing

**Files:**
- Create: `app/globals.css` (replace), `i18n/config.ts`, `i18n/routing.ts`, `i18n/request.ts`, `middleware.ts`, `messages/en.json`, `messages/vi.json`, `app/[locale]/layout.tsx`, `app/[locale]/(site)/page.tsx` (placeholder)
- Delete: `app/page.tsx`, `app/layout.tsx` (moved under `[locale]`)
- Test: `tests/e2e/i18n.spec.ts`

**Interfaces:**
- Produces:
  - `type Locale = 'en' | 'vi'`
  - `export const locales = ['en','vi'] as const`
  - `export const defaultLocale: Locale = 'en'`
  - `routing` from `defineRouting({ locales, defaultLocale, localePrefix: 'as-needed', localeDetection: false })`
  - `Link`, `usePathname`, `useRouter` exported from `i18n/routing.ts` via `createNavigation`
  - Tailwind theme colours `bg`, `card`, `card-2`, `line`, `text`, `muted`, `accent`, `accent-dim`, `btn`, `btn-text`, mapped from the CSS vars. Font vars `--font-sora` and `--font-inter`.

- [ ] **Step 1–3:** Implement the `i18n/*` files and `middleware.ts` (next-intl middleware with the matcher excluding `api`, `_next`, `cv`, `projects` and files with extensions).
  - `globals.css`: the §7.1 tokens, the main-card gradient utility `bg-main-card` (`linear-gradient(180deg, rgba(125,211,252,.06), transparent 40%)`), the §7.2 type scale as utilities, and a focus ring on `:focus-visible`.
  - `[locale]/layout.tsx`: loads Sora and Inter with subsets `['latin','vietnamese']`, sets `<html lang={locale}>`, calls `setRequestLocale`, `generateStaticParams` from `locales`, and calls `notFound()` for an unknown locale.
  - Messages start with `{"nav":{"about":"About","resume":"Resume","portfolio":"Portfolio","contact":"Contact"}}`, plus the VI equivalents `Giới thiệu`, `Hồ sơ`, `Dự án`, `Liên hệ`.
- [ ] **Step 4:** Write the e2e test `i18n.spec.ts`:
  - `/` has `html[lang="en"]`.
  - `/vi` has `html[lang="vi"]`.
  - A request to `/` with header `Accept-Language: vi` still returns `lang="en"` with no redirect (`response.request().redirectedFrom()` is null).
  - The body background computes to `rgb(11, 15, 20)`.
- [ ] **Step 5:** Run `pnpm e2e i18n`. Expected: PASS.
- [ ] **Step 6:** Commit with message `feat: ice/sky tokens, fonts and en/vi routing`.

---

### Task 3: Content model and data

**Files:**
- Create: `content/types.ts`, `content/registry.tsx`, `content/profile.ts`, `content/about.ts`, `content/skills.ts`, `content/experience.ts`, `content/education.ts`, `content/projects.ts`, `lib/l10n.ts`, `lib/projects.ts`
- Copy: `/Users/nttn/Documents/CV/NNTHACH_FULLSTACK.pdf` to `public/cv/Nguyen-Ngoc-Thach-CV.pdf`
- Test: `tests/unit/content.test.ts`, `tests/unit/projects.test.ts`

**Interfaces:**
- Produces (in `content/types.ts`):
  ```ts
  export type Localized = { en: string; vi: string };
  export type YearMonth = `${number}-${string}`;                 // "2026-05"
  export type ProjectCategory = 'web' | 'mobile' | 'ai';
  export type ProjectFilter = 'all' | ProjectCategory;
  export type TechKey = keyof typeof import('./registry').techRegistry;
  export type Project = { slug: string; order: number; title: string; type: 'client'|'personal'|'team';
    period: Localized; categories: ProjectCategory[]; role: Localized; cardLine: Localized; problem: Localized;
    highlights: Localized[]; stack: TechKey[]; links: { live?: string; github?: string }; image?: string; rebuiltNote?: Localized };
  export type Experience = { company: string; role: Localized; start: YearMonth; end: YearMonth | null; tech: string[]; bullets: Localized[] };
  export type Education = { school: string; degree: Localized; start: YearMonth; end: YearMonth; gpa: string };
  export type Service = { key: string; icon: string /* lucide name */; title: Localized; text: Localized };
  export type SkillGroup = { key: string; title: Localized; items: TechKey[] };
  export type Profile = { name: string; title: Localized; email: string; phone: string; phoneHref: string;
    location: Localized; timeZone: 'Asia/Ho_Chi_Minh'; github: string; linkedin: string; cvPath: string; avatar?: string };
  ```
  - `content/registry.tsx`: `export const techRegistry = { react: { label: 'React', icon: siReact }, …, rag: { label: 'RAG (Retrieval-Augmented Generation)', icon: 'BookOpenText' }, … } as const`. Each icon is a `simple-icons` object or a Lucide icon name. It covers every badge in spec §5.4 and every project stack key in §5.7.
  - `lib/l10n.ts`: `export function l(value: Localized, locale: Locale): string`
  - `lib/projects.ts`:
    - `getProjects(): Project[]`, sorted by `order`
    - `getProject(slug: string): Project | undefined`
    - `parseFilter(v: string | string[] | undefined): ProjectFilter`
    - `filterProjects(ps: Project[], f: ProjectFilter): Project[]`
    - `getNeighbors(slug: string): { prev?: Project; next?: Project }`

- [ ] **Step 1:** Write the failing tests in `content.test.ts`:
  - Every `Localized` in all content modules has non-empty `en` and `vi` values. Walk the objects recursively.
  - `about.intro.en` equals the four paragraphs of spec §5.2, verbatim, joined with `\n\n`.
  - `services.map(s => s.title.en)` equals `['Web Development','Mobile Apps','AI Solutions','Workflow Automation','Building Real Products','Problem Solving']`.
  - The skill group titles equal `['Frontend & Mobile','Backend','Database','AI & Automation','DevOps & Tools']`, and each group's labels equal the lists in §5.4, in order.
  - No registry label matches `/^(Go|Golang|Gin)$/`.
  - Serialising all English content, the only match of `/agent/i` is inside `'Multi-Agent Workflows'`.
  - The experience companies, in order, are `['Tiximax Logistic','DuoTech','Amazing Tech']`, with bullet counts `[7,3,2]`.
  - `profile.phoneHref === 'tel:+84903532335'`.
- [ ] **Step 2:** Write the failing tests in `projects.test.ts`:
  - The slugs in order are `['artle-bakeshop','ecommerce-bakery','ev-battery-swap','buddy-verse']`.
  - Every stack key exists in `techRegistry`.
  - `buddy-verse` has `rebuiltNote.en` equal to the spec §5.7 sentence, verbatim.
  - `ev-battery-swap.links` equals `{ github: 'https://github.com/nnthach/EV-Battery-Swap-Mobile' }`, with no `live`.
  - `parseFilter('ai')` returns `'ai'`. `parseFilter('foo')`, `parseFilter(undefined)` and `parseFilter(['web','ai'])` return `'all'`.
  - `filterProjects(all,'mobile')` returns the slugs `['ev-battery-swap','buddy-verse']`.
  - `getNeighbors('artle-bakeshop')` has `prev` undefined and `next.slug === 'ecommerce-bakery'`.
- [ ] **Step 3:** Run `pnpm test content projects`. Expected: FAIL.
- [ ] **Step 4:** Fill in the content modules from spec §5.1–§5.7, using exact URLs, dates and bullets. Mark DRAFT strings with `// DRAFT`.
  - Write a Vietnamese draft for every `vi` field following spec §11: proper nouns and technical terms stay in English.
  - Leave the avatar `undefined` until Thach supplies the file.
- [ ] **Step 5:** Run `pnpm test`. Expected: PASS.
- [ ] **Step 6:** Commit with message `feat: typed bilingual content model and data`.

---

### Task 4: Pure helpers (dates, Ask AI links, locale path)

**Files:**
- Create: `lib/dates.ts`, `lib/ask-ai.ts`, `lib/locale-path.ts`
- Test: `tests/unit/dates.test.ts`, `tests/unit/ask-ai.test.ts`, `tests/unit/locale-path.test.ts`

**Interfaces:**
- Produces:
  - `monthsInclusive(start: YearMonth, end: YearMonth): number`
  - `formatDuration(months: number, locale: Locale): string`
  - `formatYearMonth(ym: YearMonth, locale: Locale): string`
  - `formatPeriod(start: YearMonth, end: YearMonth | null, locale: Locale, now?: Date): string`
  - `askAiLinks(siteUrl: string, locale: Locale): { provider: 'chatgpt'|'claude'|'grok'; label: string; href: string }[]`
  - `switchLocalePath(pathname: string, target: Locale): string`

- [ ] **Step 1:** Write the failing tests:
  - `monthsInclusive('2026-05','2026-10') === 6`, `('2026-03','2026-05') === 3`, `('2025-01','2025-04') === 4`.
  - `formatDuration(6,'en') === '6 mo'`, `formatDuration(22,'en') === '1 yr 10 mo'`, `formatDuration(12,'en') === '1 yr'`.
  - `formatDuration(6,'vi') === '6 tháng'`, `formatDuration(22,'vi') === '1 năm 10 tháng'`.
  - `formatPeriod('2026-05','2026-10','en') === 'May 2026 — Oct 2026 • 6 mo'`.
  - `formatPeriod('2026-05','2026-10','vi') === 'Tháng 5/2026 — Tháng 10/2026 • 6 tháng'`.
  - `formatPeriod('2026-11', null, 'en', new Date('2026-12-15'))` is `'Nov 2026 — Present • 2 mo'`. In VI, "Present" is `'Hiện tại'`.
  - `askAiLinks('https://x.vercel.app','en')[0].href` equals `'https://chat.openai.com/?q=' + encodeURIComponent('Tell me about Nguyen Ngoc Thach, a Software Engineer, based on https://x.vercel.app')`.
  - The `claude` href starts with `https://claude.ai/new?q=` and the `grok` href starts with `https://grok.com/?q=`.
  - The VI prompt is `'Hãy cho tôi biết về Nguyễn Ngọc Thạch, một Software Engineer, dựa trên https://x.vercel.app/vi'`.
  - `switchLocalePath('/resume','vi') === '/vi/resume'`, `('/vi/portfolio/buddy-verse','en') === '/portfolio/buddy-verse'`, `('/','vi') === '/vi'`, `('/vi','en') === '/'`.
- [ ] **Step 2:** Run `pnpm test dates ask-ai locale-path`. Expected: FAIL.
- [ ] **Step 3:** Implement the helpers. Month names are hard-coded English short names, to avoid ICU differences across platforms.
- [ ] **Step 4:** Run `pnpm test`. Expected: PASS.
- [ ] **Step 5:** Commit with message `feat: date, ask-ai and locale path helpers`.

---

### Task 5: Motion primitives and UI atoms

**Files:**
- Create: `components/motion/useReducedMotionSafe.ts`, `components/motion/Reveal.tsx`, `components/motion/useCursorGlow.ts`, `components/motion/MagneticButton.tsx`, `components/ui/PageHeader.tsx`, `components/ui/Button.tsx`, `components/ui/Icon.tsx`, `components/ui/Toast.tsx`, `components/ui/CopyButton.tsx`
- Test: `tests/unit/copy-button.test.tsx`

**Interfaces:**
- Produces:
  - `useReducedMotionSafe(): boolean`. True when the user prefers reduced motion.
  - `<Reveal as? delay?: number y?: number>`. Fades in and rises `y` px (default 16) over 450ms. Under reduced motion: opacity only, 150ms, no transform.
  - `useCursorGlow<T extends HTMLElement>(): React.RefObject<T>`. Sets `--glow-x` and `--glow-y` on pointermove when `matchMedia('(pointer: fine)')` matches. Otherwise does nothing.
  - `<MagneticButton>` wraps its child. Maximum pull 6px. Disabled on coarse pointers and under reduced motion.
  - `<PageHeader title: string>`. Renders `h1` plus a 36×4px accent bar.
  - `<Button variant: 'primary'|'secondary'|'icon' href?>`. Renders `Link` or `button`.
  - `<Icon icon: SimpleIcon | LucideName size? className?>`. Monochrome, `currentColor`.
  - `ToastProvider` and `useToast(): { show(msg: string, tone?: 'success'|'error'): void }`. Toasts sit above the mobile tab bar and auto-hide after 3000ms.
  - `<CopyButton text: string labelCopied: string labelFailed: string>`.

- [ ] **Step 1:** Write the failing tests:
  - Clicking `CopyButton` with `navigator.clipboard.writeText` mocked to resolve shows a toast with `labelCopied`.
  - With `writeText` mocked to reject (or `navigator.clipboard` undefined), the toast contains `labelFailed` and the `text` value itself.
- [ ] **Step 2:** Run `pnpm test copy-button`. Expected: FAIL.
- [ ] **Step 3:** Implement the components with `motion/react`. Easing is `[0.22,1,0.36,1]`. The card glow CSS is `radial-gradient(240px circle at var(--glow-x) var(--glow-y), var(--accent-dim), transparent 70%)` on a border pseudo-element.
- [ ] **Step 4:** Run `pnpm test`. Expected: PASS.
- [ ] **Step 5:** Commit with message `feat: motion primitives and ui atoms`.

---

### Task 6: Site shell (sidebar, tab nav, locale switch, layout)

**Files:**
- Create: `components/shell/SiteShell.tsx`, `ProfileSidebar.tsx`, `TabNav.tsx`, `LocaleSwitch.tsx`, `LocalClock.tsx`, `AvatarLightbox.tsx`, `app/[locale]/(site)/layout.tsx`, `app/[locale]/(site)/template.tsx`, `app/[locale]/(site)/not-found.tsx`
- Modify: `messages/*.json` to add the sidebar and nav strings
- Test: `tests/e2e/shell.spec.ts`

**Interfaces:**
- Consumes: `profile`, `Link`/`usePathname`, `switchLocalePath`, `CopyButton`, `Reveal`, `ToastProvider`
- Produces: `SiteShell` (`children` = route content). `TabNav` marks Portfolio active for `/portfolio/*`. `template.tsx` wraps children in `Reveal` for the route-enter animation.

- [ ] **Step 1:** Write the failing e2e tests `shell.spec.ts`:
  1. **Desktop, `/`:**
     - The sidebar shows "Nguyen Ngoc Thach", "Software Engineer", the email, "0903 532 335", "Vietnam", and a clock matching `/\d{2}:\d{2} \(UTC\+7\)/`.
     - The GitHub and LinkedIn links have the spec hrefs.
     - Download CV has `href="/cv/Nguyen-Ngoc-Thach-CV.pdf"`, and a request to it returns 200.
  2. **Tabs:**
     - There are four nav links in order: About, Resume, Portfolio, Contact.
     - Clicking Resume changes the URL to `/resume`, and that link gets `aria-current="page"`.
     - A sidebar element handle captured before the click is still attached after it, proving the shell persisted.
  3. **Locale switch:**
     - On `/resume`, clicking `VI` goes to `/vi/resume`, with the nav showing "Hồ sơ".
     - Clicking `EN` goes back to `/resume`.
  4. **Mobile:**
     - The nav is `position: fixed` with its bottom edge at the viewport bottom.
     - The sidebar contact rows are hidden until "Show contacts" is clicked, at which point `aria-expanded` becomes `true`.
  5. **Avatar lightbox:** clicking the avatar opens a `role="dialog"`, and Esc closes it, returning focus to the avatar button.
  6. **404:** `/does-not-exist` returns status 404 and shows the shell plus a "Back to About" link.
- [ ] **Step 2:** Run `pnpm e2e shell`. Expected: FAIL.
- [ ] **Step 3:** Implement the shell following spec §8.1 and §8.2:
  - **Breakpoints:** two columns at ≥1250px (275px sticky sidebar, max-width 1200px). Below 1250px the sidebar is collapsible on top. Below 768px the nav is a fixed bottom bar with `backdrop-filter: blur`, `--card` at 75% opacity and `env(safe-area-inset-bottom)` padding. Content gets bottom padding equal to the bar height.
  - **Active indicator:** slides using a shared `layoutId`.
  - **First-load stagger:** sidebar, then main card 120ms later, gated by `sessionStorage['intro-played']` so it plays once per session.
  - **Avatar:** without `profile.avatar`, render an "NT" monogram.
- [ ] **Step 4:** Run `pnpm e2e shell`. Expected: PASS.
- [ ] **Step 5:** Commit with message `feat: persistent site shell with tab nav and locale switch`.

---

### Task 7: About and Resume pages

**Files:**
- Create: `app/[locale]/(site)/page.tsx` (replace placeholder), `components/about/ServiceCard.tsx`, `SkillGroup.tsx`, `SkillBadge.tsx`, `AskAIRow.tsx`, `app/[locale]/(site)/resume/page.tsx`, `components/resume/Timeline.tsx`, `TimelineItem.tsx`
- Test: `tests/e2e/about.spec.ts`, `tests/e2e/resume.spec.ts`

**Interfaces:**
- Consumes: `about`, `services`, `skillGroups`, `techRegistry`, `askAiLinks`, `experience`, `education`, `formatPeriod`, `l`, `PageHeader`, `MagneticButton`, `useCursorGlow`, `Reveal`

- [ ] **Step 1:** Write the failing e2e tests:
  - **About:**
    - The intro paragraphs equal spec §5.2.
    - The "Let's Work Together" link points to `/contact`.
    - There are 6 service cards with titles in order.
    - There are 5 skill group headings, and the badge "Multi-Agent Workflows" is present.
    - There are 3 Ask AI links, each with `target="_blank"` and `rel` containing `noopener`, and the ChatGPT href contains `encodeURIComponent(process.env.NEXT_PUBLIC_SITE_URL)`.
    - The grid is 2 columns at 1440px wide and 1 column at 390px (compare the bounding boxes of the first two cards).
  - **Resume:**
    - A Download CV link is present.
    - The Education entry shows "FPT University" and "3.1/4.0".
    - The Experience entries are in order Tiximax, DuoTech, Amazing Tech.
    - The first period text is `May 2026 — Oct 2026 • 6 mo`. On `/vi/resume` it is `Tháng 5/2026 — Tháng 10/2026 • 6 tháng`.
    - No location line is rendered.
- [ ] **Step 2:** Run `pnpm e2e about resume`. Expected: FAIL.
- [ ] **Step 3:** Implement following spec §5.2–§5.6 and §8.3:
  - **Skill logos:** muted colour, accent on hover.
  - **Timeline line:** `scaleY` from 0 to 1 driven by `useScroll`/`whileInView` with transform-origin at the top. Each dot scales in and turns accent when its item enters the viewport. Under reduced motion, the line renders fully drawn.
- [ ] **Step 4:** Run `pnpm e2e about resume`. Expected: PASS.
- [ ] **Step 5:** Commit with message `feat: about and resume pages`.

---

### Task 8: Portfolio grid, filter and generated covers

**Files:**
- Create: `app/[locale]/(site)/portfolio/page.tsx`, `components/portfolio/ProjectFilter.tsx`, `ProjectCard.tsx`, `ProjectCover.tsx`
- Test: `tests/e2e/portfolio.spec.ts`

**Interfaces:**
- Consumes: `getProjects`, `parseFilter`, `filterProjects`, `techRegistry`, `useCursorGlow`
- Produces:
  - `<ProjectCover project: Project size: 'card'|'hero'>`. Uses `next/image` when `image` is set. Otherwise renders the generated cover (§7.6): 16:10, `--card-2` background with a corner glow, title in Sora 600, up to 4 stack logos and a type label. The wrapper has `style={{ viewTransitionName: 'cover-' + slug }}`.
  - `<ProjectCard project>` is a link to `/portfolio/[slug]`.

- [ ] **Step 1:** Write the failing e2e tests:
  - `/portfolio` shows 4 cards in spec order.
  - Clicking the "AI" pill sets the URL to `?filter=ai` and shows exactly Ecommerce Bakery and Buddy Verse.
  - Loading `/portfolio?filter=mobile` directly shows EV Battery Swap and Buddy Verse.
  - `/portfolio?filter=foo` shows all 4 cards with "All" active.
  - On desktop, hovering a card reveals the text "View Project".
- [ ] **Step 2:** Run `pnpm e2e portfolio`. Expected: FAIL.
- [ ] **Step 3:** Implement:
  - The filter state uses `router.replace` with `scroll: false`.
  - Cards are wrapped in `AnimatePresence` + `layout`. Leaving cards go to opacity 0 and scale 0.96.
  - `searchParams` is read on the client so the page stays static.
- [ ] **Step 4:** Run `pnpm e2e portfolio`. Expected: PASS.
- [ ] **Step 5:** Commit with message `feat: filterable portfolio grid with generated covers`.

---

### Task 9: Project detail pages

**Files:**
- Create: `app/[locale]/(site)/portfolio/[slug]/page.tsx`, `components/portfolio/ProjectDetail.tsx`
- Modify: `next.config.ts` to enable `experimental.viewTransition` if the installed Next.js supports it. Otherwise leave it, and the fade fallback applies.
- Test: `tests/e2e/project-detail.spec.ts`

**Interfaces:**
- Consumes: `getProject`, `getNeighbors`, `getProjects` (for `generateStaticParams` × `locales`), `ProjectCover`, `l`

- [ ] **Step 1:** Write the failing e2e tests:
  - `/portfolio/artle-bakeshop` shows the title, the "Client" label, 2026, Live and GitHub buttons with the spec hrefs, the Problem section and 6 highlight items.
  - `/portfolio/ev-battery-swap` has a GitHub button only, with no Live button.
  - `/portfolio/buddy-verse` contains the rebuilt-note sentence verbatim.
  - Previous/next navigation works: from `artle-bakeshop`, "Next" goes to `/portfolio/ecommerce-bakery`.
  - `/portfolio/nope` returns 404 inside the shell.
  - The Portfolio tab has `aria-current="page"` on detail pages.
  - `/vi/portfolio/buddy-verse` renders the `vi` strings.
- [ ] **Step 2:** Run `pnpm e2e project-detail`. Expected: FAIL.
- [ ] **Step 3:** Implement following spec §8.2. Use `dynamicParams = false`.
- [ ] **Step 4:** Run `pnpm e2e project-detail`. Expected: PASS.
- [ ] **Step 5:** Commit with message `feat: project detail pages`.

---

### Task 10: Contact form and API (mock-backed)

**Files:**
- Create: `lib/contact/schema.ts`, `lib/contact/handler.ts`, `lib/contact/deps.ts`, `app/api/contact/route.ts`, `app/[locale]/(site)/contact/page.tsx`, `components/contact/ContactForm.tsx`
- Test: `tests/unit/contact-schema.test.ts`, `tests/unit/contact-handler.test.ts`, `tests/e2e/contact.spec.ts`

**Interfaces:**
- Produces:
  - `contactSchema`, a zod object:
    - `name`: trimmed, 1–100 characters
    - `email`: trimmed, valid email
    - `subject`: trimmed, up to 150 characters, optional, `''` becomes `undefined`
    - `message`: trimmed, 10–5000 characters
    - `company`: honeypot, string, optional
    - `locale`: `'en'|'vi'`
  - `type ContactInput = z.infer<typeof contactSchema>`
  - `type Mailer = { send(m: { subject: string; text: string; html: string; replyTo: string }): Promise<void> }`
  - `handleContact(body: unknown, deps: { mailer: Mailer }): Promise<{ status: 200|400|502; body: { ok: boolean; errors?: Record<string,string> } }>`
  - `createContactDeps(env): { mailer }`:
    - Uses Resend when `RESEND_API_KEY` is set. Otherwise uses a console mailer that logs the message, and in production makes `send` throw.
    - `// shortcut: no rate limiting, add Upstash if spam gets past the honeypot`
  - The Resend sender is `Portfolio <onboarding@resend.dev>` and the recipient is `CONTACT_TO_EMAIL`.

- [ ] **Step 1:** Write the failing unit tests:
  - **Schema:**
    - Accepts a valid payload with name "Nguyễn Văn Ă".
    - Rejects `message: '          '` because it is too short after trimming.
    - Rejects `email: 'x'`.
    - Rejects a 5001-character message.
  - **Handler:**
    - A valid body returns 200, and the mailer receives subject `[Portfolio] Hello — Nguyễn Văn Ă`, `replyTo` equal to the visitor's email, and text containing the message and `Locale: vi`.
    - A missing subject gives `[Portfolio] New message — <name>`.
    - An invalid body returns 400 with `errors.email`, and the mailer is not called.
    - A filled `company` returns 200, and the mailer is not called.
    - `createContactDeps({ NODE_ENV: 'production' })` (no `RESEND_API_KEY`) yields a mailer whose `send` rejects, so the handler returns 502.
    - A mailer that throws returns 502.
- [ ] **Step 2:** Run `pnpm test contact`. Expected: FAIL.
- [ ] **Step 3:** Implement the schema, handler and deps. `route.ts` returns `NextResponse.json(body, { status })`.
- [ ] **Step 4:** Run `pnpm test`. Expected: PASS.
- [ ] **Step 5:** Write the failing e2e tests `contact.spec.ts`. Use `page.route('/api/contact')` to mock the responses.
  - Submitting an empty form shows inline field errors linked via `aria-describedby`, inside an `aria-live="polite"` region.
  - A valid submit with a delayed 200 disables the button, shows a spinner and makes exactly one request even after a double click. It then shows the success panel and a toast.
  - A 502 response shows an error containing `nguyenngocthach2301@gmail.com`.
  - The quick contact rows (email copy, phone, LinkedIn, GitHub) and Download CV are visible.
  - The honeypot input is not visible and has `tabIndex=-1` and `autocomplete="off"`.
- [ ] **Step 6:** Implement `ContactForm` following spec §5.8. Client-side validation uses `contactSchema`. Labels and messages come from the message files.
- [ ] **Step 7:** Run `pnpm e2e contact`. Expected: PASS.
- [ ] **Step 8:** Commit with message `feat: contact form with validation and honeypot`.

---

### Task 11: SEO, Open Graph, analytics

**Files:**
- Create: `lib/seo.ts`, `app/sitemap.ts`, `app/robots.ts`, `app/[locale]/opengraph-image.tsx` (site-wide, reused by project pages)
- Modify: every page to add `generateMetadata`. `app/[locale]/layout.tsx` gets `<Analytics />`, and the About page gets JSON-LD.
- Test: `tests/unit/seo.test.ts`, `tests/e2e/seo.spec.ts`

**Interfaces:**
- Produces:
  - `pageMetadata({ locale, path, title, description }): Metadata`. Builds the title `<title> — Nguyen Ngoc Thach`, the canonical URL from `NEXT_PUBLIC_SITE_URL`, `alternates.languages` for the enabled locales plus `x-default` → en, and OG/Twitter fields.
  - `personJsonLd(locale): object`

- [ ] **Step 1:** Write the failing tests:
  - **Unit:** `pageMetadata({locale:'vi', path:'/resume', …}).alternates.languages` equals `{ en: SITE+'/resume', vi: SITE+'/vi/resume', 'x-default': SITE+'/resume' }`.
  - **e2e `/sitemap.xml`:** contains 2 × (4 tab pages + 4 project pages) = 16 URLs.
  - **e2e `/robots.txt`:** allows `/` and references the sitemap.
  - **e2e `/`:** has `link[rel=alternate][hreflang=vi]`, a `script[type="application/ld+json"]` whose JSON has `@type: 'Person'`, `name: 'Nguyen Ngoc Thach'`, `sameAs` containing both profile URLs, and `alumniOf.name: 'FPT University'`.
  - **e2e OG image:** `/opengraph-image` returns 200 with `content-type: image/png`, and `/portfolio/artle-bakeshop` has an `og:image` meta tag.
- [ ] **Step 2:** Run `pnpm test seo && pnpm e2e seo`. Expected: FAIL.
- [ ] **Step 3:** Implement following spec §10.1. The OG images are 1200×630 in Ice/Sky colours and load Sora through `fetch` of the font file.
- [ ] **Step 4:** Run `pnpm test seo && pnpm e2e seo`. Expected: PASS.
- [ ] **Step 5:** Commit with message `feat: metadata, hreflang, sitemap, json-ld and og images`.

---

### Task 12: Quality gate (a11y, responsive, reduced motion, performance)

**Files:**
- Create: `tests/e2e/a11y.spec.ts`, `tests/e2e/responsive.spec.ts`
- Modify: whatever these tests reveal

- [ ] **Step 1:** Write the tests:
  - **a11y:** axe on `/`, `/resume`, `/portfolio`, `/portfolio/buddy-verse`, `/contact` and `/vi` finds zero `serious` or `critical` violations.
  - **Keyboard:** Tab from page start reaches the nav, the CTA and every form field, with a visible focus outline.
  - **Responsive:** at widths 360, 390, 768, 1024, 1280 and 1440, `/` and `/portfolio` have no horizontal overflow (`scrollWidth <= clientWidth`). Below 768, the last content element's bottom edge is above the nav bar's top after scrolling to the end.
  - **Reduced motion and touch:** check once by hand (DevTools emulation), with no automated test (cut).
- [ ] **Step 2:** Run `pnpm e2e a11y responsive`. Fix the failures until everything passes. Check `--muted` on `--card-2` contrast in particular.
- [ ] **Step 3:** Run Lighthouse in mobile mode against `pnpm build && pnpm start` for `/`, `/portfolio`, `/portfolio/artle-bakeshop` and `/vi`:
  ```bash
  npx lighthouse <url> --preset=perf --form-factor=mobile --only-categories=performance,accessibility,best-practices,seo
  ```
  Expected: every category ≥ 90, LCP < 2.5s and CLS < 0.1. Fix regressions: lazy-load Motion features, trim fonts, set image `sizes`.
- [ ] **Step 4:** Compare against `.superpowers/brainstorm/22552-1796282415/content/visual-identity-v2.html` (B3) side by side: tokens, type, radii.
- [ ] **Step 5:** Commit with message `test: accessibility and responsive gates`.

---

### Task 13: Provisioning and launch (Thach does the account steps)

Thach does steps 1–3. They require his accounts; the agent must not create accounts or enter keys.

- [ ] **Step 1 (Thach):** Create or confirm accounts:
  - Vercel, linked to the GitHub repo.
  - **Resend, registered with `nguyenngocthach2301@gmail.com`.** Without a custom domain, Resend only delivers to the account owner's address.
- [ ] **Step 2 (Thach):** Add the env vars from `.env.example` in Vercel, for Production and Preview. Set `NEXT_PUBLIC_SITE_URL` to the production URL.
- [ ] **Step 3 (Thach):** Supply the avatar file. The agent then saves it as `public/avatar.webp`, sets `profile.avatar` and commits.
- [ ] **Step 4:** Deploy a preview. Verify end to end:
  - A real form submission arrives in Gmail with a working Reply-To.
  - The OG previews render in LinkedIn's Post Inspector.
- [ ] **Step 5 (Thach):** Review every `// DRAFT` string and the full Vietnamese translation (spec §5.10). Apply his edits and remove the DRAFT markers.
- [ ] **Step 6:** Launch gating (spec §5.9):
  - Once both locales are confirmed, promote to production.
- [ ] **Step 7:** Commit the content edits with message `content: confirmed copy for launch`.
