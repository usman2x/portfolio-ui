# Site audit: themuhammadusman.com (December 2026)

Content and design audit of our own site, for [Audit 2/4 and 3/4](../AUDIT_TASKS.md). The worked
example is Safarekhudi's
[site audit](https://github.com/usman2x/safrekhudi/blob/main/docs/research/site-audit-2026-12.md).
Competitors are chosen in [competitor-selection-2026-12.md](competitor-selection-2026-12.md).

| Phase | Status |
|---|---|
| 1. Competitor review | Done 8 December: [competitor-review-2026-12.md](competitor-review-2026-12.md) (Mahmoud Zalt, AZdev, tfpdev, Kompella) |
| 2. Content audit | Done 8 December: findings C1-C28 below (3 High, 11 Medium, 14 Low) |
| 3. Design audit | Performance baseline measured 8 December (below); the rest in progress |
| 4. Roadmap | Not started |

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

## Design audit

Not started beyond the performance baseline above.
