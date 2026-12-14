# Site audit: themuhammadusman.com (December 2026)

Content and design audit of our own site, for [Audit 2/4 and 3/4](../AUDIT_TASKS.md). The worked
example is Safarekhudi's
[site audit](https://github.com/usman2x/safrekhudi/blob/main/docs/research/site-audit-2026-12.md).
Competitors are chosen in [competitor-selection-2026-12.md](competitor-selection-2026-12.md).

| Phase | Status |
|---|---|
| 1. Competitor review | Done 8 December: [competitor-review-2026-12.md](competitor-review-2026-12.md) (Mahmoud Zalt, AZdev, tfpdev, Kompella) |
| 2. Content audit | Done 8 December: findings C1-C28 below (3 High, 11 Medium, 14 Low) |
| 3. Design audit | Done 8 December: performance findings P1-P3 and A1, design findings D1-D23 (2 High, 7 Medium, 14 Low) |
| 4. Roadmap | Built 8 December: [roadmap-2026-12.md](roadmap-2026-12.md), with ClickUp tasks |

Each finding gets a severity (High, Medium, Low), an effort (S, M, L) and who must act (code, CMS
content, owner decision).

## Performance baseline (8 December 2026)

**Method:** Lighthouse 12.8.2 against the live site, phone emulation with simulated throttling
(Lighthouse's default mobile profile), three runs per page; the table shows medians. Pages: Home,
About, a case study (`/projects/paisy-stablecoin-wallet/`), an article
(`/blog/post-quantum-cryptography-deadlines-five-messages/`) and Contact. Production at the time:
UI `26afc02`, CMS `f2036c7`.

| Page | Performance | Accessibility | Best practices | SEO | FCP | LCP | Speed index | TBT | CLS |
|---|---|---|---|---|---|---|---|---|---|
| Home | 74 | 100 | 100 | 100 | 2.5 s | 5.0 s | 4.5 s | 130 ms | 0 |
| About | 77 | 99 | 100 | 100 | 2.0 s | 4.4 s | 4.1 s | 170 ms | 0 |
| Case study | 79 | 99 | 100 | 100 | 2.0 s | 4.6 s | 3.9 s | 141 ms | 0 |
| Article | 73 | 99 | 100 | 100 | 2.0 s | 4.6 s | 4.3 s | 296 ms | 0 |
| Contact | 78 | 99 | 100 | 100 | 2.0 s | 4.6 s | 4.3 s | 176 ms | 0 |

Run-to-run spread was small except About (68, 77, 92), so compare medians, not single runs.

### Findings

| # | Finding | Pages | Severity | Effort | Who |
|---|---|---|---|---|---|
| P1 | **Slow largest paint on phones.** LCP is 4.4-5.0 s against Google's 2.5 s "good" threshold. The largest element is text (the home page's `identity-supporting` paragraph, the article's first paragraph), so the delay is in delivering and rendering text, not images: check font loading (three `next/font` families, Newsreader with an optical-size axis and italics), render-blocking CSS and the JavaScript that runs before first render. | All | High | M | Code |
| P2 | **About 76 KiB of unused JavaScript** on every page (Lighthouse "Reduce unused JavaScript"). Likely shared bundles loaded site-wide; check what the static pages actually need. | All | Medium | M | Code |
| P3 | **Article blocks the main thread longest** (TBT 296 ms, about twice the other pages). Check the article page's components (share actions, newsletter signup and popup, rich text rendering). | Article | Medium | S-M | Code |
| A1 | **Header logo has redundant alt text.** `<img class="site-logo-image" alt="Muhammad Usman">` sits next to the visible name, so screen readers read the name twice. Use `alt=""` for the decorative image. This is the only accessibility audit that failed. | All | Low | S | Code |

What's already good: no layout shift on any page (CLS 0), and full scores for best practices and
SEO on every page measured.

Not covered by these automated checks (to do in the design audit): a real screen reader, real
phones, keyboard-only use of the contact wizard, and the CMS admin's usability.

## Content audit (8 December 2026)

Gaps against competitors (pricing, process, client voices, service pages and so on) are in [competitor-review-2026-12.md](competitor-review-2026-12.md#what-this-means-for-the-content-and-design-audits) and are merged with these findings in the roadmap (Audit 4/4), not repeated here.

### Method

- **Date:** 8 December 2026, against the live site https://www.themuhammadusman.com and the public CMS API at https://cms.themuhammadusman.com/api (local CMS `develop` at `c225eaa`).
- **Pages checked:** Home, About, Projects and all 10 case studies, Articles and both native articles (the 5 external articles from the list only), Testimonials, the Contact wizard (every step and option, from `quote-page` plus `src/pages/contact.js`), thank-you, 404 (`/does-not-exist-xyz/` and `/404/`), Handbook, Newsletter, Privacy, legacy `/quote/` and `/experience/`.
- **CMS data:** globals `site-settings`, `home-page`, `about-page`, `testimonials-page`, `quote-page`, `archive-settings`, `project-template`, `system-pages`, `handbook-page`, `newsletter-settings` and `privacy-page`, plus posts, services, testimonials and work experience. There is no `newsletter` global: that slug returns 404, and the newsletter copy lives in `newsletter-settings`.
- **Emails:** the code for the handbook delivery email and its lead alert, the newsletter confirmation and the issue email, and the contact form route.
- **Source of truth:** the content repo `portfolio/` (`profile/*.md`, `projects/*/index.md` and `notes.md`, `testimonials/*.md`) and `portfolio-cms/scripts/seed-data.mjs`.
- **SEO:** for every page I checked the title, meta description, h1 count, canonical, `og:image`, robots and JSON-LD. I also checked `sitemap.xml`, `robots.txt` and `llms.txt` against `SEO_URLS.md`.
- **Links:** every outbound link on the main pages and case studies (32 unique), fetched with GET and redirects followed.
- **Upwork:** I read the freelancer profile through the Upwork tool, read-only.
- **Not checked:**
  - I couldn't watch the intro video. Its content is judged from the YouTube metadata and `profile/video-pitch.md`.
  - I couldn't read the handbook PDF, so "172 pages" is unverified. The handbook settings global (email subject and intro) is admin-only, so I used its code defaults.
  - Medium answers HTTP 403 to scripts. I confirmed the Medium URLs through the author's RSS feed instead.
  - LinkedIn returns 200 behind a login wall, so a 200 there only means the URL resolves.
  - I didn't submit any form, so I couldn't observe the live emails.
  - The 2026-dated regulatory facts in the post-quantum article are later than what I can verify independently.

### Findings

| ID | Finding | Page(s) | Severity | Effort | Who acts |
|---|---|---|---|---|---|
| C1 | **Contact form sends no email.** Submissions are only stored. The owner gets no alert and the sender gets no acknowledgement, yet the page promises replies within 1–2 business days. The handbook form does alert the owner. | Contact | High | S | code |
| C2 | **"How an Islamic Credit Card Actually Works" opens the wrong article.** It links to the same Medium URL as "Building Islamic Finance from the Ground Up", and its `seoTitle` copies that post's title too. | Articles | High | S | CMS content |
| C3 | **The quoting-speed claim contradicts itself.** The home stat says "Minutes … down from days". The case study says both "days down to minutes" and "minutes instead of hours". The content repo notes, `experience.md` and Upwork all say "days to hours". | Home, About, CPQ case study, Upwork | High | S | owner decision, then CMS content |
| C4 | **Unknown URLs return an empty page.** A wrong URL gets HTTP 404 with a 0-byte body, because Caddy has no `handle_errors`. The CMS "This page doesn't exist" copy only appears at `/404/`, and that page has no `<title>`. | All 404s | Medium | S | code |
| C5 | **Broken links on case studies.** The Banking-as-a-Service case study's only link (`developer.cloudcardapp.com`) returns 503. The ASR demo on Google Drive and GitHub `usman2x/nemoasrwebsocket` both return 404. The Wilo pump-selection link returns 404. | BaaS, Real-time ASR, CPQ | Medium | S | CMS content |
| C6 | **The intro video doesn't match the site.** It is an old pitch ("Pitch 3", channel "Bayrang"). Its script says "8 years of experience", "software engineer" and "Mohammed Usman", against the site's "10+ years" and "AI product architect". The "transcript" on the page is a one-line summary, not a transcript. Upwork uses the same video. | About, Upwork | Medium | M | owner decision, CMS content |
| C7 | **Service names don't carry into the contact wizard.** There are 4 services but only 2 intents: co-founder and product build both send `intent=Project or services`, and consulting and post-quantum both send `Consultancy`. The work types have no post-quantum option and use different names ("Fixed-scope product build", "Architecture or AI review"). They also offer an "Ongoing engineering partnership" that isn't a service. The contact page's description and meta description leave out post-quantum. | Home services, Contact, PQC article CTA | Medium | M | CMS content, code |
| C8 | **Testimonials don't back the positioning.** All 7 are 2019–2024 LinkedIn recommendations of a developer or engineer, and none is from a founder or client about product, architecture or co-founding. The only home-page quote stresses limits. The page description claims "consulting engagements". | Home, About, Testimonials | Medium | S | owner decision, CMS content |
| C9 | **Availability is unclear.** About lists two current roles (Paisy from Oct 2026 and Tabrem from May 2026), while the home page offers co-founding and builds, and Upwork says full-time, more than 30 hours a week. Nothing says how much capacity he has or how soon he can start. | Home, About, Contact | Medium | S | owner decision |
| C10 | **No social preview image on most pages.** `og:image` is missing and `twitter:card` is `summary` on Home, About, Projects, Articles, Contact, Testimonials, Privacy, the post-quantum article (even though a handbook cover exists) and the Banking-as-a-Service and Error Reprocessing case studies. | 10 pages | Medium | S | code (default image), CMS content |
| C11 | **Case study copy overclaims and is uneven.** It uses unprovable superlatives and present tense for finished work. Only Paisy states the role and team on the detail page. The "Tech stack" label sits over topic tags, not the stack. | 9 case studies | Medium | M | CMS content, code (label) |
| C12 | **Gallery alt text and captions are generic.** Every image reads "… — screenshot N" in the CMS, while the content repo has a descriptive alt and caption for each image. Screenshots without captions are weaker proof. | 8 case studies with galleries | Medium | M | CMS content |
| C13 | **Paisy, the strongest recent proof, is buried.** It is listed last on `/projects/` (its `publishedAt` is 2026-09-17, which also predates the Oct 2026 start) and is not featured on the home page. | Home, Projects | Medium | S | CMS content |
| C14 | **A post-quantum date is likely wrong, and none is sourced.** The article says "2030: NIST deprecates … RSA-3072, P-256 and Ed25519". In the NIST IR 8547 draft, only 112-bit-security algorithms are deprecated after 2030 and all are disallowed after 2035. None of the dated claims link to a source. | PQC article (and possibly the handbook) | Medium | S | owner to confirm, CMS content |
| C15 | **"10+ years" is borderline.** The work history starts in Jan 2017, which is 9 years 11 months today. The Jan 2025 LinkedIn article says "after eight years of continuous work". It is the lead claim in the hero, the stats, About, every meta description and Upwork. | Site-wide | Low | S | owner to confirm |
| C16 | **The handbook is pitched at a different reader than the service.** The lead says "deliver quantum-ready products as a service", and the audience includes teams delivering migrations "for clients", which describes service providers. The post-quantum service sells to teams that must migrate. | Handbook, Home services | Low | S | owner decision |
| C17 | **Writing descriptions don't match the archive.** The Articles description and meta promise software, data and AI notes, but the archive includes financial independence, a career break and Islamic finance. The newsletter promises "software engineering, architecture and security". | Articles, Newsletter | Low | S | CMS content |
| C18 | **The co-founder article has no call to action.** It speaks directly to the target reader but never links to the technical co-founder offer or the contact form. The post-quantum article does. | Co-founder article | Low | S | CMS content |
| C19 | **"Trusted by teams at Walmart … Tacton" needs care.** These were clients or partners of his employers (Confiz, Trangolabs); the repo marks UDP as an "Internal Walmart platform". The CPQ case study also links Wilo's portal without naming Wilo. | Home proof strip, CPQ | Low | S | owner to confirm |
| C20 | **The Upwork profile differs from the site.** Upwork has no Paisy role, no post-quantum service, offers "fractional CTO" (the site doesn't), uses different titles for Neo Solutions and Techling, and says "hours instead of days" for CPQ. | Upwork | Low | S | owner (Upwork edits) |
| C21 | **Some titles and descriptions are too long or inconsistent.** The post-quantum article title is 83 characters. The Home description is 172 and Paisy's is 179. Case study suffixes mix "Case Study" and "Project Case Study", against the `SEO_URLS.md` pattern. | Article, Home, case studies | Low | S | CMS content |
| C22 | **Business copy is hard-coded in the contact wizard.** The intent descriptions and step titles live in `contact.js`, against the CMS-owns-copy rule. Several CMS fields are stored but never rendered (`process`, `nextStepsTitle`, `formTitle`, `formEyebrow`, `scopeLegend`, `contextLegend`, `contactLegend`, `requiredFieldsLabel`, and the home page's `trustChips`), and `CONTENT_CONFIGURATION.md` doesn't list them. | Contact, Home | Low | S | code |
| C23 | **The privacy page is incomplete.** It doesn't mention the WhatsApp number the contact form can store, or Google Analytics cookies and consent. No "last updated" date is shown. Nothing in the code deletes records after two years. | Privacy | Low | S | CMS content, owner |
| C24 | **Unclear metrics.** "80% user retention" doesn't say which retention or over what period. "99% system protection rate" and "25K+ customers" against "25K+ active loan accounts" are also loose. | Home, StreetApp, Data Landscape Scanner, Seulah | Low | S | owner to confirm |
| C25 | **Small structural leftovers.** `/quote/` is a 200 `noindex` page with a relative canonical instead of a 301. `/thank-you/` has no inbound links, because the wizard shows an inline success message. The sitemap has no `<lastmod>`. | `/quote/`, `/thank-you/`, sitemap | Low | S | code |
| C26 | **Structured data has minor gaps.** `ProfessionalService` has no `address` or `priceRange`, so Google's LocalBusiness checks will warn. `BlogPosting` has no `dateModified` or `publisher`. The `llms.txt` summary repeats the title ("…Co-founder. AI product architect helping…"). | Home, articles, `llms.txt` | Low | S | code |
| C27 | **Typos in the stack lists.** "PostgresSQL", "QuickBook", "Java8" and "SpringBoot". | Several case studies | Low | S | CMS content |
| C28 | **Personal phone number in the public API.** The `site-settings` global exposes a personal phone number, though the site never shows it. | CMS API | Low | S | owner decision |

Counts: 3 High, 11 Medium, 14 Low.

### Detail: High and Medium findings

**C1. Contact form sends no email.** `portfolio-cms/src/app/(payload)/api/quote-requests/submit/route.ts` creates the `quote-requests` record and returns 201. It calls no `sendEmail`, and `collections/QuoteRequests.ts` has no hooks. The handbook route, by contrast, emails `LEADS_NOTIFY_EMAIL` and sends `[Snapshot]` alerts. The contact page says "Replies usually arrive within 1–2 business days." (https://www.themuhammadusman.com/contact/). A co-founder or build enquiry stays unseen until someone opens the admin. Fix: send a lead alert to `leadsInbox()`, using the existing `renderEmail` rows block. Optionally also send a short acknowledgement when a reply was requested.

**C2. Wrong external link.** On https://www.themuhammadusman.com/blog/, "How an Islamic Credit Card Actually Works" links to `medium.com/@hafizusman/building-islamic-finance-from-the-ground-up-e655d62a58b6`, the same URL as the next card. The author's Medium RSS feed lists the correct URL as `…/how-an-islamic-credit-card-actually-works-913cfe5483b8`. The post's `seoTitle` is "Building Islamic Finance from the Ground Up", and its `canonicalUrl` also points to the wrong article. Fix `externalUrl`, `canonicalUrl` and `seoTitle` in the CMS.

**C3. Minutes or hours.**
- Live home stat: "Minutes" "to quote complex industrial systems, down from days".
- About (Trangolabs): "from days to minutes inside the client's CRM".
- Case study (https://www.themuhammadusman.com/projects/enterprise-cpq-engine/): "from days down to minutes", and in the same page "in minutes instead of hours".
- Truth: `projects/enterprise-cpq-engine/notes.md` and `profile/experience.md` say "from days to hours", and Upwork says "in hours instead of days".
- `one-page.md` and `seed-data.mjs` say minutes.

The owner should pick one figure, then update the home stat, the About highlight, the case study and Upwork to match.

**C4. Empty 404.** `curl https://www.themuhammadusman.com/does-not-exist-xyz/` returns `HTTP/2 404` with a 0-byte body, and so do unknown `/projects/<slug>/` URLs. The Caddy block in `docs/OCI_DEPLOYMENT.md` is `root` plus `file_server` with no `handle_errors`. The exported page at `/404/` renders "This page doesn't exist", but its `<title>` is empty. Fix: add `handle_errors { rewrite * /404.html; file_server }` (or `/404/index.html`) and give the page a title.

**C5. Broken links.**
- `https://developer.cloudcardapp.com` returns 503. It is the only link on the Banking-as-a-Service case study.
- On the ASR case study, the Drive demo `…/19rYpThcoqBSdHyA163anMHDv8luDS2V/view` returns 404.
- `https://github.com/usman2x/nemoasrwebsocket` returns 404 (the GitHub API also gives 404, so the repo is private or deleted).
- On the CPQ case study, `https://wilo.com/us/enus/Solutions/Engineering-Tools/Pump-Selection-Software` redirects to a 404.

All other checked links load (Paisy, StreetApp, Seulah, Coastline, Tacton, the employer sites, the CV on Drive, the calendar and GitHub).

**C6. Intro video.** On About, the embed `youtu.be/tT3TjJnuhxQ` is titled "Pitch 3" on the channel "Bayrang" (from YouTube oEmbed). The repo's script (`profile/video-pitch.md`) says "I bring 8 years of experience" and "my name is Mohammed Usman". The page transcript reads "I introduce my background as a full-stack engineer…", which is a summary, not a transcript. Re-record the video around the current offer (owner), or remove it, and paste the real transcript.

**C7. Services and contact intents.**
- The home service CTAs link to `/contact/?intent=Project%20or%20services` for both "Technical co-founder" and "Product build", and to `?intent=Consultancy` for both "Architecture and AI consulting" and "Post-quantum readiness".
- The `quote-page` `workTypes` are "Technical co-founder / founding partner", "Fixed-scope product build", "Ongoing engineering partnership", "Architecture or AI review" and "Short consultation". None of them is post-quantum, and the names differ from the service titles.
- The contact `seoDescription` lists co-founder, build and consulting, but not post-quantum.
- The post-quantum article's CTA ("I offer a free readiness snapshot") lands on a wizard with no snapshot option.

Fix: name the work types after the four services and preselect from the CTA. That needs a `workType` query parameter (code) or one intent per service (CMS plus the allow-list in `route.ts`).

**C8. Testimonials.**
- The home page quote (Clinton Jones) is: "deliver software outcomes in areas where he feels comfortable. Where he lacks knowledge…". The CMS trims his opening, so the card leads with the caveat. The source is `testimonials/clinton-jones.md`.
- The Karl Magdans card opens with "Muhammad approached me and asked if I could compose a recommendation".
- All 7 are dated 2019-06 to 2024-10, before the AI-product, co-founder and Paisy work the site leads with.
- `testimonials-page` says "across enterprise platforms, product teams, and consulting engagements", but none of the quotes mentions consulting.

Fix: feature Pascal Inard or Juan Franco Rosa on the home page, start Karl Magdans' card at his second paragraph, and ask Paisy, Techling/StreetApp, CAPA or Seulah stakeholders for recent recommendations (owner).

**C9. Availability.** About shows "Oct 2026 – Present" for Paisy and "May 2026 – Present" for Tabrem. The home page says "as your technical co-founder, delivery partner or advisor". Upwork says capacity "fullTime", "More than 30 hrs/week". A founder can't tell whether he is free to take on co-founding or a build. A single line near "Book a call" would answer it (for example, "Taking one new build or co-founder engagement from <month>"). The wording is the owner's decision.

**C10. Open Graph images.** From each page's `<meta>` tags: `og:image` is absent on `/`, `/about/`, `/projects/`, `/blog/`, `/contact/`, `/testimonials/`, `/privacy/`, `/blog/post-quantum-cryptography-deadlines-five-messages/`, `/projects/banking-as-a-service-platform/` and `/projects/error-reprocessing-tool/`. The home page is the URL people share most, and it previews with no image. Fix: add a site-wide default OG image (portrait or brand card) in `seo.js`, and set `ogImage` on the post-quantum post (the handbook cover's `og` size exists at `handbook-cover-1200x630.png`).

**C11. Case study tone.**
- Examples from the live pages:
  - Error Reprocessing Tool: "with absolute data transparency".
  - Real-Time ASR: "with zero perceptible transcription delay".
  - UDP: "completely eliminating P1 severity bugs" and "guaranteeing zero operational escalations".
  - CAPA: "an endless aisle of warehouse inventories" and "Sell and ship inventory globally", although the platform is for US dealerships.
  - Data Landscape Scanner: "a 99% system protection rate".
- Work finished in 2023–24 is written in the present tense ("Leads the core integration layer…").
- Paisy has a "Role and responsibilities" section. The other nine show no role, team size or dates on the detail page; the role appears only on the cards.
- The header label "Tech stack" sits above topic tags ("Fintech Java Cloud"), while the real stack is listed further down.
- Truth: the repo notes are plainer ("Helped build and evolve Walmart's Unified Data Platform").

Fix: rewrite the case studies to Paisy's standard of problem, role, approach and verifiable results; rename the tag label (code).

**C12. Gallery captions.** In the CMS, `projectGallery[].alt` is "CAPA Multi-Vendor Warehouse Platform screenshot 1" and the caption is "… — screenshot 1". The same pattern appears in every gallery. `projects/capa-multi-vendor-warehouse/index.md` has a specific alt and caption for each image (for example, the LLM order-forecasting screen). Copy them across.

**C13. Paisy placement.** `PROJECTS_PAGE.md` says projects are listed newest first. Paisy's `publishedAt` is 2026-09-17, the oldest of the ten, so it comes last on https://www.themuhammadusman.com/projects/. The home page features CAPA, StreetApp and Seulah. Paisy is the only case study that shows the engineering-manager and product-architect role the site sells. The date also predates the "Oct 2026" start shown on About. Fix: set its `publishedAt` to its real publish date and consider featuring it.

**C14. Post-quantum dates.**
- https://www.themuhammadusman.com/blog/post-quantum-cryptography-deadlines-five-messages/ says: "2030: NIST deprecates the quantum-vulnerable algorithms, including RSA-3072, P-256 and Ed25519 (NIST IR 8547). Moving to P-384 does not get you past it."
- The IR 8547 initial public draft (Nov 2024) deprecates only 112-bit-security parameters (for example RSA-2048) after 2030, and disallows all quantum-vulnerable algorithms after 2035.
- If the final version changed this, link it. Otherwise correct the article and handbook.
- The article's other dated claims (Executive Order 14412, Cloudflare moving to 2027, the 2 December 2026 NSA/CISA/ONCD statement) have no source links. A lead-generation piece for "the people who approve the work" should cite them.
- The claim "This site negotiates the hybrid group X25519MLKEM768 by default" is true: OpenSSL 4.1 reports `Negotiated TLS1.3 group: X25519MLKEM768`.

### Owner to confirm

1. The CPQ result: days to minutes, or days to hours (C3).
2. Whether "10+ years" counts work before Jan 2017 (C15).
3. What "80% user retention" measures at StreetApp (which retention, over what period) (C24). Also whether "25K+ customers" means customers or active loan accounts at Seulah.
4. Current capacity alongside Paisy and Tabrem, and what to say about start dates (C9). Also whether Upwork's "full-time, >30 hrs/week" is still accurate.
5. Paisy's real start date and the case study's publish date (C13).
6. Permission to name Walmart, Tacton and Wilo publicly, and whether the Wilo/Intelliquip portal links relate to his CPQ work (C19).
7. NIST IR 8547 (final) for the 2030 deprecation list. Also the other dates in the post-quantum article and handbook, the handbook's "172 pages", and "facts checked on 4 December 2026" (C14).
8. Whether to re-record the intro video and replace the summary with a real transcript (C6).
9. Whether the handbook is aimed at service providers or at teams that must migrate (C16).
10. Whether the Banking-as-a-Service, ASR demo and `nemoasrwebsocket` links can be restored or should be removed (C5).
11. How the two-year deletion in the privacy page is carried out (C23), and whether the phone number should stay in the public API (C28).
12. Whether to add the Upwork-only offer "fractional CTO" to the site, or drop it from Upwork (C20).
13. Whether the Medium articles not listed on the site belong in the archive ("Building the Ecosystem Around Islamic Finance", "When Sharia-Compliant Fintech…", "The Future of Islamic Finance…", "The AI Era Has Created Three Types of Engineers", "How I Realised Writing…").

### Looks good

- **Exactly one h1 on every page** I checked, apart from the empty 404 (C4).
- **Canonicals:** self-referencing and absolute on every indexable page. `/blog/?tag=` and `/index.html` canonicalise to `/blog/` and `/`.
- **Titles are unique** across indexable pages. Thank-you, newsletter and `/404/` are `noindex`.
- **`robots.txt`** allows everything and points to the sitemap.
- **The sitemap** lists exactly the 20 indexable pages (home, about, projects plus 10 case studies, blog plus 2 native articles, contact, handbook, privacy, testimonials). It excludes external articles, `/thank-you/`, `/quote/` and newsletter status pages, as `SEO_URLS.md` specifies. `/experience/` returns a 301 to `/about/#experience`.
- **JSON-LD is valid** and matches the visible content: the Person's `jobTitle`, email and `sameAs`, the four services in `OfferCatalog`, `ProfilePage` on About, and `BlogPosting` with the author referenced by `@id`.
- **`llms.txt`** is accurate and lists the same pages, services, case studies and articles.
- **The hero answers what and for whom** in the first screen ("From business problem to working AI product." plus a supporting line naming founders, enterprises, fintech, retail and big data). "Book a call" with an explanatory note sits right below it, and the proof stats and client names follow straight after.
- **Work history on About** matches `profile/experience.md` for every employer, role and date. All employer website links load.
- **Seulah, StreetApp, CAPA, UDP and Data Landscape Scanner** numbers (25K+, 80%, 40+, 10–20%, 25+ scanners, 10% to 80% coverage) match the content repo. C24 covers how the 80% is defined.
- **The four services read clearly.** Each names who it is for, gives three concrete inclusions, and has its own CTA label. They match the `ProfessionalService` catalog and `llms.txt`.
- **The newsletter flow is honest.** Double opt-in, a one-click unsubscribe in every issue, and the "a few times a month at most" promise is the same in the signup, the confirmation email and the privacy page.
- **The handbook email** is plain and useful: personal download link, expiry stated, snapshot follow-up promised only when asked for. The privacy page matches what the handbook form collects.
- **The co-founder article** is specific, first-hand and in a consistent voice. Its advice (hybrid terms, scope first) matches the "Technical co-founder" service ("Equity or hybrid terms").
- **The post-quantum article's claim about this site's own TLS** is true (X25519MLKEM768 negotiated).
- **The CV link** opens `usman-2026.pdf` on Google Drive.

## Design audit (8 December 2026)

The performance baseline above is part of this phase. Screenshot filenames below refer to screenshots taken during the audit; they are not kept in the repo.

### Method

- **Date:** 8 December 2026, against the live site (build `ssXRPEQfDrFspCIJFaAw7`) and the local CMS (`portfolio-cms` at `c225eaa`, local database).
- **Pages:** Home, About, Projects, two case studies (Paisy, with a gallery; Banking-as-a-Service, without images), Articles, the post-quantum article, Testimonials, Contact (every step and option), Handbook, Newsletter, Privacy, a wrong URL and `/404/`.
- **Screenshots:** headless Chrome 158 driven by puppeteer-core, full page at 390 and 1440 wide, in sunset and dark (set via `localStorage['site-theme']` and `prefers-color-scheme`), plus viewport shots of the wizard steps and errors, the newsletter popup, the mobile menu and focus states. 98 files in `scratchpad/design-shots/`; names are `<page>-<phone|desk>-<theme>.png`. Analytics requests were blocked and every POST was aborted, so nothing was submitted or counted.
- **Automated checks:** axe-core 4.14.1 (WCAG 2.0/2.1/2.2 A and AA plus best practice) on every page: desktop in both themes and phone in sunset. A script measured text and boundary contrast in both themes, tap-target sizes at 390, heading outlines, landmarks, image sizes and alt text, monospace use, and the number of primary buttons and CTA links per page.
- **Manual checks:** Tab order and focus rings through the header, the contact wizard and the handbook form; Escape and Tab in the mobile menu; empty and invalid input on every wizard step; reduced-motion handling read in `global.css` and the components.
- **Checklists:** `STYLEGUIDE.md` (P1–P8) and the open items in `DESIGN_CONSISTENCY.md`; the design and animation skills in `portfolio-ui/.claude/skills/` (emil-design-eng, review-animations, mobile-native); Vercel web-design-guidelines, Anthropic accessibility-review and Addy Osmani accessibility (from the Safarekhudi repo).
- **CMS:** ran the local admin (`next dev -p 3001`) and signed in with the seed account and its authenticator code. Opened the dashboard, the Articles and Projects lists, the create screens for a project, an article, a testimonial and a media item, the cover-image upload drawer, and an existing case study. I clicked Publish once on an empty project form to see validation; client-side validation stopped it. Document counts before and after: 18 posts, 7 testimonials, 34 media. Nothing was saved. The server was stopped afterwards and both repos are clean.
- **Not repeated:** the Lighthouse baseline (P1–P3, A1) in `site-audit-2026-12.md`. Where a content-audit finding (C-number) already covers something I saw, I point to it instead of adding a D number (see "Overlaps").
- **Not checked:** a real screen reader, real phones, the admin in dark mode or at phone size beyond one screenshot, the success screens (they need a submission), and email rendering. See "Needs a screen reader and real phones".

### Findings

| ID | Finding | Page(s) | Severity | Effort | Who acts | Screenshot |
|---|---|---|---|---|---|---|
| D1 | Project images are blurry. The gallery and cards always load the 480px `thumbnail` size, even for the 714px featured gallery tile and for 337px cards (674 device pixels on a 2x screen). The featured Paisy image is cropped and upscaled until it is unreadable. | Case studies, Home, Projects | High | S–M | code | `cs_paisy-desk-sunset.png`, `cs_paisy-phone-sunset.png` |
| D2 | **CMS:** "New project" opens a form with Kind = Article, so it shows Publication Type and hides Project role, Project outcome and Project gallery. Saving it creates an article. Happens from the button and from the URL, and after a reload. | Admin: Projects | High | S | code | `cms-project-create-via-button.png` |
| D3 | In dark mode, contact-wizard errors are 2.49:1 (hard-coded `#b42318` on the dark card). They need 4.5:1. | Contact | Medium | S | code | `contact-wizard-4-contact-error-phone-dark.png` |
| D4 | On phones, wizard errors are half hidden behind the sticky Back/Continue bar. Errors aren't linked to their fields (no `aria-invalid`, `aria-describedby`, `required` or `aria-required`), focus doesn't move to the problem field, and the three Details selects share one message. | Contact | Medium | S–M | code | `contact-wizard-2-details-error-phone-sunset.png` |
| D5 | In sunset, form field borders are 1.79:1 against the card, and WCAG 1.4.11 needs 3:1. The focus state removes the outline and shows only an orange border (2.87:1) and a 22% halo, where the style guide asks for a 3px `--brand-text` ring. | Contact, Handbook | Medium | S | code | `focus-handbook-email-desk-sunset.png` |
| D6 | On phones, the article's newsletter popup covers about 27% of the screen (358×230) partway through. With the handbook ask and the inline signup, a 3-minute article asks for an email three times. | Article | Medium | S | owner decision, code | `article-popup-phone-sunset.png` |
| D7 | The handbook, the main lead magnet, is linked only from one article. It isn't in the header, footer, About or the "Post-quantum readiness" service card, which goes to Contact. Nothing links to `/newsletter/` at all. | Site-wide | Medium | S | owner decision, code | `home-desk-sunset.png`, `handbook-desk-sunset.png` |
| D8 | **CMS:** articles and projects have two publishing controls: Payload's "Save Draft" / "Publish changes" and a custom Status select that defaults to Draft. "Publish changes" with Status = Draft saves without going live. Testimonials have only "Save" and the Status field at the bottom of the form. | Admin: posts, testimonials | Medium | M | owner decision, code | `cms-project-create.png`, `cms-testimonial-create.png` |
| D9 | **CMS:** the case-study form is hard to fill in well. The fields cards use (cover, role, outcome, gallery) come after the whole rich-text body. Cover and gallery are dropdowns of filenames, not thumbnails, so they can't be ordered by sight. Every gallery image is a separate upload drawer. The media form has no help on Alt, Usage type or Is public, and no image sizes. A project can be published without a cover, role or outcome. | Admin: Projects, Media | Medium | M | code | `cms-project-edit-existing.png`, `cms-project-cover-add-drawer.png`, `cms-media-create.png` |
| D10 | The Articles page nests a second `<main>` inside the layout's `<main>` (axe: landmark-no-duplicate-main, landmark-main-is-top-level, landmark-unique). | Articles | Low | S | code | `blog-desk-sunset.png` |
| D11 | Small tap targets on phone. "Read full recommendation" is 23px tall, below WCAG 2.2's 24px minimum. Many text links are 25–27px tall against the style guide's 44px: CTA links, topic pills, menu items, the About company links and project-card titles. | Testimonials, Articles, About, menu | Low | S | code | `testimonials-phone-sunset.png`, `menu-open-phone-sunset.png` |
| D12 | On Contact at phone size, the "Book a short call" and "Send an email" links come before the form in Tab order but after it on screen. The mobile menu stays open when focus Tabs out of it. | Contact, header | Low | S | code | `contact-phone-sunset.png` |
| D13 | Monospace labels (DESIGN_CONSISTENCY item 9, open). Each page has 1–3 mono labels: Contact "Your path", "Prefer a conversation?" and the step line; detail pages "Tech stack", "Share this article", "Written by" and the direction labels; the "Free handbook", "Testimonials" and "About" eyebrows; topic pills. The gallery hint "6 images · Select an image to view it full size." is a sentence in mono, which breaks even the current guide. | Contact, details, Handbook | Low | S | owner decision | `cs_paisy-desk-sunset.png`, `contact-desk-sunset.png` |
| D14 | Title Case breaks P8: 5 of 6 article titles (for example "I Talked to a Dozen First-Time Founders. Most Wanted to…"), the "Copy Link" button, and the case-study bullet labels ("Non-Custodial MPC Wallets:"). | Articles, Home, case studies | Low | S | CMS content, code | `blog-desk-sunset.png`, `article-desk-sunset.png` |
| D15 | The home services band has four orange-underlined CTAs in one section, and the testimonial section has two. The guide (P4, service card) says one CTA per section and makes the whole service card the link. | Home | Low | S | code (owner, if kept) | `home-desk-sunset.png` |
| D16 | Newsletter emphasis is off. On Home the signup is a half-width boxed card floating between Articles and the closing band (P3). On `/newsletter/`, the page's only job, Subscribe is an outlined button, so the page has no primary. | Home, Newsletter | Low | S | code | `home-desk-sunset.png`, `newsletter-desk-sunset.png` |
| D17 | White caption bars ("… — screenshot 2") cover the bottom of every gallery tile, about a fifth of each tile on a phone. The wording is C12; this is about placement. | Case studies | Low | S | code | `cs_paisy-phone-sunset.png` |
| D18 | The home page's only quote is cut mid-sentence by `truncateAtWord` ("…needed to grow his…"). Pairs with C8. | Home, About | Low | S | code or CMS content | `home-desk-sunset.png` |
| D19 | Motion leftovers. The article reading-progress bar still moves under reduced motion (the guide says static). The wizard progress bar animates `width` rather than a transform. The mobile menu panel has a box shadow, against the no-shadows rule. | Article, Contact, header | Low | S | code | `menu-open-phone-sunset.png` |
| D20 | Small polish: "Continue→" has no space before the arrow. The viewport meta lacks `initial-scale=1` and there is no `theme-color`. The admin's authenticator screen has no logo or Verify button and keeps Payload's blue focus ring. | Contact, all, admin sign-in | Low | S | code | `contact-desk-sunset.png`, `cms-totp.png` |
| D21 | **CMS:** automatic Title Case labels ("Published At", "Source Url", "Is Public"). The Projects list is headed "Articles & projects" and offers both "Create New" (which makes an article) and "New project". It shows a Publication Type column that never applies to projects. Testimonial "Featured" and "Sort order" have no help, though only one featured quote shows. | Admin | Low | S | code | `cms-projects-list.png`, `cms-testimonial-create.png` |
| D22 | The handbook cover loads from the CMS API at view time (`cms…/api/media/file/handbook-cover.png`), not from the static export. In one of two captures the frame was still empty when the page settled. | Handbook | Low | S | code | `handbook-desk-sunset.png` |
| D23 | The Articles filter offers 12 topics for 6 articles. Rows with a platform label ("LINKEDIN · …") push their titles 9px right of the others. | Articles | Low | S | CMS content, code | `blog-desk-sunset.png` |

**Counts:** 2 High, 7 Medium, 14 Low.

#### Overlaps with the content audit (not counted again)

- **C4, wrong URLs:** confirmed visually. A wrong URL shows Chrome's own "This page can't be found" (`p404-desk-sunset.png`), while the designed page at `/404/` works in both themes (`p404-designed-desk-dark.png`, `p404-designed-phone-sunset.png`). From a design view I would rate it High: it's the only page that leaves the site's look.
- **C12:** gallery alt text is "… screenshot N". **C13:** Paisy is last and alone in the final row of `/projects/` (`projects-desk-sunset.png`). **C7:** the four services map to two wizard intents. **C11:** "Tech stack" sits over topic tags.

### Detail: High and Medium findings

#### D1. Project images are blurry

- `src/lib/cms.js` `normalizeGalleryMedia` sets `thumbnailUrl` to the 480px `thumbnail` size first. `ProjectGallery.js` uses it for every tile, including the featured one (714×~740 CSS px at 1440). The 480×248 Paisy image is cropped to fill a tall frame, so it's scaled about 3× and the phone screens become unreadable blur (`cs_paisy-desk-sunset.png`, top). Screenshot 6 has the same problem.
- Cards on Home and `/projects/` use `coverThumbnailUrl` (480px) at 337 CSS px. That's fine on a 1x screen and soft on any phone or Retina display.
- Fix: use the 1200px `card` size (it already exists in `Media.ts`) with `srcset`/`sizes` for the featured tile and the cards. Show the featured tile at the image's own aspect ratio (`object-fit: contain`, or let the frame follow the image) so it doesn't crop and zoom.

#### D2. "New project" creates an article

- `PostKindTabs` links to `/admin/collections/posts/create?kind=project`. `PostKindField` is meant to read `?kind=` and call `setValue` in an effect. On the local dev server the Kind select still shows "Article" after clicking the button, after opening the URL directly and after a reload (`cms-project-create-via-button.png`). So the form shows Publication Type and none of the project fields.
- If you don't notice, the case study saves as an article. It then appears under Articles, has no role or outcome, and the projects list never shows it.
- Fix: set the default on the server rather than in a client effect. For example, `defaultValue` on `kind` could read the request's `kind` parameter, or use separate create routes per kind. Then re-test on the production admin build. This was only seen on `next dev`.

#### D3. Wizard errors unreadable in dark mode

- `.quote-form-status-error` hard-codes `color: #b42318`, with no dark-theme override and no token. On the dark card (`#221F1D`) that's 2.49:1, against 6.57:1 in sunset (`contact-wizard-4-contact-error-phone-dark.png`).
- Fix: add an `--danger` text token per theme (about `#FF8A7A` on dark gives over 6:1) and use it for the text, border and tint.

#### D4. Wizard error handling on phones

- On a 390px screen the error box sits right above the sticky `.wizard-actions` bar, which covers its lower half. "Complete the three engagement" is cut off in `contact-wizard-2-details-error-phone-sunset.png`, and the dark one shows the same.
- The message is `role="alert"`, so it is announced. But no field gets `aria-invalid` or `aria-describedby`, no field has `required` or `aria-required` (the asterisk is `aria-hidden`), and focus stays on the heading or button. On Details one sentence covers three selects. On Contact only the first problem is reported ("Add your name…"), then the email error appears on the next try.
- The handbook form does this better: native `required` on email and name, and focus moves to the first empty field.
- Fix: validate per field, put each message under its field, set `aria-invalid` and `aria-describedby`, move focus to the first invalid field, and `scrollIntoView({block: 'center'})` so the sticky bar doesn't cover it. Add `required` to required inputs.
- Friction otherwise looks reasonable. The commercial path is 5 steps and 6 required inputs (intent, engagement type, timeline, budget, 10+ characters of message, name, email). Budget includes "Prefer to discuss first", and Feedback can be sent anonymously in 4 steps. If you want fewer steps, Details is the one to make optional, but that's an owner call.

#### D5. Form fields hard to see and weak focus in sunset

- The `.contact-form-input` border is `color-mix(--brand-secondary 65%, --border-default)`, which measures 1.79:1 on the white card. The text fields on Contact and Handbook are drawn only by that line. Dark mode passes (3.65:1).
- On focus: `outline: none`, the border turns `--brand-primary` (2.87:1 on white) and a 22% primary halo appears (`focus-handbook-email-desk-sunset.png`). Every other control on the site uses the 3px `--brand-text` ring, as the guide requires.
- Fix: use `--border-default` darkened to at least 3:1 for field borders, and give inputs the same 3px `--brand-text` focus outline as everything else.

#### D6. The newsletter popup on phones

- After about 40% of the article, a 358×230 card fixes itself to the bottom of a 390×844 screen (`article-popup-phone-sunset.png`). On desktop it is small (5% of the screen) and doesn't overlap the share rail.
- The same article already ends with "Get the handbook" (an email ask) and an inline "Get new articles by email" box. So a 3-minute article asks for an email three times.
- Option (owner decision): turn the popup off on phones and short articles, or show it only after the inline box has scrolled past. Either way, keep it non-modal and dismissible as it is now.

#### D7. The handbook and newsletter are hard to find

- `href="/handbook/"` appears only on the post-quantum article. Home, About, Articles and Contact have no link (checked in the HTML). The "Post-quantum readiness" service card links to `/contact/?intent=Consultancy`. No page links to `/newsletter/`.
- Options (owner decision): a "Free PQC handbook" line on the post-quantum service card, a footer link group ("Handbook", "Newsletter"), or the handbook in the header on desktop.

#### D8. Two publishing controls in the CMS

- `Posts.ts` turns on Payload versions with drafts (`versions: { drafts: true }`), which adds "Save Draft" / "Publish changes". It also has its own required `status` select (Draft/Published, default Draft) that the site reads.
- An editor who writes a case study and clicks the orange "Publish changes" gets a saved version with Status = Draft, which isn't live. Publishing actually needs a sidebar select that most people won't look at (`cms-project-create.png`).
- Testimonials have no drafts, only "Save", and their Status is the last field of a long form (`cms-testimonial-create.png`).
- Options (owner decision): keep one mechanism. Either drop the custom `status` and map `_status` to what the site reads, or turn off Payload drafts and rename the button. At minimum, move Status to the top of the sidebar with help such as "Published makes it live on the next rebuild".

#### D9. The case-study form

- Field order in `Posts.ts`: Title, Excerpt, Content (the full rich-text case study), then Cover image, Project role, Project outcome, Project gallery. In `cms-project-edit-existing.png` the card fields start about 2,300px down the page.
- `coverImage` and `projectGallery` are `relationship` fields, so they show filenames ("paisy-stablecoin-wallet-…" six times, truncated) rather than thumbnails, and you can't see the order you are setting. An `upload` field type shows previews. Each gallery image is uploaded through its own drawer (`cms-project-cover-add-drawer.png`).
- The media form (`cms-media-create.png`) has no help on Alt (what to write), Usage type (what changes), Is public (it's set automatically when a post publishes, which the form doesn't say) or Uploaded by (manual). It doesn't recommend an image size, which feeds D1.
- `assertPublishRequirements` checks the title, slug, excerpt, content and date, but not a project's cover, role or outcome. A case study can go live with the placeholder tile and no outcome line.
- Fix: put role, outcome and cover before Content (or in a "Card" tab), switch to `upload` fields, add help text to the Media fields, and require a cover and role for `kind = project` on publish.
- Articles and testimonials are easier. An article needs title, excerpt and content, and the external-article branch is well explained. A testimonial is one screen with clear required fields and a good help line on Quote.

### Looks good

- **Accessibility basics hold.** axe found no serious or critical issues on any page in either theme. The only repeated item is A1 (redundant logo alt), plus D10 and two "needs review" notes on the share rail and the testimonials `aria-labelledby`. Every page has a skip link, header, nav with labels, main and footer landmarks, and one `h1`. Heading outlines are in order. Nothing scrolls sideways at 390.
- **Focus.** Every link and button has the 3px ring: `--brand-text` on the page, primary on the inverse footer and closing band. Tab order through the header and wizard is logical on desktop. Escape closes the mobile menu and returns focus to the toggle. The wizard moves focus to each new step's heading.
- **Contrast.** Muted text is 4.82:1 on the page and 5.33:1 on cards in sunset, and 9.9–11:1 in dark. The primary button label is 4.66:1 in sunset and 8.27:1 in dark. Footer and closing-band text is 9.8–14.8:1. D3 and D5 are the only failures I found.
- **Dark theme parity.** Every page reads correctly in dark mode, with no washed-out or missing elements (`*-dark.png`). The theme follows the system on the first visit and is remembered.
- **Reduced motion.** A global rule removes movement and keeps short colour and opacity transitions. Hover lifts only happen on fine pointers. The wizard panel animation, button press scale and About rail all switch off. Animations use transform and opacity under 300ms. There is no `transition: all`.
- **Hierarchy and the style guide.** Each page has one orange primary per view. The closing band is consistent and sits directly on the footer. Page intros follow P2, section rhythm matches P1, and project and article lists are the same everywhere (P5). Home and About look polished and calm in both themes.
- **Trust cues** are near the top of Home: proof numbers, "Trusted by teams at" and the portrait. The case studies show role and outcome on cards.
- **The contact wizard** asks only what each intent needs, has a clear progress trail and a mobile progress bar, keeps an always-visible way out (book a call or email), shows a review step before sending, and offers an anonymous option for feedback.
- **The handbook form** has native `required` on email and name, focus moves to the first empty field, and the privacy note sits next to the button.
- **The CMS admin theme** matches the site (Newsreader headings, warm page, orange primary). The Articles/Projects split in the nav and list tabs is clear, and empty-publish validation lists each missing field with a summary toast.
- **Decided earlier and not raised again:** the Testimonials card grid and its source links (item 6), the detail-page header, share buttons and author card (item 5), the Contact progress card (item 7), and the placeholder covers for Banking-as-a-Service and Error Reprocessing.

### Needs a screen reader and real phones

- **VoiceOver (iOS and macOS) and NVDA or TalkBack:**
  - Is each wizard step change announced (focus goes to the step `h2`), and are the error alerts read?
  - Are the intent radio cards read as a group with their descriptions?
  - The review step's `dl`.
  - The handbook form's native validation bubbles.
  - The newsletter popup: it's an `aside` that takes no focus, so check whether screen-reader users ever find it, and that Escape works.
  - The gallery lightbox: focus moving in and out, and Escape.
  - The theme toggle's name and state, and the menu button's expanded state.
  - The About video poster and transcript `details`.
- **Real phones (one recent iPhone, one older mid-range Android):**
  - With the keyboard open in the wizard, does the sticky action bar cover the field being typed in? (D4)
  - Selects on iOS.
  - Tap feel and the gray tap highlight on cards and pills.
  - The popup's size against the browser's bottom bar (D6).
  - Gallery sharpness on real high-DPI screens (D1).
  - The dark theme in sunlight.
  - Landscape.
  - The `100vh` and safe-area edges on full-bleed bands.
  - Font loading on a slow connection (P1).
- **CMS on a real laptop with real media:** upload a 6-image gallery, reorder it, publish a project end to end (after the D2 fix), and check the rebuild hook.
