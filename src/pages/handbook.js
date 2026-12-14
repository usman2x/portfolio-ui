import React, { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Layout from "../components/Layout"
import SEO from "../components/seo"
import SpamTrap from "../components/SpamTrap"
import { fetchHandbookPage, fetchNewsletterSettings, fetchSiteSettings } from "../lib/cms"
import { postToCms } from "../utils/forms"
import { trackEvent } from "../utils/analytics"
import { toStaticMedia } from "../lib/staticMedia"

const INITIAL_VALUES = {
  email: "",
  name: "",
  company: "",
  role: "",
  working_on: "",
  wants_snapshot: false,
  wants_newsletter: false,
}

const RequiredMark = () => <span aria-hidden="true"> *</span>

// Handbook landing page: what it is and who it is for, then one short form. The CMS emails a
// personal download link, so the PDF is never linked from this page.
const HandbookPage = ({ handbook, newsletterEnabled, siteSettings }) => {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [submission, setSubmission] = useState({ state: "idle", message: "" })
  const [linkNotice, setLinkNotice] = useState("")
  const trapRef = useRef(null)
  const successRef = useRef(null)

  // Old or broken download links land here with ?link=expired|invalid|unavailable.
  useEffect(() => {
    if (!handbook) return
    const reason = new URLSearchParams(window.location.search).get("link")
    const notice = reason && handbook.linkNotices[reason]
    if (notice) {
      setLinkNotice(notice)
      trackEvent("handbook_link_notice", { event_category: "handbook", event_label: reason })
    }
  }, [handbook])

  useEffect(() => {
    if (submission.state === "success") successRef.current?.focus()
  }, [submission.state])

  if (!handbook) {
    return (
      <Layout showBookCall={false} siteSettings={siteSettings}>
        <SEO title="Handbook" noindex pathname="/handbook/" siteSettings={siteSettings} />
      </Layout>
    )
  }

  const { form, success } = handbook
  const update = event => {
    const { name, type, checked, value } = event.target
    setValues(current => ({ ...current, [name]: type === "checkbox" ? checked : value }))
  }

  const submit = async event => {
    event.preventDefault()
    setSubmission({ state: "submitting", message: "" })
    try {
      await postToCms(
        "/api/handbook-requests/submit",
        {
          ...values,
          wants_newsletter: newsletterEnabled && values.wants_newsletter,
          source_url: window.location.href,
          hp_trap_7f3k: trapRef.current?.value || "",
        },
        form.errorMessage
      )
      trackEvent("handbook_request_submit", {
        event_category: "handbook",
        event_label: values.wants_snapshot ? "snapshot" : "no_snapshot",
        snapshot: values.wants_snapshot,
        newsletter: newsletterEnabled && values.wants_newsletter,
      })
      setSubmission({ state: "success", message: "" })
    } catch (error) {
      setSubmission({
        state: "error",
        message: error instanceof Error ? error.message : form.errorMessage,
      })
    }
  }

  const showNewsletter = newsletterEnabled && form.newsletterLabel

  return (
    <Layout showBookCall={false} siteSettings={siteSettings}>
      <SEO
        title={handbook.seoTitle}
        description={handbook.seoDescription}
        pathname="/handbook/"
        image={handbook.coverUrl || ""}
        siteSettings={siteSettings}
      />
      <section className="container interior-page handbook-page">
        <header className="page-intro">
          {handbook.eyebrow ? <p className="section-eyebrow">{handbook.eyebrow}</p> : null}
          <h1 className="page-title">{handbook.title}</h1>
          <p className="page-description">{handbook.lead}</p>
        </header>

        {linkNotice ? (
          <p className="handbook-notice" role="status">
            {linkNotice}
          </p>
        ) : null}

        <div className="handbook-layout">
          <div className="handbook-details">
            {handbook.coverUrl ? (
              <img
                src={handbook.coverUrl}
                alt={handbook.coverAlt || ""}
                className="handbook-cover"
                width={handbook.coverWidth || undefined}
                height={handbook.coverHeight || undefined}
              />
            ) : null}
            {handbook.audience.length ? (
              <section aria-labelledby="handbook-audience">
                <h2 id="handbook-audience" className="handbook-subtitle">
                  {handbook.audienceTitle}
                </h2>
                <ul className="handbook-list">
                  {handbook.audience.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ) : null}
            {handbook.contents.length ? (
              <section aria-labelledby="handbook-contents">
                <h2 id="handbook-contents" className="handbook-subtitle">
                  {handbook.contentsTitle}
                </h2>
                <ul className="handbook-list">
                  {handbook.contents.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ) : null}
            {handbook.authorLine ? <p className="handbook-author">{handbook.authorLine}</p> : null}
          </div>

          <section className="handbook-form-card" aria-labelledby="handbook-form-title">
            {submission.state === "success" ? (
              <div className="handbook-success">
                <h2 id="handbook-form-title" ref={successRef} tabIndex="-1">
                  {success.title}
                </h2>
                <p>{success.message}</p>
                {siteSettings.meetingLink && success.bookCallLabel ? (
                  <>
                    {success.bookCallText ? <p>{success.bookCallText}</p> : null}
                    <a
                      href={siteSettings.meetingLink}
                      className="theme-btn-outline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {success.bookCallLabel}
                    </a>
                  </>
                ) : null}
              </div>
            ) : (
              <>
                <h2 id="handbook-form-title">{form.title}</h2>
                {form.description ? <p className="handbook-form-description">{form.description}</p> : null}
                <SpamTrap ref={trapRef} />
                <form className="handbook-form" onSubmit={submit}>
                  <div className="quote-field">
                    <label className="contact-form-label" htmlFor="handbook-email">
                      {form.emailLabel}
                      <RequiredMark />
                    </label>
                    <input
                      id="handbook-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      className="contact-form-input"
                      value={values.email}
                      onChange={update}
                    />
                  </div>
                  <div className="quote-field">
                    <label className="contact-form-label" htmlFor="handbook-name">
                      {form.nameLabel}
                      <RequiredMark />
                    </label>
                    <input
                      id="handbook-name"
                      name="name"
                      required
                      autoComplete="name"
                      className="contact-form-input"
                      value={values.name}
                      onChange={update}
                    />
                  </div>
                  <div className="quote-grid">
                    <div className="quote-field">
                      <label className="contact-form-label" htmlFor="handbook-company">
                        {form.companyLabel}
                      </label>
                      <input
                        id="handbook-company"
                        name="company"
                        autoComplete="organization"
                        className="contact-form-input"
                        value={values.company}
                        onChange={update}
                      />
                    </div>
                    <div className="quote-field">
                      <label className="contact-form-label" htmlFor="handbook-role">
                        {form.roleLabel}
                      </label>
                      <input
                        id="handbook-role"
                        name="role"
                        autoComplete="organization-title"
                        className="contact-form-input"
                        value={values.role}
                        onChange={update}
                      />
                    </div>
                  </div>
                  <div className="quote-field">
                    <label className="contact-form-label" htmlFor="handbook-working-on">
                      {form.workingOnLabel}
                    </label>
                    <textarea
                      id="handbook-working-on"
                      name="working_on"
                      rows={3}
                      className="contact-form-input"
                      value={values.working_on}
                      onChange={update}
                    />
                  </div>
                  <label className="handbook-check">
                    <input
                      type="checkbox"
                      name="wants_snapshot"
                      checked={values.wants_snapshot}
                      onChange={update}
                    />
                    <span>{form.snapshotLabel}</span>
                  </label>
                  {showNewsletter ? (
                    <label className="handbook-check">
                      <input
                        type="checkbox"
                        name="wants_newsletter"
                        checked={values.wants_newsletter}
                        onChange={update}
                      />
                      <span>{form.newsletterLabel}</span>
                    </label>
                  ) : null}
                  {submission.state === "error" ? (
                    <p className="quote-form-status quote-form-status-error" role="alert">
                      {submission.message}
                    </p>
                  ) : null}
                  <button
                    type="submit"
                    className="theme-btn-primary handbook-submit"
                    disabled={submission.state === "submitting"}
                  >
                    {submission.state === "submitting" ? form.submittingLabel : form.submitLabel}
                  </button>
                  <p className="handbook-consent">
                    {form.consentText}{" "}
                    <Link href="/privacy/" className="link-underline">
                      Privacy
                    </Link>
                  </p>
                </form>
              </>
            )}
          </section>
        </div>
      </section>
    </Layout>
  )
}

export const getStaticProps = async () => {
  const [handbook, newsletter, siteSettings] = await Promise.all([
    fetchHandbookPage(),
    fetchNewsletterSettings(),
    fetchSiteSettings(),
  ])
  const coverUrl = handbook ? await toStaticMedia(handbook.coverUrl) : null
  return {
    props: {
      handbook: handbook && { ...handbook, coverUrl },
      newsletterEnabled: Boolean(newsletter),
      siteSettings,
    },
  }
}

export default HandbookPage
