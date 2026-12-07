import React, { useEffect, useState } from "react"
import Link from "next/link"
import Layout from "../components/Layout"
import SEO from "../components/seo"
import NewsletterSignup from "../components/NewsletterSignup"
import { fetchNewsletterSettings, fetchSiteSettings, fetchSystemPages } from "../lib/cms"
import { markSubscribed } from "../utils/forms"

const STATUSES = ["confirmed", "unsubscribed", "invalid"]

// Where the confirm and unsubscribe links in newsletter emails land (?status=…). Without a
// status it is a plain signup page.
const NewsletterPage = ({ newsletter, siteSettings, systemPages }) => {
  const [status, setStatus] = useState(null)

  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("status")
    if (STATUSES.includes(value)) setStatus(value)
    if (value === "confirmed") markSubscribed()
  }, [])

  const copy = newsletter?.statusPage || {}
  const title = status ? copy[`${status}Title`] : newsletter?.title
  const message = status ? copy[`${status}Message`] : newsletter?.description

  return (
    <Layout showBookCall={false} siteSettings={siteSettings}>
      <SEO title={newsletter?.title || "Newsletter"} noindex pathname="/newsletter/" siteSettings={siteSettings} />
      <section className="container page-intro utility-page">
        <h1 className="page-title">{title || "Newsletter"}</h1>
        {message ? <p className="page-description">{message}</p> : null}
        {status === "invalid" || !status ? (
          <div className="newsletter-page-form">
            <NewsletterSignup newsletter={newsletter} source="other" showHeading={false} />
          </div>
        ) : null}
        <div className="page-actions">
          <Link href="/" className="theme-btn-outline">
            {systemPages.homeButtonLabel}
          </Link>
        </div>
      </section>
    </Layout>
  )
}

export const getStaticProps = async () => {
  const [newsletter, siteSettings, systemPages] = await Promise.all([
    fetchNewsletterSettings(),
    fetchSiteSettings(),
    fetchSystemPages(),
  ])
  return { props: { newsletter, siteSettings, systemPages } }
}

export default NewsletterPage
