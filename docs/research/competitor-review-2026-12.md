# Competitor review: close competitors (December 2026)

Phase 1 of [Audit 1/4](../AUDIT_TASKS.md#audit-14-close-competitor-review-for-themuhammadusmancom). The four competitors were chosen with the owner in [competitor-selection-2026-12.md](competitor-selection-2026-12.md). Each site was reviewed on 8 December 2026 as a first-time visitor: a startup founder looking for a senior technical partner. The review covered the homepage at desktop (1440 px) and phone (390 px), plus the services or pricing page, one or two case studies, the about, contact and blog pages. The aim is to find where our site can stand out, not to copy anyone.

| Reviewed | Why it's close |
| --- | --- |
| [Mahmoud Zalt](https://zalt.me/) | Solo AI architect (Netherlands and Spain). Sells AI agent builds, consulting days and a fractional AI officer role, with a published price for every service. Covers our "AI product" side. |
| [AZdev](https://azdv.co/) | Fintech engineering practice (Toronto and Dublin). Payments, Banking-as-a-Service, PCI DSS and production AI, plus fractional and interim CTO work. Covers our Paisy, BaaS and Seulah side. |
| [tfpdev](https://tfpdev.com/) (Oleksii Kuropatkin) | Solo architect (Barcelona) for AI, payments and crypto. Sells an audit, then a build or rescue, then a monthly "stay on" role. Has a crypto-to-card case study, the nearest thing to Paisy. |
| [Kompella Technologies](https://kompella.io/) | Founder-led fractional CTO and CPO firm (India and Singapore, seven named people). Has region pages for the UAE and Middle East. A firm, and more advisory than the others. |
| **Our site** ([themuhammadusman.com](https://www.themuhammadusman.com/)) | The baseline: "AI product architect and technical co-founder". |

**How to read this.** Numbers are each site's own claims on the review date, not facts we've checked; don't reuse them. Quotes are kept under 15 words and attributed. Screenshots (desktop and phone, first screen and full page) were taken with headless Chrome. They stay outside the repo in the session scratchpad (`competitor-shots/`); retake them if needed. Full-page phone captures of long pages sometimes repeated sections; that is a capture artifact, not a site bug. Zalt's scroll-in animations also left blank areas in full-page captures, so his homepage was checked screen by screen instead.

**Correction to the selection note.** The shortlist said tfpdev audits cost "about €5k" and builds "€30k+". The audit page says audits cost **from €3,300**, and no build price is published; the "~30k" on the homepage is tickets a year in a case study.

## Profiles

### Mahmoud Zalt, zalt.me (Amsterdam and Alicante; solo)

- **Promise:** "Your AI Engineering Partner", subtitled "From strategy to scale, I architect, build, and deploy fully autonomous AI agents." The meta description adds Europe, the US **and the Middle East**.
- **Who it's for:** founders and teams building AI agents or LLM products; companies wanting a part-time senior AI lead.
- **How you start:** "Book Free Consultation" (Google Calendar), sold as "Free · 20 minutes · no pitch, just a plan." The contact page also offers a short form (email and message only), email, phone, **WhatsApp** and social links. "You don't need a polished brief" lowers the bar.
- **Offer and pricing:** every service card shows a "Best for" line and a starting price:
  - Agent development from $9,000 a project
  - AI automation from $2,800
  - AI consultancy from $1,200 a day
  - Fractional AI officer from $9,000 a month
  - Smaller items (mentoring from $120, Q&A from $150, workshops from $2,000)

  The agent development page goes further: a $9,000 discovery package (2–3 weeks), a build-and-launch range of $12,150–$121,500 (2–4 months), a growth retainer of $8,500–$12,500 a month, and a seven-step process from "Plan" to "Manage".
- **Tone:** confident, energetic, personal ("Hi, I'm Zalt"). Card copy is crisp, for example "Best for: Founders who need a working agent shipped, not a deck."
- **Trust:**
  - Counts on the first screen: 16+ years, 101+ projects, 200+ engineers mentored, 50+ startups.
  - "4.7/5 · 41 reviews", though the first review in the carousel is from a podcast host, not a client.
  - Open source with real reach (Laradock, 2M+ downloads), his own product, conference photos.
  - The case studies page lists ten projects, all **unnamed**, with metric ranges (for example "<80ms decisions"). The one we read (AI Knowledge Studio) is problem, approach, result in a few paragraphs. Only one touches fintech (crypto arbitrage alerts).
- **Content and SEO:** very large. The sitemap has about 950 URLs:
  - 519 blog posts
  - a 179-chapter "Vibecoder's Handbook"
  - 65 free web tools
  - 47 "expertise" pages
  - 12 service pages, **each also in Arabic** (`/ar/services/...`)

  It has an `llms.txt`, JSON-LD for Person, ProfessionalService, FAQ and Review, plus trust, security and AI disclosure pages. Upwork, Fiverr and others are linked only in the JSON-LD `sameAs`, not shown to visitors.
- **Phone:** the big circular photo fills the first screen, and the headline and CTA sit below it. Usable, but the promise arrives late.
- **Design:** dark navy with neon green, grid lines and glows. The headline is in a gradient, and a floating section navigator with 13 items sits on the right. Busy and very "developer". Personal photos (at his desk, in a Santa hat) make it human. A "Hire AI Employees" section uses polished portraits of AI personas, which sits oddly next to the real photos.

### AZdev, azdv.co (Toronto and Dublin; small practice, people not named)

- **Promise:** "FinTech and AI systems. Built for production." Payment systems, models in production, and "fractional and interim CTO leadership across North America".
- **Who it's for:** two clear audiences, each with its own card and button.
  - CTOs and VPs of Engineering needing "senior engineers for a critical delivery"
  - Founders, CEOs and boards needing "technical leadership with delivery responsibility"

  Industry pages for credit unions and community banks.
- **How you start:** two buttons ("Engineering contracts", "Fractional and interim CTO"), a floating "Free 30-min consult" button and a "Get in touch" top bar. The contact page has a calendar link (no form needed), a short form (work email, name, company and role, overview) and email. It frames the call well: what needs to ship, "what is blocking it", and who owns the decision.
- **Offer and pricing:** the most complete pricing page of the four.

  | Offer | Price |
  | --- | --- |
  | Engineering | from $200/hour |
  | Advisory | from $5,000/month |
  | Fractional CTO | from $10,000/month |
  | Embedded CTO | from $15,000/month |
  | Architecture assessment | $8,000–12,000 fixed |
  | PCI DSS / SOC 2 readiness | $10,000–15,000 fixed |
  | Technical due diligence | $10,000–25,000 fixed |
  | Interim CTO | from $200/hour |

  Terms are spelled out: monthly billing, a quarterly commitment, a 30-day trial, and a start "typically within 1–2 weeks". The $200/hour starting rate is also in the homepage meta description.
- **Tone:** plain and direct, anti-consultant: "We do not produce a 40-slide deck." "Sometimes the right answer is 'you do not need us.'" (About page.)
- **Trust:**
  - A logo strip with cities (Netspend, Uphold, Equifax, Aperto).
  - Five case studies, three named. The Netspend one is about 450 words: 3.5 months to launch, 6 weeks to MVP, 95% test coverage, 5 engineers, no client quote.
  - **No named people anywhere**: no founder, photo or bio on the About page. Trust rests on clients, principles and regulator-level detail (PCI DSS 4.0, FINTRAC, OSFI B-13).
- **Content and SEO:**
  - 10 service pages (BaaS integration, FedNow and RTP, payment systems modernisation, PCI/SOC 2, fractional CTO for fintech, production AI and others).
  - 2 industry pages and a Toronto location page.
  - A blog of 40+ posts, weekly through September 2026 (latest 5 October 2026): open banking 1033, APP fraud controls, FedNow, the GENIUS Act stablecoin rules, interim versus fractional CTO.
  - An `llms.txt`. JSON-LD is minimal (Organization, WebSite).
- **Phone:** clean. The floating "Book a call" button overlaps the logo strip on the first screen.
- **Design:** a standard SaaS template (white, indigo buttons, icon cards, a "Technologies We Work With" logo grid). Tidy and credible, but generic; nothing feels personal.

### tfpdev, tfpdev.com (Barcelona; solo with collaborators)

- **Promise:** "Most developers show you what they built. I show you how it breaks." He designs and builds "the parts of a product where one mistake costs money or trust": AI on your data, payments, crypto, permissions. Either from a first MVP or "from a half-finished app someone else started".
- **Who it's for:** founders with an MVP to build, a build stuck at 80%, or an app made fast (often with AI tools) that they aren't sure holds.
- **How you start:**
  - "Book a free 30-min call" (Calendly), with availability in the header: "1 slot · Q4 2026 / Q1 2027".
  - A numbered "Three steps. That's it.": free call, a written plan in 48 hours, then weekly working releases.
  - A start page with a form that asks for the challenge, timeline and a **budget range** (under $2k up to $15k+, or not sure).
  - A free 10-question checklist for vetting any technical partner, with no email needed.
- **Offer and pricing:** "Three ways to work with me", as coloured cards that each say who it's for and what you get.
  - **Audit:** fixed price, from 5 working days, **from €3,300** (on `/review`), a ranked written report.
  - **Build:** an MVP from zero, or finishing a half-built one; "the repo in your name from day one".
  - **Stay on:** monthly.

  No build or retainer prices are shown. "I work solo. I don't ship solo." explains how he scales.
- **Tone:** bold and plain-spoken. Reliability is the core message, carried by a client quote: "When you say it'll be done Friday — it's done Friday." (a CEO, US events organisation).
- **Trust:**
  - "30+ shipped, four with the full story". Each case study has a timeline, numbers and a "what I did" line:
    - event ticketing payments rebuilt (8 weeks)
    - a California membership platform (3k+ members, $50k+ a month in store sales)
    - a crypto-to-card platform (5 months to live, 300 users at launch)
    - a Cyprus real estate CRM (2.5 years in production)
  - The crypto-to-card case study (about 700 words) has an architecture diagram, four decisions with reasons and a "what I would do differently" section. The client and region are withheld.
  - "Clients from" tags (US, Cyprus, Ukraine, UAE, Germany, UK) and a career timeline.
- **The Lab, his strongest proof:** a made-up company, "Northwind", with live demos you can attack. There's an AI support bot, a billing portal, **USDC payments on the Sepolia testnet** and a client portal, each in a "careless" and a "careful" version. The homepage counts the results: 90 attacks succeed on the careless version, 0 on the careful one. Around 30 lab pages cover double-spends, idempotency, webhooks, ledgers, fake USDC, address poisoning and payouts sent twice. Proof by demonstration rather than by claim.
- **Content and SEO:** 24 "insights" (undated) built around decisions from a real build, and about 45 URLs in total. No `llms.txt`, no newsletter. Person and ProfessionalService JSON-LD.
- **Phone:** the yellow CTAs and the ID-card motif hold up well. The first screen shows the promise and both CTAs.
- **Design:** loud neo-brutalist style: yellow, pink, teal and orange blocks, heavy black borders, monospace labels, a "pass" card with his name, age and years in tech. Unforgettable and confident. Busy for a cautious enterprise buyer, but clearly aimed at founders.

### Kompella Technologies, kompella.io (Gurgaon and Singapore; founder-led firm)

- **Promise:** "Fractional CTO & CPO who ship." Then a dense paragraph packed with proof: 75+ products, Aesthetic Record EMR ($40M+ ARR), Aalda Japan (Tokyo Stock Exchange IPO in 2023) and more, then "one AI feature live in 4 weeks". The UAE page adds Hub71, DIFC FinTech Hive and ADGM, the GST (UTC+4) time zone, **billing in AED** and Arabic RTL support in the FAQ. Saudi Arabia isn't mentioned.
- **Who it's for:** healthcare, fintech and SaaS companies from pre-seed to Series B. Also private equity, venture capital and family offices.
- **How you start:** "Book a Free Strategy Call" (30 minutes with the founder) or "Scope a build". The call promises "Three recommendations you can act on this week, whether or not we work together", and says they will point you elsewhere if they aren't the right fit.
- **Offer and pricing:** three ways to engage:
  - fractional leadership at 1, 2 or 3+ days a week
  - project delivery with their team
  - technical advisory

  The process has four steps: discovery in week 1, strategy in weeks 2–3, execution, then a planned hand-over. Fixed-length options include due diligence (2–8 weeks), MVPs (8–12 weeks) and a 4-week AI Build Sprint. **No rates**: the price is "scoped on a short call", framed as 30–50% of a full-time CTO.
- **Tone:** polished, operator voice ("We don't send you a deck and disappear."). Builder-investor framing.
- **Trust:**
  - Logos (Mercer, Life Imaging, Landocs, Vet360 and others) and a track-record band ($40M+, 100+, 75+, 15+).
  - Eight case studies. Aesthetic Record has scale numbers, approach, "lessons learned" and a CEO quote.
  - Clutch reviews (5.0, **2 verified reviews**, quoted with names) and a team page with seven named people.
  - Fintech proof is thin: no named fintech case study, though the fintech page claims payments, PCI DSS, KYC/AML and DeFi work.
- **Content and SEO:** the most search-driven of the four. About 166 URLs:
  - 68 "thinking" articles (August 2025 to 22 November 2026)
  - 47 industry and location pages (36 "fractional CTO in [city or country]" pages, from New York to Tel Aviv, the UAE and the Middle East)
  - 9 "Kompella vs X" pages, including **vs Toptal**
  - a 2026 fractional CTO market report, a cost guide, a glossary and FAQs
  - a monthly newsletter, an `llms.txt` and FAQ JSON-LD

  The location pages are templated with a local FAQ.
- **Phone:** the long proof paragraph makes the first screen a wall of text, though both CTAs are reachable.
- **Design:** dark navy hero with a **serif headline, a terracotta button and a gold accent**, then a light editorial body. **The closest look to ours of the four.** Calm and premium, with abstract shapes in place of a person on the first screen.

### Our site, themuhammadusman.com (baseline)

- **Promise:** "From business problem to working AI product." The supporting line covers 10+ years of fintech, retail and big data, starting from "the people, data and budget you already have", working as "technical co-founder, delivery partner or advisor". A photo, name and title sit beside it.
- **How you start:**
  - "Book a call" (Google Calendar) in the header, hero and closing band, with a helpful line: "A focused call on your problem, what you already have...".
  - The four service cards go to the contact page, but only through two intents: co-founder and product build both open "Project or services"; consulting and **post-quantum both open "Consultancy"**.
  - The contact wizard has four steps (intent, message, contact, review), promises a reply in "1–2 business days", and asks no budget or timeline.
  - No Upwork, WhatsApp or availability shown.
- **Offer and pricing:** "Ways to work together" lists four cards (technical co-founder, product build, architecture and AI consulting, post-quantum readiness), each with who it's for, three bullets and a button. Equity or hybrid terms are mentioned for co-founding. **No prices, ranges, durations or process steps.** No page for each service.
- **Tone:** calm, plain, problem-first. Consistent across pages.
- **Trust:**
  - Four outcome stats (25K+, 80%, "Minutes", 10+).
  - A text strip of client and employer names (Walmart, Seulah, StreetApp, CAPA, Alex Solutions, Tacton).
  - Three case studies on the homepage, each with an "Outcome" line. Ten on /projects/: Paisy is about 1,200 words with 6 screenshots; Seulah about 380 words with 1 screenshot. None has a timeline or a client quote.
  - Seven testimonials, **all LinkedIn recommendations from colleagues and managers, none from clients**. Only one is on the homepage.
- **Content and SEO:**
  - 21 URLs: 2 articles (5 October and 7 December 2026) and the 172-page post-quantum handbook (email required, not in the main nav).
  - A newsletter, an `llms.txt`, and Person and ProfessionalService JSON-LD.
  - No service, industry or region pages.
  - **The homepage never says "stablecoin" or "Paisy".** The most distinctive project is only on /projects/.
- **Phone:** clean and readable. Name card, headline, then both CTAs within about one and a half screens.
- **Design:** warm cream, a large serif headline, orange accent, editorial and quiet. Well made, but on the first screen it looks a lot like Kompella's (serif headline, terracotta CTA, generous spacing).

## Side by side

| | Mahmoud Zalt | AZdev | tfpdev | Kompella | **Our site** |
| --- | --- | --- | --- | --- | --- |
| Shape | Solo | Small practice, no names | Solo + collaborators | Firm, 7 named | Solo |
| First-screen promise | AI engineering partner, agents | Fintech + AI, built for production | Shows how it breaks | Fractional CTO/CPO who ship | Business problem to working AI product |
| Who it's for, stated | Founders and teams | Two audiences, two buttons | Founders; stuck or untested apps | Healthcare, fintech, SaaS, investors | Founders and enterprise teams |
| First step | Free 20-min call; WhatsApp | 30-min call; form; email | Free call → plan in 48h → weekly releases | 30-min call: 3 recommendations | Book a call; 4-step wizard |
| Budget/timeline asked up front | No | Overview only | **Yes, budget range** | Stage, team, 90-day goal | **No** |
| Prices shown | **Every service** | **Full rate card + terms** | Audit from €3,300 | Model only (30–50% of a CTO) | **None** |
| Engagement models named | 4 + extras | Hourly, 3 retainers, 3 fixed assessments | Audit → Build → Stay on | Fractional, project, advisory | 4 cards, no process |
| Process shown | 7 steps | Assess → Embed → Ship | 3 steps | 4 steps | **No** |
| Availability or scarcity | No | "1–2 weeks" to start | "1 slot · Q4 2026 / Q1 2027" | Start in 2 weeks | No |
| Case study depth | 10, unnamed, short | 5 (3 named), ~450 words | 4 full + 4 listed, decisions + "what I'd do differently" | 8, named, lessons + CEO quote | 10, 3 named on home, no timelines or quotes |
| Client testimonials | 41 reviews (mixed sources) | None quoted | 1 CEO quote | Clutch, 2 verified | **Colleagues only** (LinkedIn) |
| Named client logos | Few | Netspend, Uphold, Equifax | Countries only | Many | Text names, no logos |
| Fintech: payments/cards | Thin | **Strong** | **Strong** (crypto-to-card) | Claimed, not shown | **Strong** (BaaS, Seulah, Paisy) |
| Stablecoin / wallet proof | No | Blog on GENIUS Act only | USDC lab demos, crypto card | No | **Paisy**, hidden from home |
| Gulf / MENA | Arabic service pages | No | UAE clients listed | UAE + Middle East pages, AED | **Saudi work (Seulah)**, no regional page |
| Interactive proof | Free tools | No | **Lab you can attack** | No | No |
| Lead magnet | Handbook (free), tools | No | 10-question checklist (no email) | Newsletter, market report | 172-page PQ handbook (email) |
| Service pages | 12 (+ Arabic) | 10 | 1 (audit) + lab | 7 + 47 industry/location | **0** |
| Articles | ~519 | 40+, weekly to Oct 2026 | 24, undated | 68, to Nov 2026 | **2** |
| Comparison pages | No | No | No | 9 (vs Toptal etc.) | No |
| `llms.txt` | Yes | Yes | No | Yes | Yes |
| Look | Dark neon, busy | Generic SaaS | Loud neo-brutalist | Navy + serif + terracotta | Cream + serif + orange |
| Real person shown | Yes, many photos | No one | Yes, ID card | Founder (small) | Yes, headshot |

## Gaps and opportunities

What competitors do that we don't (yet):

1. **Show what it costs.** All four give a price signal, and three show figures. AZdev publishes a full rate card with terms, Zalt a "from" price on every card, tfpdev a fixed audit price. Kompella frames cost against a full-time CTO. We show nothing. A founder comparing us side by side has to book a call just to learn whether we're in budget. Even "from" prices, or ranges for the post-quantum snapshot, consulting review and product build, would close most of the gap.
2. **Show how working together goes.** Every competitor shows steps (tfpdev: call → plan in 48 hours → weekly releases; Kompella: discovery, strategy, execution, hand-over). Our four cards say what we do but not what happens after "Book a call". A three-step "how we start" plus durations per offer would answer the founder's next question.
3. **Client voices, not colleague voices.** Our seven testimonials are all colleague recommendations. tfpdev has one CEO quote about reliability. Kompella has two Clutch-verified client reviews. Even one or two client quotes (Seulah, StreetApp, CAPA or Paisy) beside the matching case study would count for more than all seven.
4. **Deeper, more honest case studies.** tfpdev's crypto-to-card story (decisions with reasons, an architecture diagram, "what I would do differently") and Kompella's "lessons learned" read as senior judgement. Our case studies vary from about 1,200 words (Paisy) to about 380 (Seulah), with no timelines, decisions or client quotes. A fixed template (problem, constraints, decisions, result, timeline, what I'd change) would make all ten read as one body of work.
5. **One page per offer.** AZdev has 10 service pages, Zalt 12 (in two languages), Kompella 7 plus 47 industry and location pages. We have none, so the co-founder, product build, consulting and post-quantum offers can't rank or be linked to on their own. The post-quantum offer in particular has a handbook but no page saying what the snapshot is, how long it takes and what it costs.
6. **A clear signal of availability.** tfpdev's "1 slot · Q4 2026 / Q1 2027" and AZdev's "typically within 1–2 weeks" create urgency and answer "can you start?". We say nothing about availability.
7. **A sharper first step.** Kompella's call promises "three recommendations you can act on this week"; Zalt's is "no pitch, just a plan". Our line under the button is good, but the wizard's intents (Feedback, Project or services, Consultancy, General) don't match the four offers. Co-founding and post-quantum have no intent of their own.
8. **More writing, for search.** Two articles against 40–500. Volume isn't the goal, but AZdev's steady fintech posts (FedNow, open banking, GENIUS Act) show what a small practice can keep up, and Kompella's region and comparison pages show where founders' searches land.

Where we can stand out (none of the four does these):

9. **A stablecoin product taken to a working release.** Only tfpdev comes close (a crypto-to-card backend and USDC testnet demos). Nobody else can show a non-custodial stablecoin wallet with cards, US bank deposits and global payouts. AZdev only *writes* about stablecoin rules. Yet Paisy isn't on our homepage, and the word "stablecoin" appears nowhere on it. This is our clearest opening.
10. **Saudi fintech at scale.** Kompella covers the UAE (Hub71, DIFC, AED) but never Saudi Arabia. Zalt has Arabic pages but no Gulf proof. Seulah (SAMA-licensed, 25K+ customers, SIMAH and GOSI) is real Saudi regulated-lending proof that none of the four has. It could anchor a Saudi or Gulf fintech page.
11. **Product architect and co-founder who builds.** Zalt is AI-first, AZdev fintech-first, tfpdev reliability-first, Kompella leadership-first. None sells "start from the business problem and ship the smallest product that proves it" across fintech, retail and big data. Our promise is distinct, and our "equity or hybrid terms" co-founder option is unique in the set.
12. **Enterprise data experience (Walmart).** None of the four can show big-data platform work at that scale. It strengthens the "built for production" claim the others make with words.
13. **Post-quantum readiness for product teams.** None of the four offers it. tfpdev's security-minded audit is the nearest. Our free snapshot plus the 172-page handbook is a real lead magnet, but it is hidden: not in the nav, routed to a generic "Consultancy" intent, and with no offer page of its own.

Where our positioning shows, and where it gets lost:

- **It shows** in the headline and supporting line (problem-first, three roles), the four outcome stats, the calm tone, and the face and name on the first screen. AZdev and Kompella lack a personal first screen; ours is warmer than both.
- **It gets lost**:
  - The homepage leads its fintech story with Seulah and puts CAPA (retail) first, while the newest and most distinctive work (Paisy, stablecoins) is missing.
  - "AI product" is the headline, but only StreetApp shows AI on the homepage.
  - Four offers of equal weight (including post-quantum) make the site feel broader than "AI product architect and co-founder".
  - The look is very close to Kompella's, so a founder comparing the two may not tell them apart visually.

Things to watch:

- **Kompella's search footprint.** Its "fractional CTO in UAE / Middle East" pages and "vs Toptal" pages target searches near ours. If it adds Saudi Arabia, it will cover the Gulf fintech searches Seulah could win.
- **tfpdev's Lab.** If it adds stablecoin-card flows beyond testnet payments, it competes head-on with Paisy for crypto-card founders. Its "careless versus careful" demo style is also a fair model for our post-quantum snapshot.
- **Zalt in Arabic.** Arabic service pages plus a Middle East mention in his meta description show he is courting Gulf buyers with AI services.
- **Marketplace presence.** Zalt links Upwork and Fiverr only in hidden metadata; Kompella positions against Toptal. None of the four shows marketplace badges, so not showing Upwork stats is normal in this set. Linking our Upwork reviews could still be the fastest way to add client voices.

## What this means for the content and design audits

Candidate findings for [Audit 2/4 and 3/4](site-audit-2026-12.md). Each still needs a severity, effort and owner in the site audit.

Content (Audit 2/4):

1. **No price signal anywhere.** Add "from" prices or ranges at least for the fixed-scope offers (post-quantum snapshot and assessment, architecture review, product build); owner decision on the figures.
2. **No "how we start" process or durations.** Add a three-step start (call, written plan, first release) and a typical duration per offer.
3. **Paisy and "stablecoin" missing from the homepage.** Add Paisy to selected work and to the proof row or logo strip; consider leading fintech proof with it.
4. **Testimonials are all from colleagues.** Collect one to three client quotes (or link Upwork reviews) and place them next to the matching case study and call to action.
5. **Case studies are uneven** (about 380 to 1,200 words, no timelines, decisions or quotes). Apply one template across all ten: problem, constraints, decisions, result, timeline, what I'd change.
6. **The contact wizard's intents don't match the four offers.** Add "Technical co-founder" and "Post-quantum snapshot" intents (or map each card to its own intent). Consider an optional budget and timeline question.
7. **No page per offer.** Create pages for technical co-founder, product build, architecture and AI review, and post-quantum readiness, each with who it's for, steps, duration, price signal and proof.
8. **No Saudi or Gulf fintech page.** One page built on Seulah (SAMA, SIMAH, GOSI) would take the Saudi gap Kompella leaves.
9. **Post-quantum handbook hidden.** Link it from the nav or footer and from the post-quantum card; give the snapshot its own landing page.
10. **No availability signal.** Add a short, honest line on when a new engagement can start.
11. **Thin writing.** Two articles. Plan a steady series on what only we can write about: stablecoin wallets and cards, Saudi lending compliance, MVP scoping for founders.
12. **Headline says "AI product" but AI proof is thin on home.** Check that the selected work and stats support the AI claim, or rebalance the headline toward "fintech and AI".

Design (Audit 3/4):

13. **Looks very like Kompella** (serif headline, terracotta CTA, editorial calm). Look for one or two signature elements (a proof motif, a diagram style, the stablecoin or ledger visual language) that make the site recognisable.
14. **Proof sits in plain text.** The client and employer names in "Trusted by teams at" are plain text; AZdev and Kompella use logos. Check logo permission and whether logos or a stronger treatment would help.
15. **Case study cards lack a visual hierarchy for outcomes.** tfpdev puts timeline and numbers in a side column. Consider making the "Outcome" line and timeline more prominent on cards and pages.
16. **Phone first screen.** Ours shows the name card before the headline. Check that the headline and both CTAs stay visible on common phone heights. Zalt's photo-first phone layout is the counter-example.
17. **No interactive or visual proof.** tfpdev's lab shows that a live demo or diagram beats a claim. Consider architecture diagrams in case studies (Paisy's wallet and card flow, Seulah's decision pipeline), and a visual result for the post-quantum snapshot.
18. **Service cards are equal-weight.** Consider a visual hierarchy that leads with the core offers (co-founder, product build) and sets post-quantum apart as a specialist offer with its own entry point.
