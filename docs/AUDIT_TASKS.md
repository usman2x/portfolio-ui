# Audit tasks: design and content review of themuhammadusman.com

Four tasks, added to ClickUp on 8 December 2026 (SecondBrain space, December sprint list). Results
go in [research/](research/README.md).
They follow the review done for Safarekhudi in November 2026, which is the worked example for each
phase:

- [Competitor review](https://github.com/usman2x/safrekhudi/blob/main/docs/research/competitor-review-2026-11.md)
- [Content audit, design audit and roadmap](https://github.com/usman2x/safrekhudi/blob/main/docs/research/site-audit-2026-12.md)

The same review is planned for tabrem.com (TabREM space, tasks "Audit 1/4" to "Audit 4/4").

Each task below is ready to paste: the heading is the task name, then priority and tags, then the
description. Phases 2 and 3 can run in parallel once phase 1 is done; phase 4 needs all three.

---

## Audit 1/4: close competitor review for themuhammadusman.com

**Priority:** normal · **Tags:** audit

The site presents Muhammad Usman as a senior engineer for hire: identity, proof and services on the
homepage, a profile and work history, case studies, articles, testimonials and an intent-led
contact wizard. Close competitors are other senior independent engineers and very small studios that
win the same clients, through their own sites and on Upwork.

- [x] Agree 4 close competitors with the owner (independent senior engineers or two- to three-person
      studios with a similar offer; not large agencies), plus 1 best-practice reference if useful.
      Chosen 8 December 2026: Mahmoud Zalt, AZdev, tfpdev, Kompella; see
      [research/competitor-selection-2026-12.md](research/competitor-selection-2026-12.md)
- [ ] Review each as a first-time prospective client, desktop and phone, with screenshots:
      first-screen promise and who it's for; how a prospect starts (contact form, call booking,
      Upwork); tone; trust signals (case studies, named clients, testimonials, Upwork stats,
      writing); rates or engagement models; content and SEO (articles, service pages, case study
      depth); visual design
- [ ] Write profiles, a side-by-side table and a gap analysis: what they do well, what none do, and
      where this site's positioning shows or gets lost
- [ ] Save as `docs/research/competitor-review-<yyyy-mm>.md` and link it here

**Feeds into:** Audit 2/4 and Audit 3/4.

---

## Audit 2/4: content audit of themuhammadusman.com

**Priority:** normal · **Tags:** audit

Starts after Audit 1/4. All copy lives in Payload (`../portfolio-cms`), not in components
(`content/CONTENT_CONFIGURATION.md`), so most fixes are CMS edits.

- [ ] Page by page, using the page docs in `pages/`: Home, About, Projects and each case study,
      Articles, Testimonials, the Contact wizard (every step and the confirmation), plus titles,
      descriptions and any emails sent from the contact form
- [ ] **Accuracy:** anything the site claims that isn't true or current (clients, numbers, dates,
      roles, availability, services)
- [ ] **Consistency:** the same service names, promises and tone across pages, and with the Upwork
      profile and the `portfolio` content repo
- [ ] **Gaps from the competitor review:** e.g. engagement models or rate ranges, case study depth
      (problem, approach, result), how a prospect starts, proof near each call to action
- [ ] **SEO:** check against `seo/SEO_URLS.md` and the Search Console notes; titles, descriptions,
      one h1, canonicals, sitemap, the Person and ProfessionalService JSON-LD, `llms.txt`
- [ ] Rate each finding by severity (High, Medium, Low), effort (S, M, L) and who must act (code, CMS
      content, owner decision)
- [ ] Write it up as `docs/research/site-audit-<yyyy-mm>.md`

**Feeds into:** Audit 4/4.

---

## Audit 3/4: design audit of themuhammadusman.com and the CMS admin

**Priority:** normal · **Tags:** audit

Starts after Audit 1/4.

- [ ] Reference: `style/STYLEGUIDE.md` and the
      [SecondBrain design system](https://claude.ai/artifact/SdRs3qvbXP88Ji2yRgqaJN); fold in the open
      items in `style/DESIGN_CONSISTENCY.md` rather than listing them twice
- [ ] Skills: use the ones already in `.claude/skills/` (Emil Kowalski's design and animation
      set) for craft and motion, and add the three audit skills vetted for Safarekhudi (Vercel
      web-design-guidelines, Anthropic accessibility-review, Addy Osmani accessibility): copy them
      from the Safarekhudi repo's `.claude/skills/`, where `SOURCES.md` records their sources
- [ ] Measure: Lighthouse (phone emulation) on Home, About, a case study, an article and Contact,
      three runs each; phone-size full-page screenshots
- [ ] Public site: hierarchy, style-guide consistency, accessibility (contrast, focus, headings, tap
      targets, reduced motion), imagery, trust cues, contact wizard friction, performance (static
      export behind Caddy on OCI)
- [ ] CMS admin (Payload) on a local copy with test data only: how easy it is to add a case study,
      article or testimonial
- [ ] Not covered by automated checks: a real screen reader and real phones, noted for later
- [ ] Each finding with a screenshot, severity, effort and who must act; add to the site audit doc

**Feeds into:** Audit 4/4.

---

## Audit 4/4: roadmap and follow-up tasks for themuhammadusman.com

**Priority:** normal · **Tags:** audit

Starts after Audits 1/4, 2/4 and 3/4.

- [ ] Merge the content and design findings into one ranked list in three batches: code only (quick
      fixes, then bigger changes); needs CMS content; needs owner decisions
- [ ] Within each batch, order by impact for the least effort and note what each item unblocks
- [ ] Owner reviews and approves the roadmap
- [ ] Create the follow-up tasks in the SecondBrain space (one per batch or decision group, each with
      a checklist), linking existing tasks instead of duplicating them
- [ ] Ship the code-only batch, run `npm run build` in both repos and the checks in
      `OCI_DEPLOYMENT.md`, and tick the tasks
