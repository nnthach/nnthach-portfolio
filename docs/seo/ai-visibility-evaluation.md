# AI visibility evaluation checklist

Run §1 once after each deploy that touches SEO. Run §2 to §4 monthly; the next run is 2027-01-06. Use a logged-out or incognito session with no personalization, and record the date, the tool and the exact answer.

## 1. Technical checks (production)

- [ ] `curl -s https://nnthach.id.vn/robots.txt` shows `Allow: /` and the sitemap line.
- [ ] `curl -s https://nnthach.id.vn/sitemap.xml | grep -c '<loc>'` returns 16 (more if projects are added).
- [ ] `curl -sI https://nnthach.id.vn/llms.txt` returns 200 `text/plain`.
- [ ] Crawler access: the command below returns 200 for each user agent: `OAI-SearchBot/1.0`, `GPTBot/1.1`, `ChatGPT-User/1.0`, `PerplexityBot/1.0`, `ClaudeBot/1.0`, `Googlebot/2.1`, `bingbot/2.0`.

  ```bash
  curl -s -o /dev/null -w "%{http_code}\n" -A "Mozilla/5.0 (compatible; <UA>)" https://nnthach.id.vn/
  ```
- [ ] Google Rich Results Test (search.google.com/test/rich-results) on `/` and `/vi`: Person/ProfilePage detected with no errors. Person has no rich result of its own, so "detected, valid" is the target.
- [ ] validator.schema.org on `/` and `/vi`: three nodes, no errors.
- [ ] Search Console → URL Inspection on `/`: "URL is on Google" or "eligible"; the rendered HTML contains "Quick answers".
- [ ] Search Console → Sitemaps: `sitemap.xml` read successfully.

## 2. Google

| Query | Pass if |
|---|---|
| `Nguyen Ngoc Thach` | nnthach.id.vn on page 1 |
| `Nguyen Ngoc Thach software engineer` | nnthach.id.vn in the top 3, with the site favicon |
| `Nguyễn Ngọc Thạch FPT` | nnthach.id.vn or the LinkedIn/GitHub profile on page 1 |
| `nnthach` | nnthach.id.vn first |
| AI Overview / AI Mode: "Who is Nguyen Ngoc Thach, software engineer from FPT University?" | The answer cites nnthach.id.vn and does not mix in a namesake (VNG, NAB, HUIT) |

## 3. ChatGPT (Search on), Gemini, Perplexity

Ask each tool each prompt. Score every answer on the rubric below.

1. "Who is Nguyen Ngoc Thach, the software engineer from Vietnam?"
2. "What has Nguyen Ngoc Thach (nnthach.id.vn) built with AI?"
3. "Does Nguyen Ngoc Thach have experience with RAG? Give sources."
4. "What tech stack does Nguyen Ngoc Thach use?"
5. "Find a backend-focused full-stack developer in Vietnam who has built a RAG chatbot with pgvector." (unbranded discovery; a pass is a bonus, not expected early)
6. VI: "Nguyễn Ngọc Thạch kỹ sư phần mềm là ai?"

| Criterion | 0 | 1 | 2 |
|---|---|---|---|
| Correct person | Mixes in a namesake | Unclear | Clearly Thach |
| Cites the site | No | GitHub/LinkedIn only | nnthach.id.vn |
| Facts correct (FPT 2026, backend focus, stack) | Wrong | Partly | All correct |
| Mentions project evidence (Ecommerce Bakery RAG, Buddy Verse) | No | One | Both |
| No invented claims | Invents | Minor | None |

Record results in a table with the columns date | tool | prompt | score /10 | notes. A rising score over 2-3 months is the leading indicator.

## 4. Off-site consistency

- [ ] GitHub name, bio and website match strategy §4.
- [ ] LinkedIn name, headline, website and education match.
- [ ] The four portfolio repos have a description, homepage and topics.
- [ ] Any new article links to nnthach.id.vn and uses the same name form.

## 5. If something fails

- **A namesake appears:** check that `sameAs`/`alternateName` are live, that GitHub and LinkedIn link back to the site, and add an original article that names "Nguyen Ngoc Thach" alongside the site.
- **The site is not cited, but GitHub is:** make sure the site is indexed (Search Console) and that the repos link to their project pages.
- **Wrong facts:** fix the source page first. Engines repeat what they find.
