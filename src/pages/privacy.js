import React from "react"
import Layout from "../components/Layout"
import SEO from "../components/seo"
import { fetchPrivacyPage, fetchSiteSettings } from "../lib/cms"
import { formatDate } from "../utils/date"

const PrivacyPage = ({ privacy, siteSettings }) => (
  <Layout showBookCall={false} siteSettings={siteSettings}>
    <SEO
      title={privacy?.seoTitle || "Privacy"}
      description={privacy?.seoDescription}
      pathname="/privacy/"
      noindex={!privacy}
      siteSettings={siteSettings}
    />
    {privacy ? (
      <section className="container interior-page privacy-page">
        <header className="page-intro">
          <h1 className="page-title">{privacy.title}</h1>
          {privacy.intro ? <p className="page-description">{privacy.intro}</p> : null}
          {privacy.lastUpdated ? (
            <p className="privacy-updated">Last updated {formatDate(privacy.lastUpdated, "long")}</p>
          ) : null}
        </header>
        <div className="privacy-sections article-prose">
          {privacy.sections.map(section => (
            <section key={section.id}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map(text => (
                <p key={text}>{text}</p>
              ))}
            </section>
          ))}
          {siteSettings.email ? (
            <p>
              Contact: <a href={`mailto:${siteSettings.email}`}>{siteSettings.email}</a>
            </p>
          ) : null}
        </div>
      </section>
    ) : null}
  </Layout>
)

export const getStaticProps = async () => {
  const [privacy, siteSettings] = await Promise.all([fetchPrivacyPage(), fetchSiteSettings()])
  return { props: { privacy, siteSettings } }
}

export default PrivacyPage
