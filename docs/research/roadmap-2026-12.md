# Roadmap: themuhammadusman.com (December 2026)

Audit 4/4. Every finding from the [site audit](site-audit-2026-12.md) (performance P, accessibility
A, content C, design D) and the candidate findings of the
[competitor review](competitor-review-2026-12.md#what-this-means-for-the-content-and-design-audits),
merged into one list in three batches: code only, CMS content, owner decisions. Within each batch,
items are ordered by impact for the least effort. Each batch or decision group is one ClickUp task
in the SecondBrain space (December sprint) with a checklist; existing tasks are linked, not
duplicated.

Built on 8 December 2026. Owner review of the ranking is still open.

## Order of work

1. **Now:** fix the contact form email (C1). Leads are stored but nobody is told.
2. **This week:** batch 1 (quick code fixes) and the "now" half of batch 3 (CMS content), in
   parallel; the owner answers the fact questions.
3. **Then:** owner decisions on pricing, offers, positioning and entry points; they unblock batch 2
   and new content.
4. **After:** batch 2 (speed, CMS editing, contact wizard), then the content the decisions call for
   (service pages, Gulf fintech page, case study template, writing plan).

## 1. Code only

### Urgent: [Fix: contact form sends no email](https://app.clickup.com/t/z8m1339f8d)

| ID | Finding | Severity | Effort |
|---|---|---|---|
| C1 | Contact form stores requests but emails neither the owner nor the sender, while promising a reply in 1–2 business days | High | S |

### Batch 1: [quick code fixes](https://app.clickup.com/t/z8m1339f8e)

| Order | ID | Finding | Severity | Effort | Unblocks |
|---|---|---|---|---|---|
| 1 | D2 | CMS "New project" opens as an article | High | S | Adding case studies (positioning work) |
| 2 | D1 | Blurry project images (480px thumbnail everywhere; 1200px exists) | High | S–M | Paisy as lead proof |
| 3 | C4 | Unknown URLs return an empty page; `/404/` has no title | Medium | S | |
| 4 | C10 | No social preview image on 10 pages | Medium | S | Sharing articles and the handbook |
| 5 | D3 | Wizard errors 2.49:1 in dark mode | Medium | S | |
| 6 | D4 | Wizard errors hidden on phones, not linked to fields | Medium | S–M | |
| 7 | D5 | Field borders 1.79:1, weak focus in sunset | Medium | S | |
| 8 | A1, D10, D11, D12 | Logo alt, nested `main`, tap targets, phone tab order and menu | Low | S | |
| 9 | D17–D22 | Gallery captions, truncated quote, motion leftovers, small polish, CMS labels, handbook cover | Low | S | |
| 10 | C25, C26 | `/quote/` redirect, sitemap `lastmod`, structured data gaps, `llms.txt` wording | Low | S | |

### Batch 2: [bigger code changes](https://app.clickup.com/t/z8m1339f8f)

| Order | ID | Finding | Severity | Effort | Waits on |
|---|---|---|---|---|---|
| 1 | P1 | Largest paint 4.4–5.0 s on phones (text; fonts, CSS, JS) | High | M | |
| 2 | P2, P3 | 76 KiB unused JS on every page; article TBT 296 ms | Medium | M | |
| 3 | D9 | CMS case study form hard to fill in; publishing without cover, role, outcome | Medium | M | |
| 4 | D8 | Two publishing controls in the CMS | Medium | M | CMS publishing decision |
| 5 | C7, C22 | One contact intent per offer; wizard copy into the CMS; unused CMS fields | Medium | M | Offers decision |
| 6 | D7, D6 | Handbook and newsletter entry points; popup on phones | Medium | S | Entry points decision |
| 7 | D15, D16 | Home service CTAs; newsletter emphasis | Low | S | Design rules decision |

## 2. CMS content: [batch 3](https://app.clickup.com/t/z8m1339f8g)

| Order | ID | Finding | Severity | Effort | Waits on |
|---|---|---|---|---|---|
| 1 | C2 | Islamic credit card article links to the wrong Medium post | High | S | |
| 2 | C13 | Paisy listed last (publish date) and missing from the home page | Medium | S | Paisy date (facts) |
| 3 | C12 | Generic gallery alt text and captions | Medium | M | |
| 4 | C21, C27, D14 | Long titles and descriptions, stack typos, Title Case | Low | S | |
| 5 | C17, C18, D23 | Article and newsletter descriptions, co-founder article CTA, topic filter | Low | S | |
| 6 | C3 | CPQ quoting claim contradicts itself | High | S | Facts |
| 7 | C5 | Broken case study links | Medium | S | Facts |
| 8 | C11 | Case study overclaims, tense, role and team | Medium | M | Facts |
| 9 | C14 | Post-quantum article dates and sources | Medium | S | Facts |
| 10 | C23, C24 | Privacy page gaps; metric wording | Low | S | Facts |

## 3. Owner decisions

| Task | Covers | Unblocks |
|---|---|---|
| [Confirm facts on the site](https://app.clickup.com/t/z8m1339f8h) | C3, C5, C6, C13, C14, C15, C19, C20, C23, C24, C28, unlisted Medium articles | The "facts" half of batch 3 |
| [Decide: pricing, process and availability](https://app.clickup.com/t/z8m1339f8k) | Competitor gaps 1, 2, 10; C9; budget and timeline in the wizard | Service pages, wizard |
| [Decide: offers, service pages and contact intents](https://app.clickup.com/t/z8m1339f8m) | Competitor gaps 6, 7, 8; C7, C20, D15. Builds on "Consulting page: How we can work together" | Batch 2 wizard work, new pages |
| [Decide: positioning, proof and testimonials](https://app.clickup.com/t/z8m1339f8n) | Competitor gaps 3, 4, 5, 11–18; C8, C19. Builds on "Refine content in terms of branding" | Home page, case study template, writing plan |
| [Decide: handbook, newsletter and post-quantum entry points](https://app.clickup.com/t/z8m1339f8p) | D6, D7, C16, competitor gap 9. Related: the handbook task (on hold) and "Welcome modal on first visit" | Batch 2 entry points |
| [Decide: CMS publishing model and design rules](https://app.clickup.com/t/z8m1339f8q) | D8, D13 (DESIGN_CONSISTENCY item 9), D16 | Batch 2 CMS and home changes |

## Not yet covered

A real screen reader and real phones (listed in the design audit), the contact wizard's success
screens (need a submission), and the CMS admin in dark mode.
