import React, { useEffect, useState } from "react"
import { X } from "lucide-react"
import NewsletterSignup from "./NewsletterSignup"
import { hasSubscribed } from "../utils/forms"
import { trackEvent } from "../utils/analytics"

const DISMISSED_KEY = "newsletter:popupDismissedAt"
const DAY_MS = 24 * 60 * 60 * 1000

const recentlyDismissed = dismissDays => {
  try {
    const at = Number(window.localStorage.getItem(DISMISSED_KEY))
    return Boolean(at) && Date.now() - at < dismissDays * DAY_MS
  } catch (_error) {
    return false
  }
}

// Non-modal card in the corner of an article once the reader is `scrollDepth`% through the text.
// It never takes focus or blocks reading; closing it (button or Escape) hides it for
// `dismissDays`, and anyone who has subscribed on this browser never sees it. It stays away once
// the signup at the end of the article (`inlineRef`) is on screen, so two forms never show.
const NewsletterPopup = ({ newsletter, contentRef, inlineRef }) => {
  const [visible, setVisible] = useState(false)
  const popup = newsletter?.popup

  useEffect(() => {
    if (!popup || hasSubscribed() || recentlyDismissed(popup.dismissDays)) return undefined

    const check = () => {
      const element = contentRef?.current
      if (!element) return
      const inline = inlineRef?.current?.getBoundingClientRect()
      if (inline && inline.top < window.innerHeight) {
        window.removeEventListener("scroll", check)
        return
      }
      const rect = element.getBoundingClientRect()
      const read = (window.innerHeight - rect.top) / Math.max(rect.height, 1)
      if (read * 100 >= popup.scrollDepth) {
        setVisible(true)
        trackEvent("newsletter_popup_shown", { event_category: "newsletter" })
        window.removeEventListener("scroll", check)
      }
    }

    window.addEventListener("scroll", check, { passive: true })
    return () => window.removeEventListener("scroll", check)
  }, [popup, contentRef, inlineRef])

  useEffect(() => {
    if (!visible) return undefined
    const onKey = event => {
      if (event.key === "Escape") dismiss()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  })

  const dismiss = () => {
    setVisible(false)
    trackEvent("newsletter_popup_dismissed", { event_category: "newsletter" })
    try {
      window.localStorage.setItem(DISMISSED_KEY, String(Date.now()))
    } catch (_error) {
      // Storage blocked: it may show again on the next article.
    }
  }

  if (!visible) return null

  return (
    <aside className="newsletter-popup" aria-label={popup.title}>
      <button
        type="button"
        className="newsletter-popup-close"
        onClick={dismiss}
        aria-label="Close"
      >
        <X size={18} aria-hidden="true" />
      </button>
      <NewsletterSignup
        newsletter={newsletter}
        source="popup"
        title={popup.title}
        description={popup.description}
        headingLevel="p"
        compact
      />
    </aside>
  )
}

export default NewsletterPopup
