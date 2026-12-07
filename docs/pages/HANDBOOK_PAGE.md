# Handbook, Newsletter and Privacy Pages

Lead capture for the post-quantum cryptography handbook, the newsletter landing page and the
privacy page. There are no accounts or logins; the only forms are contact, handbook request and
newsletter. All three pages pass `showBookCall={false}`.

## Handbook: `/handbook/`

1. Page intro: `eyebrow`, `title`, `lead` (**Handbook Page** global)
2. A notice when the visitor arrives from an old download link: `?link=expired|invalid|unavailable`
   shows the matching `linkNotices` text (hairline box outlined in `--brand-primary`)
3. Two columns (one below 760px, form first):
   - Details: optional `cover` image, `audienceTitle` + `audience`, `contentsTitle` + `contents`,
     `authorLine`
   - Form card (hairline, `--bg-card`): work email and name (required), company, role, "What are you
     working on", the readiness-snapshot tick box and, when the Newsletter global is on and
     `form.newsletterLabel` is set, the newsletter tick box (off by default). One primary button,
     then `form.consentText` and a "Privacy" link.
4. Success replaces the form in place (heading takes focus): `success.title`, `success.message`,
   and `success.bookCallLabel` as an outlined button to **Site Settings → Meeting Link**.

The form posts to `POST <CMS>/api/handbook-requests/submit` with the shared spam trap
(`SpamTrap`, the contact form's honeypot). The CMS stores the request, emails the requester a
personal download link and emails the owner every answer. The PDF is never linked from the site:
it is served only by `<CMS>/api/handbook/download/<token>` (see `../portfolio-cms/docs/CONTENT_MODEL.md`).

Analytics: `handbook_request_submit` (`snapshot`, `newsletter`), `handbook_link_notice`.

## Newsletter: `/newsletter/`

Where the confirmation and unsubscribe links in emails land; `noindex`, not in the sitemap.
`?status=confirmed|unsubscribed|invalid` shows the matching **Newsletter → Confirmation pages**
title and message; without a status, or after `invalid`, it shows the signup form. Visiting
`confirmed` marks the browser as subscribed so the article popup stays away.

The signup block (`NewsletterSignup`) posts `{ email, source }` to
`POST <CMS>/api/newsletter/subscribe`; subscription is double opt-in, so the success message asks
the reader to confirm by email. Analytics: `newsletter_subscribe` (source),
`newsletter_popup_shown`, `newsletter_popup_dismissed`.

## Privacy: `/privacy/`

Page intro (`title`, `intro`, optional `lastUpdated`), then each **Privacy Page → Sections** entry
as a heading and paragraphs (a blank line in `body` starts a new paragraph), in the article prose
style, ending with the Site Settings email. Linked from the footer, the handbook form and every
newsletter signup.

## Content

- **Handbook Page**, **Newsletter** and **Privacy Page** globals; their field defaults are the
  launch copy, so the pages render before anything is saved in Payload Admin.
- **Site Settings**: `meetingLink`, `email`.
