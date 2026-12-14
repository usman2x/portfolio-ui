import React from "react"
import Head from "next/head"
import { siteMetadata } from "../lib/site"
import { resolveSiteAssetUrl } from "../utils/url"

// 1200×630 brand card for pages without their own preview image, so shared links always get a
// large preview. Source: docs/design/og-default.html.
const DEFAULT_SOCIAL_IMAGE = "/images/og-default.png"

const SEO = ({
  title,
  description = "",
  meta = [],
  lang = "en",
  pathname = "/",
  image = "",
  type = "website",
  canonicalUrl = "",
  noindex = false,
  modifiedTime = "",
  siteSettings,
}) => {
  const metaDescription = description || siteSettings.defaultSeoDescription
  const defaultTitle = siteSettings.defaultSeoTitle
  const baseSiteUrl = siteMetadata.siteUrl || ""
  const resolvedCanonicalUrl =
    canonicalUrl || (baseSiteUrl ? `${baseSiteUrl}${pathname}` : pathname)

  const resolvedImage = resolveSiteAssetUrl(
    baseSiteUrl,
    image || DEFAULT_SOCIAL_IMAGE
  )
  const pageTitle = defaultTitle ? `${title} | ${defaultTitle}` : title

  return (
    <Head>
      <title>{pageTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:type" content={type} />
      {noindex ? <meta name="robots" content="noindex, nofollow" /> : null}
      {/* Also read by the sitemap script for <lastmod>. */}
      {modifiedTime ? (
        <meta property="article:modified_time" content={modifiedTime} />
      ) : null}
      {resolvedImage ? <meta property="og:image" content={resolvedImage} /> : null}
      {resolvedImage ? <meta name="twitter:image" content={resolvedImage} /> : null}
      <meta
        name="twitter:card"
        content={resolvedImage ? "summary_large_image" : "summary"}
      />
      <meta name="twitter:creator" content={siteSettings.name || ""} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={metaDescription} />
      {resolvedCanonicalUrl ? (
        <link rel="canonical" href={resolvedCanonicalUrl} />
      ) : null}
      {meta.map((item, index) => {
        const key = item.name || item.property || index
        return <meta key={key} {...item} />
      })}
    </Head>
  )
}

export default SEO
