import React, { useRef } from "react"
import Head from "next/head"
import Link from "next/link"
import Layout from "../../components/Layout"
import SEO from "../../components/seo"
import ShareActions from "../../components/ShareActions"
import ContentNavigation from "../../components/ContentNavigation"
import ReadingProgress from "../../components/ReadingProgress"
import AuthorCard from "../../components/AuthorCard"
import NewsletterSignup from "../../components/NewsletterSignup"
import NewsletterPopup from "../../components/NewsletterPopup"
import { tagArchiveHref } from "../../lib/writings"
import { getAllArticles } from "../../lib/content"
import { siteMetadata } from "../../lib/site"
import { resolveSiteAssetUrl } from "../../utils/url"
import { fetchNewsletterSettings, fetchSiteSettings } from "../../lib/cms"
import { personReference } from "../../lib/structuredData"
import { formatDate } from "../../utils/date"

const BlogPostPage = ({ post, siteSettings, newsletter, previousPost, nextPost }) => {
  const articleRef = useRef(null)
  const contentRef = useRef(null)
  const newsletterRef = useRef(null)
  const title = post.title
  const slug = post.slug
  const date = post.date
  const description = post.description
  const tags = post.tags || []
  const postUrl = siteMetadata.siteUrl
    ? `${siteMetadata.siteUrl}/blog/${slug}/`
    : `/blog/${slug}/`
  const canonicalUrl = post.canonicalUrl || postUrl

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: description || `A detailed article on ${title}`,
    datePublished: date ? new Date(date).toISOString() : undefined,
    dateModified: post.updatedAt
      ? new Date(post.updatedAt).toISOString()
      : undefined,
    author: personReference(siteSettings),
    publisher: personReference(siteSettings),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    image: post.ogImageUrl
      ? [resolveSiteAssetUrl(siteMetadata.siteUrl, post.ogImageUrl)]
      : undefined,
  }

  return (
    <Layout siteSettings={siteSettings}>
      <SEO
        title={post.seoTitle || title}
        description={
          post.seoDescription || description || `A detailed article on ${title}`
        }
        pathname={`/blog/${slug}/`}
        image={post.ogImageUrl || ""}
        type="article"
        canonicalUrl={post.canonicalUrl || null}
        noindex={post.noindex}
        modifiedTime={post.updatedAt || ""}
        siteSettings={siteSettings}
      />
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>
      <ReadingProgress startRef={articleRef} endRef={contentRef} />
      <section className="container blog-post-shell">
        <Link href="/blog/" className="text-link-cta link-underline blog-post-back">
          Back to all articles
        </Link>
        <article ref={articleRef} className="blog-article">
          {post.coverImageUrl ? (
            <img
              src={post.coverImageUrl}
              alt={post.coverImageAlt || title}
              className="blog-cover-image"
              width={post.coverImageWidth || undefined}
              height={post.coverImageHeight || undefined}
              loading="eager"
            />
          ) : null}
          <header className="blog-post-header">
            <h1 className="blog-post-title">{title}</h1>
            {description ? (
              <p className="blog-post-description">{description}</p>
            ) : null}
            <p className="blog-post-meta">
              <span>{formatDate(date, "long")}</span>
              <span>•</span>
              <span>{post.readingTimeMinutes} min read</span>
            </p>
          </header>
          <div className="blog-article-layout">
            <div
              ref={contentRef}
              className="blog-post-content article-prose"
              dangerouslySetInnerHTML={{ __html: post.contentHtml }}
            />
            <aside className="blog-share-rail">
              <p className="blog-detail-label">Share this article</p>
              <ShareActions title={title} pathname={`/blog/${slug}/`} />
            </aside>
          </div>
          {tags.length ? (
            <div className="blog-post-tags">
              {tags.map(tag => (
                <Link
                  key={tag}
                  className="tag-chip"
                  href={tagArchiveHref(tag)}
                >
                  {tag}
                </Link>
              ))}
            </div>
          ) : null}
          <AuthorCard siteSettings={siteSettings} />
          {newsletter ? (
            <section ref={newsletterRef} className="article-newsletter" aria-label={newsletter.title}>
              <NewsletterSignup newsletter={newsletter} source="article" />
            </section>
          ) : null}
          <ContentNavigation
            title="Keep reading"
            previous={previousPost}
            next={nextPost}
            previousHref={previousPost ? `/blog/${previousPost.slug}/` : null}
            nextHref={nextPost ? `/blog/${nextPost.slug}/` : null}
            previousLabel="Previous article"
            nextLabel="Next article"
          />
        </article>
      </section>
      <NewsletterPopup newsletter={newsletter} contentRef={contentRef} inlineRef={newsletterRef} />
    </Layout>
  )
}

export const getStaticPaths = async () => {
  const posts = await getAllArticles()

  return {
    paths: posts
      .filter(post => post.publicationType !== "external")
      .map(post => ({ params: { slug: post.slug } })),
    fallback: false,
  }
}

export const getStaticProps = async ({ params }) => {
  const [posts, siteSettings, newsletter] = await Promise.all([
    getAllArticles(),
    fetchSiteSettings(),
    fetchNewsletterSettings(),
  ])
  const nativePosts = posts.filter(item => item.publicationType !== "external")
  const post = nativePosts.find(item => item.slug === params.slug) || null

  if (!post) {
    return {
      notFound: true,
    }
  }

  const index = nativePosts.findIndex(item => item.slug === post.slug)
  return {
    props: {
      post,
      siteSettings,
      newsletter,
      previousPost:
        index > 0
          ? {
              slug: nativePosts[index - 1].slug,
              title: nativePosts[index - 1].title,
              description: nativePosts[index - 1].description,
            }
          : null,
      nextPost:
        index < nativePosts.length - 1
          ? {
              slug: nativePosts[index + 1].slug,
              title: nativePosts[index + 1].title,
              description: nativePosts[index + 1].description,
            }
          : null,
    },
  }
}

export default BlogPostPage
