# Portfolio — Nguyen Ngoc Thach — Design Specification

- **Date:** 2026-12-03
- **Status:** Draft, waiting for Thach's approval
- **Owner:** Nguyen Ngoc Thach (GitHub `nnthach`)
- **Sources:** CV `/Users/nttn/Documents/CV/NNTHACH_FULLSTACK.pdf`, the brainstorming conversation (2026-12-03), the reference site https://aakashrajbanshi.com.np/, and Thach's public GitHub repos.

> **Rule for every word on the site:** each fact must come from the CV, from this document, or from Thach himself. Never invent metrics, years of experience, clients, skills or achievements. If something is missing, leave a visible TODO and ask. Do not fill the gap.

---

## 1. Intent and why

Thach graduates in Software Engineering from FPT University (2026). He wants a personal portfolio that gets him hired as a **Full-stack Developer, AI Full-stack Engineer, or Backend Developer**. He also wants it to work for startup founders and technical teams who need someone to build products and bring AI into them.

The site needs to show that he can **build complete, practical products** across the stack, and that he is **passionate about applying AI** to real products and everyday work. Visitors should be able to check his work and experience quickly, then **contact him**.

### Audiences
1. **Recruiters and hiring managers, often non-technical.** They skim for a minute or two and need plain language. This is why the About page and the "What I enjoy" cards avoid jargon.
2. **Technical reviewers and founders.** They go deeper: the Resume tab, project detail pages and GitHub repos. Technical detail lives in those places.

### Primary CTA
**"Let's Work Together"**, which leads to the Contact form. It is backed by easy access to the CV download, GitHub, LinkedIn, email and phone.

---

## 2. Goals, non-goals, anti-goals

### Goals
- A visitor understands who Thach is and what he does within 10 seconds of landing on `/`.
- Four projects can be explored, each with its own shareable page.
- The CV is one click away from every page.
- Visitors can contact Thach through a working contact form that emails him.
- The site is bilingual (English default, Vietnamese).
- It has a distinctive, polished look and smooth, purposeful motion, without reading as a template clone.
- Adding a new project means editing data, not components. Thach plans to add newer projects soon.

### Non-goals (v1)
- An AI chatbot about Thach. This is **Phase 2** (§13).
- A blog. Thach has no posts, so the tab is removed.
- A certificates section. Removed at Thach's request.
- A CMS or admin UI. Content lives in typed files in the repo.
- A map on the Contact page. Dropped, because "Vietnam" is too broad to pin on a map.

### Anti-goals (failure even if it technically works)
- **Any invented or inflated claim.** This includes "4+ years", "100+ websites", WordPress/SEO, AI agents as a product, and skills not backed by the CV. Recruiters cross-check the site against the CV.
- **Looking like an unmodified vCard template.** See §4.
- **Jargon in the About text or the "What I enjoy" cards.**
- **Animation that slows reading or hurts performance**, or animation that ignores `prefers-reduced-motion`.
- **Mentioning "AI agents" or "multi-agent" anywhere except the single skill badge "Multi-Agent Workflows"** (§5.4). Thach decided this explicitly.

---

## 3. Approaches considered

### 3.1 Design direction (picked: B)
| | Approach | Trade-off |
|---|---|---|
| A | Keep the reference (vCard) nearly as-is, swap content | Fastest and proven, but recruiters may recognise the template, which defeats "distinctive". |
| **B** | **Keep its skeleton (profile sidebar, dark cards, tab nav, timeline, mobile bottom nav), redo the identity (colour, type, card details) and add signature interactions** | Keeps what Thach likes and makes it his own. More design work than A. |
| C | Use it only as inspiration, with a new layout (for example long scroll) | Most original, but loses what Thach liked about the reference. |

### 3.2 Tech stack (picked: a)
| | Approach | Trade-off |
|---|---|---|
| **a** | **Next.js (App Router) + TypeScript + Tailwind CSS + Motion, deployed on Vercel** | Thach's daily stack, so he can maintain it. Server routes handle the contact form and the future RAG bot. The repo doubles as a code sample. |
| b | Vite + React SPA (like the reference) | Light, but tab content is poorly indexed and the form needs an external service. |
| c | Astro | Best raw performance and SEO, but unfamiliar to Thach, and route-transition motion is harder. |

### 3.3 Other decisions with options
- **Contact:** (a) **form that emails Thach**, *picked*. (b) Buttons only. (c) Both.
- **"Ask AI":** (a) real RAG bot now. (b) Links that open ChatGPT/Claude with a prompt. **(c) Ship (b) now and build (a) in Phase 2**, *picked*.
- **Language:** English only, or **bilingual EN/VI with English as default**, *picked*.
- **Buddy Verse client-side API key issue:** **(a) include the project and openly note the lesson**, *picked*. (b) Fix the repo first. (c) Hide the repo link.
- **Visual identity:** explored A Lime, B1 Cyan glow, B2 Electric Blue, **B3 Ice/Sky** (*picked*), B4 Periwinkle, L1 light beige, L2 espresso/champagne, K1–K3 black with beige. Mockups are in `.superpowers/brainstorm/22552-1796282415/content/`.

---

## 4. Reference site analysis

**URL:** https://aakashrajbanshi.com.np/. Built with Vite and React as a single-page app. The tab changes but the URL stays the same.

**Origin:** its CSS variable names (`--eerie-black-1`, `--vegas-gold`, `--orange-yellow-crayola`, `--ff-poppins`, `--bg-gradient-jet`) match the open-source **vCard** personal-portfolio template. The reference is a customised vCard. We keep its structure and replace its identity.

### 4.1 What it does

**Layout**
- At ≥1250px: a sticky **profile sidebar** card on the left (avatar, name, title pill, email, location, live local time, social icons) and one large **main card** on the right.
- The tab navbar sits in the main card's top-right corner, as a tab with its own darker background and a rounded bottom-left corner.

**Tabs**
- About, Resume, Portfolio, Blog, Contact.
- The active tab is shown in the accent colour.
- Each page title has a short accent bar underneath (about 40×5px, rounded).

**About**
- Intro text.
- A "What I'm doing" grid of four cards: icon, title, one line of text.
- Skill chips, each with a logo and a name.
- Certificates.
- A row of "Ask AI about my work" buttons that open ChatGPT, Claude and Grok with a prefilled prompt.

**Resume**
- Two timeline sections, Education and Experience. Each has a heading icon in a small rounded box and a vertical line with dot markers.
- Each entry shows the role (bold), the company, the dates in the accent colour with an auto-calculated duration ("• 1 yr 10 mo"), the location in italics, and bullets with accent-coloured markers.

**Portfolio**
- Filter pills: All / Applications / Web development / UI/UX / Tools.
- Project cards: cover image, title, category, one-line description and tech tags.
- Paginated six per page.
- On hover, the image zooms slightly and a "View Project" pill appears over it.

**Contact**
- A map preview and a message form.

**Colour**
- Background `hsl(0 0% 7%)`. Cards are charcoal `hsl(240 2% 12–13%)` with soft diagonal gradients and gradient borders.
- One accent: gold `hsl(45 100% 72%)`.

**Type**
- Manrope, weights 300–800. Page titles 32px/600. Scale 11–24px.

**Motion**
- Restrained.
- Keyframes: `fade`, `scaleUp`, `slideIn` (100px → 0) and `slideInRight`.
- Durations 0.25s and 0.5s, eased.
- Hover lift with shadow on service cards and skill chips.
- Avatar lightbox with a slight overshoot (`cubic-bezier(.34,1.3,.64,1)`).
- Honours `prefers-reduced-motion`.

**Responsive**
- Breakpoints at 450, 580, 768, 1024 and 1250px.
- Below about 768px, the sidebar collapses into a compact header card with a "Show contacts" chevron, and the tab bar becomes a **fixed bottom bar** with a blurred dark background.
- 768–1249px: the profile card stacks on top and the tab bar stays in the main card's top-right corner.

### 4.2 Kept, changed, added

| Kept (skeleton) | Changed (identity) | Added (signature) |
|---|---|---|
| Profile sidebar + main card | Gold → **Ice/Sky** palette | Each tab and each project has its **own URL** |
| Tab bar in the card corner; bottom bar on mobile | Manrope → **Sora + Inter** | Sliding active-tab indicator |
| Page title + accent bar | Card radius 18px, pill chips | Cursor-following border glow on cards |
| Timeline Resume with durations | Subtle top-down sky glow on the main card | Staggered entrance on first load |
| Filterable project grid with hover reveal | 6 "What I enjoy" cards instead of 4 | Timeline line draws as you scroll |
| "Ask AI" prefilled-prompt links | Skills grouped by category | Project card expands into the detail page |
| Avatar lightbox | No Blog, no Certificates, no map | Magnetic CTA button |
| Reduced-motion support | | EN/VI switch |

---

## 5. Content (source of truth)

All copy below is **final English unless marked DRAFT**. Vietnamese copy is translated from it and must be reviewed by Thach before launch (§11).

### 5.1 Profile (sidebar)
- **Name:** Nguyen Ngoc Thach
- **Title pill:** Software Engineer
- **Avatar:** Thach supplies the file at build start. Until then, show a monogram placeholder "NT". Display it with rounded corners (18px), not black-and-white. *(The B-direction mockups used a rounded square.)*
- **Email:** nguyenngocthach2301@gmail.com. Shown with a mailto link and a copy-to-clipboard button that confirms with a toast.
- **Phone:** 0903 532 335. Shown with a `tel:+84903532335` link. Thach chose to show it publicly, knowing it may attract scrapers.
- **Location:** Vietnam
- **Local time:** live clock in Asia/Ho_Chi_Minh time, "HH:mm (UTC+7)". *My call, kept from the reference.*
- **Socials:** GitHub https://github.com/nnthach and LinkedIn https://www.linkedin.com/in/nnthach/
- **Buttons:** Download CV (`/cv/Nguyen-Ngoc-Thach-CV.pdf`, the copy of `NNTHACH_FULLSTACK.pdf`) and the EN/VI switch.

### 5.2 About, intro (final, Thach's own words)
> Hi, I'm Thach — a Software Engineer who enjoys turning ideas into real-world products.
>
> I build across the full stack, from user-facing interfaces to backend systems, for both web and mobile applications. I care about creating software that is fast, reliable, and genuinely useful — not just technically sound, but meaningful to the people who use it.
>
> I'm also passionate about AI and constantly exploring ways to make it practical. Whether it's integrating AI into products, building intelligent applications, or automating workflows, I enjoy using technology to simplify everyday tasks and create smarter solutions.
>
> Have an idea worth building? Let's make it happen.

The last line is followed by the **Let's Work Together** button, which links to `/contact`.

### 5.3 About, "What I enjoy" (6 cards, in this order)
| # | Title | Text |
|---|---|---|
| 1 | Web Development | Building complete web apps, from the screens people use to the systems that power them. |
| 2 | Mobile Apps | Creating cross-platform apps for iOS and Android that feel smooth and simple. |
| 3 | AI Solutions | Bringing AI into real products and everyday work to make things smarter, faster and easier. |
| 4 | Workflow Automation | Automating repetitive tasks with n8n and AI so people can focus on what matters. |
| 5 | Building Real Products | Turning ideas into working products that solve real problems for real users. |
| 6 | Problem Solving | Breaking down complex problems and finding simple, practical solutions that actually work. |

Each card has a line icon (Lucide) in a small outlined accent box. The grid is 2 columns at ≥580px and 1 column below that.

### 5.4 About, Skills (grouped)
Each badge shows **logo + name**. Tools use their brand logo (Simple Icons). Concepts with no logo use a Lucide line icon in the same style. Logos are **monochrome**, using the muted text colour, and switch to the accent colour on hover. *(My call, so a row of multicolour logos does not fight the restrained palette.)*

| Group | Badges |
|---|---|
| Frontend & Mobile | JavaScript, TypeScript, React, Next.js, React Native, Tailwind CSS |
| Backend | Node.js, NestJS, Express, Python, FastAPI, WebSocket, RabbitMQ |
| Database | PostgreSQL, MySQL, SQL Server, MongoDB, Supabase, Redis |
| AI & Automation | AI Chatbots & Assistants, RAG (Retrieval-Augmented Generation), AI Image Generation, Prompt Engineering, Workflow Automation (n8n), Multi-Agent Workflows |
| DevOps & Tools | Docker, GitHub Actions, Git, Claude, Codex |

Go and Gin are intentionally excluded, even though the CV lists them.

### 5.5 About, Ask AI row
Heading: **"Still curious? Ask AI about my work"**. There are three buttons, ChatGPT, Claude and Grok, each with its logo. Each opens in a new tab with this prompt URL-encoded:
`Tell me about Nguyen Ngoc Thach, a Software Engineer, based on https://<site-domain>`
URL formats:
- `https://chat.openai.com/?q=`
- `https://claude.ai/new?q=`
- `https://grok.com/?q=`

On `/vi`, the prompt is in Vietnamese. The domain comes from `NEXT_PUBLIC_SITE_URL`.

### 5.6 Resume
At the top of the tab: a **Download CV** button.

**Education**
- **FPT University**, Bachelor of Software Engineering, 10/2022 – 10/2026, Cumulative GPA 3.1/4.0.

**Experience** (newest first; bullets verbatim from the CV)

1. **Fullstack Developer, Tiximax Logistic**, 05/2026 – 10/2026
   *Tech:* React.js, Next.js, Node.js, NestJS, PostgreSQL, Redis, RabbitMQ, Docker, REST API
   - Built end-to-end features for a cross-border logistics platform serving 3,000+ users, including purchase workflows, dynamic order pricing, role-based access control, and warehouse operations.
   - Developed responsive, role-based dashboards for customers, staff, and warehouse operators using React.js and Next.js, integrated with RESTful APIs.
   - Optimized SQL queries and indexes, and implemented pagination and Redis caching to reduce database load and improve API response time.
   - Implemented API rate limiting and idempotency keys for transactions to prevent duplicate processing and ensure data consistency.
   - Offloaded long-running tasks to RabbitMQ message queues and background jobs to keep APIs responsive.
   - Developed shopping cart, checkout, and order management features (frontend and backend) for a Vietnamese grocery e-commerce platform serving customers in Japan.
   - Used AI-assisted tools for debugging, refactoring, and documentation, with manual code review and testing before merging.

2. **Fullstack Developer, DuoTech**, 03/2026 – 05/2026
   *Tech:* Next.js, Node.js, Express.js, Supabase, PostgreSQL
   - Developed customer-facing landing pages and an internal Content Management System (CMS) using Next.js and Supabase, focusing on responsive design and performance.
   - Built reusable UI components and integrated Supabase Authentication, Database, and REST APIs, implementing CRUD operations, form validation, and dynamic data management.
   - Used AI tools (Claude Code, Codex) to accelerate feature development, debugging, and documentation while maintaining code quality.

3. **Frontend Developer, Amazing Tech**, 01/2025 – 04/2025
   *Tech:* React.js, Node.js, SASS, Bootstrap
   - Developed responsive, user-friendly web interfaces and integrated REST API to deliver seamless user experiences across devices.
   - Contributed to building reusable UI components, improving code maintainability, consistency, and development efficiency across the project.

**Dates and locations**
- Dates display as "May 2026 — Oct 2026 • 6 mo". The duration is computed from the month range, inclusive of both months.
- No location line, because the CV gives none. *(Do not invent one.)*
- The Tiximax and DuoTech date ranges overlap in 05/2026. Show them exactly as the CV states.

### 5.7 Portfolio projects (in this order)

Filter pills: **All · Web · Mobile · AI**. A project can belong to several categories. No pagination in v1.

Every project has a **generated cover** until real images exist (§7.6). Fields per project are defined in §9.3.

#### 1. Artle Bakeshop
- **Slug:** `artle-bakeshop`
- **Type:** Client / Production · **Year:** 2026 · **Categories:** Web
- **Role:** Full-stack developer, built and deployed for a client. The client allowed use of the name and imagery.
- **Links:** Live https://artlebake-shop.vercel.app/ · GitHub https://github.com/nnthach/artlebake-shop
- **Stack:** Next.js, TypeScript, FastAPI, Python, PostgreSQL, Supabase, Redis, BullMQ
- **Card line (DRAFT):** A live bakery storefront with date-based preorders, checkout and payments, built for a real client.
- **Problem (DRAFT):** A local bakery needed customers to order products for specific available dates, and staff to control what can be preordered when.
- **Solution and highlights (from CV):**
  - Next.js storefront with a FastAPI backend supporting product management, preorders, checkout, and payments.
  - Preorder workflow that lets customers order for specific available dates, while staff manage availability and preorder schedules.
  - REST APIs with FastAPI, request validation with Pydantic, and JWT authentication and authorization.
  - Transaction-safe order and payment processing that prevents duplicate payment processing.
  - Redis-based rate limiting.
  - Asynchronous background jobs with BullMQ and Redis for resource-intensive tasks.

#### 2. Ecommerce Bakery (AI chatbot)
- **Slug:** `ecommerce-bakery`
- **Type:** Personal · **Year:** 2026 *(DRAFT: CV gives no date; the repo was last pushed 10/2026. Confirm with Thach.)* · **Categories:** Web, AI
- **Role:** Solo full-stack developer
- **Links:** Live https://ecommerce-bakery-one.vercel.app · GitHub https://github.com/nnthach/ecommerce-bakery
- **Stack:** Next.js, TypeScript, Supabase, PostgreSQL, pgvector, Cohere embeddings, Redis, Tailwind CSS
- **Card line (DRAFT):** A bakery e-commerce platform with an AI assistant that answers customer questions from the store's own data.
- **Problem (DRAFT):** Customers repeatedly ask the same things (opening hours, delivery areas, shipping fees, policies) and want to find products by meaning, not exact words.
- **Solution and highlights (from CV):**
  - Full-stack platform for product, inventory, order and payment management.
  - RAG chatbot answering questions about products, opening hours, delivery areas, shipping fees and policies.
  - Cohere embeddings stored in PostgreSQL pgvector for semantic search and context retrieval.
  - Redis-based API rate limiting.
  - Daily inventory management: availability, low-stock and out-of-stock states, adjustments for damaged or wasted goods.
  - Supabase Auth, authorization, server-side validation, protected routes and Row Level Security.

#### 3. EV Battery Swap Management System
- **Slug:** `ev-battery-swap`
- **Type:** Team · **Period:** 09/2025 – 11/2025 · **Categories:** Web, Mobile
- **Role:** Web and mobile frontend developer (Next.js, React Native), working with backend engineers
- **Links:** GitHub (mobile) https://github.com/nnthach/EV-Battery-Swap-Mobile. *Only Thach's own repo; do not link the team's backend or web repos.*
- **Stack:** Next.js, React Native, NestJS, TypeScript, Tailwind CSS, MySQL, WebSocket
- **Card line (DRAFT):** A web and mobile platform for EV battery-swap stations, with real-time support chat and QR-based swaps.
- **Problem (DRAFT):** EV riders, station staff and operators need one system for stations, batteries, vehicles, reservations, subscriptions and payments, plus instant help when something goes wrong at a station.
- **Solution and highlights (from CV):**
  - Responsive web and mobile features in Next.js and React Native, delivering end-to-end user workflows with backend engineers.
  - Modules for station management, battery monitoring, vehicles, reservations, subscriptions, transactions and reporting dashboards.
  - REST API integration with real-time data sync across web and mobile.
  - Real-time customer support chat over WebSocket between riders and station staff.
  - QR-code battery swap workflow and a battery-locker simulation interface for testing operational scenarios.

#### 4. Buddy Verse
- **Slug:** `buddy-verse`
- **Type:** Team · **Year:** 2025 · **Categories:** Mobile, AI
- **Role:** Owned 100% of the mobile frontend (React Native / Expo). The backend (.NET, MySQL) was built by teammates.
- **Links:** GitHub https://github.com/nnthach/Buddy-Verse-Mobile
- **Stack:** React Native (Expo Router), JavaScript, Gemini 2.5 Flash Image API, remove.bg API, Firebase Storage, SignalR · *Team backend:* .NET, MySQL
- **Card line (DRAFT):** A social app for making friends, where users design their own AI-generated avatar from a text description.
- **Problem (DRAFT):** On a friendship app, people want to express themselves with a personal avatar without needing design skills.
- **Solution and highlights (from the repo; confirm with Thach):**
  - AI avatar and character generation: sends a base image and the user's description to Gemini 2.5 Flash Image, optionally removes the background via remove.bg, uploads the result to Firebase Storage, and sets it as the user's avatar.
  - Real-time one-to-one matching and group chat (SignalR) on the client side.
  - Onboarding, profiles, posts, tasks and rewards leaderboard, membership payment via QR, and admin screens.
- **"If I rebuilt it" note (required, as Thach decided):** *"This early version called the AI APIs directly from the app. If I rebuilt it today, I'd move those calls behind a backend proxy so API keys never ship inside the app."*

### 5.8 Contact page
- **Heading:** "Contact". **Subheading (DRAFT):** "Have a project, a role, or an idea? Send me a message and I'll get back to you."
- **Form fields:** Full name (required), Email (required, validated), Subject (optional), Message (required, 10–5000 characters). The submit button reads "Send Message".
- **Next to the form:** quick contact rows (email with copy button, phone, LinkedIn, GitHub) and a Download CV button.
- **States:** idle → sending (button spinner) → success (inline success panel + toast) or error (inline message with the email shown as fallback).

### 5.9 Launch gating (my call)
- **Preview deployments** (Vercel preview URLs) may show DRAFT copy and the unreviewed Vietnamese locale. Building and testing never wait on content.
- **The production deployment** waits until every item in §5.10 is confirmed. No visible TODOs and no hidden fields in production, so no per-field "confirmed" flag is needed in the content model.

### 5.10 Copy still to be confirmed by Thach (before launch)
- Every line marked **DRAFT** above.
- The Ecommerce Bakery year.
- The Buddy Verse highlights.
- The whole Vietnamese translation.
- The avatar image file.

---

## 6. Information architecture and routes

| Route (EN) | Route (VI) | Content |
|---|---|---|
| `/` | `/vi` | About: intro, What I enjoy, Skills, Ask AI |
| `/resume` | `/vi/resume` | Education and Experience timelines, Download CV |
| `/portfolio` | `/vi/portfolio` | Filterable project grid |
| `/portfolio/[slug]` | `/vi/portfolio/[slug]` | Project detail |
| `/contact` | `/vi/contact` | Contact form and quick contacts |
| `/cv/Nguyen-Ngoc-Thach-CV.pdf` | (same file) | Static CV. English only; there is no Vietnamese CV. |
| `/api/contact` | — | POST handler for the form |

The tab bar has four items: **About · Resume · Portfolio · Contact**. A project detail page highlights the Portfolio tab.

A `404` page uses the same shell and has a "Back to About" link.

---

## 7. Design system: "Ice / Sky" (mockup B3)

### 7.1 Colour tokens
| Token | Value | Use |
|---|---|---|
| `--bg` | `#0b0f14` | Page background |
| `--card` | `#121821` | Sidebar and main card |
| `--card-2` | `#18202b` | Inner cards, chips, tab bar, inputs |
| `--line` | `#253141` | Borders and dividers |
| `--text` | `#eaf3fb` | Primary text and headings |
| `--muted` | `#93a4b8` | Body copy and secondary text |
| `--accent` | `#7dd3fc` | Active tab, title bar, icons, timeline dots, links, focus rings |
| `--accent-dim` | `rgba(125,211,252,.35)` | Icon box borders, chip dots, glow |
| `--btn` | `#e0f2fe` | Primary button background |
| `--btn-text` | `#0b0f14` | Primary button text |
| `--success` / `--danger` | builder's call | Form states, with AA contrast |

- **Main card background:** `linear-gradient(180deg, rgba(125,211,252,.06), transparent 40%)` over `--card`.
- **Contrast:** all text and background pairs must meet WCAG AA. Check `--muted` on `--card-2` in particular.

### 7.2 Typography
- **Headings:** Sora, 500/600/700. **Body:** Inter, 400/500/600. Both load through `next/font` with Latin and Vietnamese subsets. Both fonts support Vietnamese, and the VI locale must render diacritics correctly.
- **Scale** (desktop / mobile):
  - Page title: 32 / 26px, weight 600, letter-spacing −0.02em.
  - Section title: 20 / 18px.
  - Card title: 16px, weight 600.
  - Body: 15px with line-height 1.65.
  - Small: 13px. Micro labels: 11px uppercase with 0.08em letter-spacing.
- **Page title:** followed by a 36×4px accent bar with 3px radius.

### 7.3 Shape, spacing, elevation
- **Radius:** outer cards 18px, inner cards 14px, chips and pills 999px, buttons 12px, avatar 18px.
- **Spacing:** 4px base. Card padding 30px on desktop, 15–20px on mobile.
- **Borders:** 1px `--line`. No heavy shadows. Depth comes from layered card colours and the glow.

### 7.4 Icons
- **Line icons:** Lucide.
- **Brand logos:** Simple Icons, monochrome (§5.4).

### 7.5 Buttons
- **Primary:** `--btn` with `--btn-text`. Used for Let's Work Together, Send Message and Download CV in the Resume tab.
- **Secondary:** transparent with a 1px `--line` border. Text turns `--accent` on hover.
- **Icon buttons:** 32px square on `--card-2`.

### 7.6 Generated project cover
Used when a project has no `image`. It renders at 16:10:
- Background `--card-2` with a soft accent radial glow in one corner.
- The project title in Sora 600.
- Up to 4 tech logos in a row, plus a small type label (Client / Personal / Team).

All covers share one template, so the grid looks deliberate. When `image` is set, `next/image` renders the real image instead.

---

## 8. Components and motion

### 8.1 Layout shell
- `SiteShell` persists across routes and contains `ProfileSidebar`, `MainCard` and `TabNav`. Only the content inside `MainCard` changes on navigation.
- **≥1250px:** two columns, a 275px sticky sidebar plus the main card, with a max width of about 1200px, centred.
- **768–1249px:** the sidebar becomes a horizontal card on top, collapsed by default, with a "Show contacts" toggle that expands to show contact rows and social links. `TabNav` stays in the main card's top-right corner.
- **<768px:** same top card. `TabNav` becomes a fixed bottom bar with a `backdrop-filter: blur` background in `--card` at 75% opacity, and respects the safe area inset.

### 8.2 Components
| Component | Notes |
|---|---|
| `ProfileSidebar` | Avatar button (opens lightbox), name, title pill, contact rows, live clock, socials, Download CV, `LocaleSwitch`. Collapsible below 1250px. |
| `TabNav` | Uses `<nav>` with links and `aria-current="page"`. The active indicator slides between tabs (shared-layout animation). |
| `PageHeader` | Title and accent bar. |
| `ServiceCard` | Icon box, title, text. Hover lift with cursor-follow glow. |
| `SkillGroup` / `SkillBadge` | Group label, then badges (logo/icon + name). |
| `AskAIRow` | Three external link buttons. |
| `Timeline` / `TimelineItem` | Section icon, vertical line, dots, role, company, dates and duration, tech line, bullets. |
| `ProjectFilter` | Pill group (All · Web · Mobile · AI) with an animated active pill. The filter state lives in the URL as `?filter=ai`, so a filtered view is shareable. |
| `ProjectCard` | Cover, type label, title, card line, tech tags. On hover: cover zoom to 1.05 and a "View Project" pill. The whole card links to the detail page. |
| `ProjectCover` | Generated or real image (§7.6). |
| `ProjectDetail` | Back link, cover, title, meta (type, year, role), Live / GitHub buttons, Problem, Solution & highlights, Stack, optional "If I rebuilt it". Previous and next project links at the bottom. |
| `ContactForm` | §5.8 and §10.3. |
| `CopyButton`, `Toast` | Copy email with "Copied" confirmation. |
| `AvatarLightbox` | Overlay with blurred backdrop. Closes on Esc or a click outside. Traps focus. |
| `LocaleSwitch` | EN / VI toggle that keeps the current path (`/resume` ↔ `/vi/resume`). |
| `MagneticButton` | Wraps the primary CTA. |

### 8.3 Motion spec
Use Motion (`motion/react`).

**Defaults**
- Easing: `cubic-bezier(.22,1,.36,1)` (ease-out-quint).
- Durations: 200ms for hover and micro-interactions, 400–500ms for content and route changes.

| Moment | Behaviour |
|---|---|
| First load | The sidebar fades in and rises 12px. 120ms later, the main card follows. Then the page title appears, followed by blocks staggered 60ms apart. Total under 900ms. Plays once per session, not on every route change. |
| Route / tab change | Shell stays still. New content fades in and rises 16px over 400ms. *Exit animation is optional; enter-only is acceptable with App Router.* The tab indicator slides to the new tab. |
| Card hover (service, project, skill) | Lift −4px. A radial border glow in `--accent-dim` follows the cursor through CSS variables set on pointer move. Fine pointers only. |
| Timeline | The vertical line draws top to bottom as the section scrolls into view. Each dot scales in and turns `--accent` when its item enters the viewport. |
| Portfolio filter | Cards re-flow with layout animation. Cards leaving fade and scale to 0.96. |
| Card → detail | The cover morphs into the detail page's hero using the View Transitions API, where supported, with Next.js / React support. Elsewhere, fall back to the standard route-change fade. |
| Primary CTA | Magnetic pull up to 6px toward the cursor within the button's area. Fine pointers only. |
| Avatar lightbox | Scales from 0.9 with a slight overshoot (`cubic-bezier(.34,1.3,.64,1)`) over 320ms. Backdrop blurs in. |
| Copy / form success | Toast slides up from the bottom (above the mobile tab bar) and auto-hides after 3s. |

**Rules**
- With `prefers-reduced-motion: reduce`, all transforms and draw-ons are disabled. Only opacity fades of 150ms or less remain.
- No animation may delay content: text must be readable by first contentful paint plus 1s, and no scroll-jacking is allowed.
- Animate only `transform` and `opacity`. Never animate layout properties outside Motion's layout animations.
- No custom cursor and no particle backgrounds. Thach confirmed this level of motion is enough.

---

## 9. Technical architecture

### 9.1 Stack
- Next.js, current stable version, App Router, TypeScript strict.
- Tailwind CSS v4. Design tokens are CSS variables (§7) mapped into the Tailwind theme.
- `motion` (Motion for React).
- `next-intl` for i18n, with `localePrefix: 'as-needed'`, so English has no prefix and Vietnamese uses `/vi`.
- `lucide-react` for line icons and `simple-icons` (or an equivalent) for brand logos.
- `zod` for form validation, shared between client and server.
- `resend` for email.
- Package manager, linting and formatting: builder's call. Use ESLint + Prettier unless there is a reason not to.

### 9.2 Rendering
All pages are statically generated (SSG) for both locales, including `generateStaticParams` for project slugs. The only dynamic piece is `/api/contact`, plus the client-side clock.

### 9.3 Content model
Content lives in `content/` as typed TypeScript modules. Each localised string is `{ en: string; vi: string }`.

```ts
type Localized = { en: string; vi: string };

type Project = {
  slug: string;
  order: number;
  title: string;                     // proper noun, not translated
  type: 'client' | 'personal' | 'team';
  period: string;                    // "2026" or "2025-09/2025-11"
  categories: ('web' | 'mobile' | 'ai')[];
  role: Localized;
  cardLine: Localized;
  problem: Localized;
  highlights: Localized[];
  stack: string[];                   // keys into the skill/logo registry
  links: { live?: string; github?: string };
  image?: string;                    // real cover; generated cover when absent
  rebuiltNote?: Localized;
};
```

The other modules are `profile.ts`, `about.ts` (intro + services), `skills.ts` (groups → badge keys), `experience.ts` and `education.ts`. Fixed UI strings (button labels, headings) live in next-intl message files `messages/en.json` and `messages/vi.json`.

**Adding a project** means adding one object to `projects.ts`, and optionally an image under `public/projects/`. No component changes.

The same content modules will be the source for the Phase 2 chatbot's knowledge base, so keep them free of presentation markup.

### 9.4 Suggested structure (builder may adjust)
```
app/[locale]/(site)/layout.tsx        # SiteShell
app/[locale]/(site)/page.tsx          # About
app/[locale]/(site)/resume/page.tsx
app/[locale]/(site)/portfolio/page.tsx
app/[locale]/(site)/portfolio/[slug]/page.tsx
app/[locale]/(site)/contact/page.tsx
app/api/contact/route.ts
app/sitemap.ts, app/robots.ts, app/[locale]/opengraph-image.tsx
components/…  content/…  messages/…  public/cv/  public/projects/
```

### 9.5 Contact API (`POST /api/contact`)
1. Parse the body with the shared zod schema. Reject with 400 and per-field errors.
2. **Honeypot:** a hidden field (for example `company`) must be empty. If it is filled, return 200 and silently drop the message.
3. **No rate limit in v1** (cut to keep v1 small: honeypot and validation only). Add one if spam appears (§13).
4. Send through Resend to `CONTACT_TO_EMAIL`, with `reply_to` set to the visitor's email. The subject is `[Portfolio] <subject or "New message"> — <name>`. The body is plain text plus simple HTML, and includes the locale the visitor used.
5. Return 200 `{ ok: true }`. On a provider failure, return 502, and the UI shows the fallback email.

The sender address is Resend's `onboarding@resend.dev` until Thach has a domain. This works because the recipient is the Resend account owner. Once a domain exists, switch to a verified sender.

**Environment variables:** `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `NEXT_PUBLIC_SITE_URL`. All are documented in `.env.example`, and none are committed.

### 9.6 Hosting
- Vercel, using the default `*.vercel.app` domain for now.
- `NEXT_PUBLIC_SITE_URL` drives canonical URLs, Open Graph and the Ask AI prompts, so a later custom domain is a single variable change.
- Vercel Web Analytics is enabled. *(My call: free and cookie-less, and it tells Thach whether recruiters visit. Remove it if he objects.)*

---

## 10. SEO, performance, accessibility

### 10.1 SEO
- Per-page `metadata`: title pattern `<Page> — Nguyen Ngoc Thach`, plus a description, in both locales.
- `alternates.languages` (hreflang `en`, `vi`, `x-default` → en) and canonical URLs.
- `sitemap.xml` covering every page in both locales, including project pages, and `robots.txt` allowing all.
- Open Graph and Twitter images generated with `next/og` in the Ice/Sky style:
  - Site default: name, title and avatar.
  - Project pages reuse the site default image (no per-project image in v1).
  - These previews must look right on LinkedIn, Zalo and Facebook.
- JSON-LD `Person` on `/` with name, jobTitle, url, sameAs (GitHub, LinkedIn), alumniOf (FPT University) and knowsAbout.
- `<html lang>` matches the locale.

### 10.2 Performance budgets (mobile, Lighthouse on the production build)
- Performance, Accessibility, Best Practices and SEO all **≥ 90**.
- LCP < 2.5s, CLS < 0.1, INP < 200ms.
- Fonts through `next/font` with `display: swap`. Images through `next/image`, using AVIF/WebP.
- First-load JS per route: keep it lean. Load Motion only where it is used, and do not ship heavy libraries for small effects.

### 10.3 Accessibility
- WCAG 2.1 AA colour contrast.
- Every interactive element is keyboard reachable, with a visible focus ring (2px `--accent`, offset 2px).
- Tab navigation uses links with `aria-current`, not ARIA tabs, because these are real routes.
- The lightbox and the mobile "Show contacts" toggle manage focus, and the toggle exposes `aria-expanded`.
- Form fields have labels. Errors are announced with `aria-live="polite"` and linked with `aria-describedby`.
- Every image has alt text. Decorative logos sit next to visible names, so they use `alt=""`.
- Reduced motion is handled as described in §8.3.

---

## 11. Bilingual content

- **English** is the default and canonical locale.
- **Vietnamese:** every string in the content modules and message files has a `vi` value. The builder or Claude drafts the Vietnamese translation, and **Thach reviews it before launch**.
- **Not translated:** proper nouns (names, companies, project titles, technologies), and résumé bullets stay technical in both languages. *(Translating the CV bullets into Vietnamese is allowed, but keep technical terms such as Redis, idempotency key and RabbitMQ in English.)*
- **Dates** use locale formatting: "May 2026" in English, "Tháng 5/2026" in Vietnamese.
- **Locale comes from the URL only.** Set next-intl `localeDetection: false`: no redirect based on browser language and no redirect based on a cookie. `/` is always English. `LocaleSwitch` is a plain link to the matching path in the other locale. This keeps every page fully static (SSG/CDN-cacheable) and keeps English as the default, as Thach decided. *(My call. A returning Vietnamese visitor lands on English and clicks VI once.)*

---

## 12. Acceptance criteria

**Content and truthfulness**
- [ ] Every fact on the site traces to the CV, to §5, or to Thach's confirmation. No DRAFT copy ships unconfirmed.
- [ ] The About text matches §5.2 exactly. The "What I enjoy" cards match §5.3. The skill groups match §5.4, with no Go or Gin.
- [ ] "AI agent" or "multi-agent" appears only as the "Multi-Agent Workflows" badge.
- [ ] Buddy Verse shows the "If I rebuilt it" note.
- [ ] EV Battery Swap links only to Thach's mobile repo.

**Structure and behaviour**
- [ ] All routes in §6 work in both locales. Language switching preserves the current page.
- [ ] Navigating between tabs keeps the sidebar mounted (no flash or re-animation) and only animates the content.
- [ ] The Portfolio filter works, is reflected in the URL, and animates re-flow.
- [ ] Every project has a detail page, reachable by a direct link.
- [ ] Adding a fifth project only requires a new entry in `content/projects.ts`.
- [ ] The CV downloads from the sidebar, the Resume tab and the Contact page.
- [ ] The contact form delivers an email to Thach with a working reply-to. Validation, honeypot and error fallback all behave as in §9.5.
- [ ] Email copy-to-clipboard shows a toast.
- [ ] The Ask AI buttons open the three assistants with the encoded prompt in the visitor's locale.

**Design and motion**
- [ ] Colours, type and radii match §7, compared side by side with mockup B3.
- [ ] Every interaction in §8.3 is present. With reduced motion, only short opacity fades remain.
- [ ] Hover glow and magnetic effects are off on touch devices.
- [ ] Layout is correct at 360, 390, 768, 1024, 1280 and 1440px wide. The mobile bottom bar never covers content or toasts.

**Quality**
- [ ] Lighthouse mobile shows ≥ 90 in all four categories on `/`, `/portfolio` and one project page, in both locales.
- [ ] Keyboard-only walkthrough of all pages and the form passes. An axe scan shows no serious or critical issues.
- [ ] Open Graph previews render correctly for `/` and one project URL.
- [ ] No secrets in the repo. `.env.example` is present.
- [ ] Vietnamese text renders with correct diacritics in both fonts.

---

## 13. Phase 2 (out of scope for v1, designed for)
- **"Ask Thach" RAG chatbot.** It replaces or joins the Ask AI row. Knowledge comes from `content/` (and the CV). Possible stack: Next.js route + Supabase pgvector + an embedding model. It needs strict grounding (answer only from the knowledge base, otherwise say it doesn't know) and rate limiting.
- **Real project screenshots** to replace the generated covers.
- **Newer projects**, including any n8n automation work. That work then moves from "What I enjoy" into Portfolio.
- **Form rate limiting** (for example Upstash) if spam gets through the honeypot.
- **Custom domain:** set `NEXT_PUBLIC_SITE_URL` and verify the Resend sender.

---

## 14. Left to the builder
- Exact component boundaries and file layout (§9.4 is a suggestion).
- Package manager, lint and format setup, and testing approach. At minimum, add a unit test for the zod schema and the duration formatter, and an end-to-end smoke test of navigation and the form.
- `--success` and `--danger` colours.
- Exact Lucide icons for each service card and section heading.
- How exit animations are handled in the App Router, as long as §8.3 enter behaviour holds.
- The fallback strategy for View Transitions.

## 15. Calls made by Claude (for Thach to check)
1. Live local-time clock kept in the sidebar.
2. Brand logos are monochrome, turning to the accent colour on hover.
3. No form rate limiting in v1 (cut). The honeypot is invisible, with no CAPTCHA.
4. Vercel Web Analytics enabled.
5. No pagination (4 projects). Filters are All / Web / Mobile / AI.
6. No location line on Resume entries (the CV has none).
7. The DRAFT card lines and problem statements in §5.7, written from the CV and repo, need Thach's confirmation.
8. The Ask AI row uses ChatGPT, Claude and Grok, as in the reference.
9. The locale is taken from the URL only: no redirect by browser language or by cookie (§11).
10. Launch gating: previews may show drafts, production waits for all confirmed copy, both locales launch together (§5.9).
