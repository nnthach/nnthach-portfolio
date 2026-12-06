# GEO and AEO strategy: nnthach.id.vn

## 1. Goal and realistic targets

The site is a personal portfolio, so the one query it must win is the name: "Nguyen Ngoc Thach", "Nguyễn Ngọc Thạch", "nnthach", plus "Nguyen Ngoc Thach software engineer". Generic queries such as "full stack developer vietnam" are owned by job boards and agencies and are not a target.

For AI search (ChatGPT Search, Gemini, Perplexity, Google AI Overviews) the aim is that, when asked about Thach, they:
- pick this site as the source;
- tell him apart from his namesakes;
- repeat accurate facts: FPT University 2026, full-stack with a backend focus, RAG chatbot, n8n, the stack.

## 2. Principles

1. **One entity, one ID.** Every page and locale points to the same `Person` (`https://nnthach.id.vn/#person`). The profiles that confirm it are listed in `sameAs`: GitHub and LinkedIn.
2. **Facts are quotable as sentences.** Answer engines lift short self-contained passages. Each quick answer stands on its own and names Thach, not only "he".
3. **Every claim links to evidence.** AI and RAG claims link to the project page that shows them.
4. **No invented authority.** No fake reviews, awards, metrics or employers. Unconfirmed items stay out until the owner confirms them.
5. **Content parity.** The EN and VI pages carry the same facts, and the structured data carries the same entity.

## 3. On-site work

| Item | Status |
|---|---|
| ProfilePage + Person + WebSite graph on `/` and `/vi` | Done |
| Quick answers (5 Q&As, EN/VI) | Copy approved 2026-12-06. Shown on the About page, then removed from the UI at the owner's request (design); kept in `/llms.txt` |
| `/llms.txt` generated from the content files | Done, as an experiment |
| Case-study depth on project pages (decisions, trade-offs, results) | Needs owner input |
| A short write-up of one real n8n workflow | Needs owner input |
| Localized VI project titles | Needs owner decision |

## 4. Off-site entity consistency (owner actions, not done by Claude)

The goal is that GitHub, LinkedIn and the site use the same name, role and link, so search engines and AI see one person.

**GitHub (github.com/nnthach)**
- Website is already https://nnthach.id.vn. Keep it.
- Display name: consider "Nguyen Ngoc Thach (Thach Nguyen)", or keep "Thach Nguyen". `alternateName` already links the two.
- Bio, under 160 characters so it is not cut off. Example: "Software Engineer (FPT University 2026). Full-stack, backend-focused: Next.js, NestJS, FastAPI, PostgreSQL, Redis. RAG and n8n."
- Add a description, the live URL and topics (`nextjs`, `rag`, `pgvector`, `fastapi`, `react-native`) to `ecommerce-bakery`, `artlebake-shop`, `Buddy-Verse-Mobile` and `EV-Battery-Swap-Mobile`. Link each repo back to its page on nnthach.id.vn.
- Pin those four repos.
- In the profile README (`nnthach/nnthach`), put one line and a link to nnthach.id.vn.

**LinkedIn (linkedin.com/in/nnthach)**
- Name "Nguyen Ngoc Thach" to match the site, with the headline "Software Engineer | Full-stack (backend-focused) | Next.js, NestJS, PostgreSQL | RAG, n8n".
- Contact info → Website → https://nnthach.id.vn (type "Portfolio").
- Education: FPT University, Software Engineering, 2022-2026.
- Under Featured, add the portfolio and the Ecommerce Bakery project.

**Authority you can earn honestly**
- Write one technical post, for example "How I built a RAG chatbot with Cohere and pgvector for a bakery store", on dev.to, Viblo or a blog on this domain. Link it to the project page. Original writing with real decisions is what AI engines cite.

## 5. Decisions needing the owner

| ID | Decision | Default if no answer |
|---|---|---|
| D1 | Google Search Console verification | Verified by owner 2026-12-06 (outside the site code; no meta tag needed) |
| D2 | AI training preference in robots.txt: for example `GPTBot` / `Google-Extended` / `CCBot` disallowed, while search bots (`OAI-SearchBot`, `PerplexityBot`, Googlebot) stay allowed. | Allow all (current) |
| D3 | Quick-answer wording and VI translation | Approved 2026-12-06 |
| D4 | Project case-study details: decisions, trade-offs, results, team size. | Pages unchanged |
| D5 | One concrete n8n workflow: what it automated, the trigger, the tools. | Generic mention only |
| D6 | Whether to show the title as "Software Engineer" or "Full-stack Developer". The site and schema use "Software Engineer". | "Software Engineer" |
| D7 | Keep `/llms.txt` after 60 days if it shows no AI crawler hits in the logs. | Keep (cost is near zero) |
