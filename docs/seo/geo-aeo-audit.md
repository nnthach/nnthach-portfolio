# GEO and AEO audit: nnthach.id.vn (2026-12-06)

Scope: the live site at https://nnthach.id.vn (production `f7b40af`) and the code on `main`. This builds on the full SEO audit of 2026-12-04 (local, git-ignored `nnthach.id.vn-audit/`) and does not repeat its fixes that are already deployed (404s for file paths, name-first home title, eager avatar, EN switch without redirect, old host 308).

Severity: **High** blocks entity understanding or citation; **Medium** weakens it; **Low** is polish; **OK** works and is left alone.

## Findings

| # | Area | Finding | Severity | Action |
|---|---|---|---|---|
| 1 | Crawlability | `/`, `/vi` and inner pages return 200 with full content to Googlebot, Bingbot, OAI-SearchBot, GPTBot, ChatGPT-User, PerplexityBot and ClaudeBot (tested with each user agent). No WAF challenge. | OK | None |
| 2 | robots.txt | `User-agent: * Allow: /` plus the sitemap line. Nothing blocks AI search crawlers. No stated AI training preference. | OK / decision | Owner decides on a training opt-out (see strategy, decision D2) |
| 3 | sitemap.xml | 16 URLs (8 paths × EN/VI) with hreflang alternates; no `lastmod`. | Low | Left as is; `lastmod` without real dates adds nothing |
| 4 | Server-rendered HTML | All copy, headings and links are in the initial HTML (prerendered); no content depends on JavaScript. | OK | None |
| 5 | Metadata | Unique titles and descriptions per page and locale; home title "Nguyen Ngoc Thach \| Software Engineer". | OK | None |
| 6 | Canonical and hreflang | Self-canonical on every page; reciprocal `en`/`vi`/`x-default` alternates. | OK | None |
| 7 | Structured data | Home had a single `Person` node with no `@id`, `image` or `description`, and no `WebSite` or `ProfilePage`. The VI home emitted `url: /vi`, so EN and VI described the "same" person with different URLs. | High | Replaced with a linked `ProfilePage` + `Person` + `WebSite` graph, one `@id` for both locales |
| 8 | Entity identity | Name searches return namesakes (a VNG engineer, a NAB engineer, a HUIT alumnus). The site had no machine-readable link from "Nguyen Ngoc Thach" to the GitHub display name "Thach Nguyen" or the Vietnamese spelling. | High | `alternateName`, `sameAs`, `alumniOf` with a Wikipedia `sameAs`, `hasCredential` |
| 9 | Positioning | Home copy says "Software Engineer … full stack … AI" but never states the degree, the backend focus or RAG/n8n experience in a quotable sentence. | Medium | Quick answers, now only in `/llms.txt` (removed from the page by the owner) |
| 10 | AEO structure | No question/answer content. The H1 is "About me" and the name sits in a sidebar H2, so no heading says who the page is about. | Medium | Five Q&As were added, then removed from the page at the owner's request; open |
| 11 | Evidence linking | AI claims on the home page did not link to the project that proves them. | Medium | Each AI answer links to its project page |
| 12 | Project depth | Project pages are 160-250 words with no technical decisions or outcomes. | Medium | Needs owner input (decision D4); no content invented |
| 13 | n8n evidence | n8n appears as a skill and a service, but no project or write-up shows an n8n workflow. | Medium | Owner to supply a real example (decision D5) |
| 14 | llms.txt | `/llms.txt` returned 404. | Low | Added as a generated experiment |
| 15 | Analytics | GTM `GTM-KFLVRQT8` loads once per page, including on EN/VI. No GA4 tag yet. Vercel Analytics present. No duplicate tracking. | OK | GA4 when a Measurement ID exists |
| 16 | Search Console | No `google-site-verification` meta tag in the HTML. Owner confirmed the property is verified (2026-12-06). | OK | Done 2026-12-06: sitemap submitted (16 URLs read), indexing requested for `/` and `/vi` |
| 17 | GitHub | Website field already points to https://nnthach.id.vn. Display name "Thach Nguyen" differs from the site; bio truncated; the four portfolio repos have no description or topics. | Medium | Recommendations in strategy §4 |
| 18 | LinkedIn | Not readable without login. | Unknown | Owner checks against strategy §4 |
| 19 | Heading order | The sidebar name is an H2 that comes before the page H1 on every page. | Low | Left alone: shell-wide UI change, small benefit |

## What already worked and was not touched

- Prerendering, canonicals, hreflang, sitemap and robots.
- The per-page metadata from `lib/seo.ts`.
- GTM and Vercel Analytics.
- The "Ask AI" row on the home page (ChatGPT, Claude, Grok prompts).
