# Site audit: themuhammadusman.com (December 2026)

Content and design audit of our own site, for [Audit 2/4 and 3/4](../AUDIT_TASKS.md). The worked
example is Safarekhudi's
[site audit](https://github.com/usman2x/safrekhudi/blob/main/docs/research/site-audit-2026-12.md).
Competitors are chosen in [competitor-selection-2026-12.md](competitor-selection-2026-12.md).

| Phase | Status |
|---|---|
| 1. Competitor review | Competitors chosen 8 December (Mahmoud Zalt, AZdev, tfpdev, Kompella); full review not started |
| 2. Content audit | Not started (waits on phase 1) |
| 3. Design audit | Performance baseline measured 8 December (below); the rest waits on phase 1 |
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

## Content audit

Not started.

## Design audit

Not started beyond the performance baseline above.
