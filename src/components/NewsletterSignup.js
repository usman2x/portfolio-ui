import React, { useId, useRef, useState } from "react"
import Link from "next/link"
import SpamTrap from "./SpamTrap"
import { markSubscribed, postToCms } from "../utils/forms"
import { trackEvent } from "../utils/analytics"

// One email field and a button. `source` records where the signup happened (home, article,
// popup); `compact` drops the description for the popup. Hidden when the CMS disables it.
const NewsletterSignup = ({
  newsletter,
  source,
  title,
  description,
  compact = false,
  headingLevel = "h2",
  showHeading = true,
  onSubscribed,
}) => {
  const [email, setEmail] = useState("")
  const [state, setState] = useState({ status: "idle", message: "" })
  const trapRef = useRef(null)
  const id = useId()
  if (!newsletter) return null

  const Heading = headingLevel
  const submit = async event => {
    event.preventDefault()
    setState({ status: "submitting", message: "" })
    try {
      await postToCms(
        "/api/newsletter/subscribe",
        {
          email,
          source,
          source_url: window.location.href,
          hp_trap_7f3k: trapRef.current?.value || "",
        },
        newsletter.errorMessage
      )
      markSubscribed()
      trackEvent("newsletter_subscribe", { event_category: "newsletter", event_label: source })
      setState({ status: "success", message: newsletter.successMessage })
      onSubscribed?.()
    } catch (error) {
      setState({
        status: "error",
        message: error instanceof Error ? error.message : newsletter.errorMessage,
      })
    }
  }

  const headingText = title || newsletter.title
  const descriptionText = description ?? newsletter.description

  return (
    <div className={`newsletter-signup${compact ? " is-compact" : ""}`}>
      {showHeading ? (
        <Heading id={`${id}-title`} className="newsletter-title">
          {headingText}
        </Heading>
      ) : null}
      {showHeading && descriptionText ? (
        <p className="newsletter-description">{descriptionText}</p>
      ) : null}
      {state.status === "success" ? (
        <p className="newsletter-status" role="status">
          {state.message}
        </p>
      ) : (
        <>
          <SpamTrap ref={trapRef} />
          <form
            className="newsletter-form"
            onSubmit={submit}
            aria-labelledby={showHeading ? `${id}-title` : undefined}
            aria-label={showHeading ? undefined : headingText}
          >
            <label className="sr-only" htmlFor={`${id}-email`}>
              {newsletter.emailLabel}
            </label>
            <input
              id={`${id}-email`}
              type="email"
              name="email"
              required
              autoComplete="email"
              inputMode="email"
              className="contact-form-input newsletter-input"
              placeholder={newsletter.emailLabel}
              value={email}
              onChange={event => setEmail(event.target.value)}
            />
            <button
              type="submit"
              className="theme-btn-outline newsletter-button"
              disabled={state.status === "submitting"}
            >
              {state.status === "submitting" ? newsletter.submittingLabel : newsletter.buttonLabel}
            </button>
          </form>
          {state.status === "error" ? (
            <p className="quote-form-status quote-form-status-error" role="alert">
              {state.message}
            </p>
          ) : null}
          <p className="newsletter-privacy">
            <Link href="/privacy/" className="link-underline">
              Privacy
            </Link>
          </p>
        </>
      )}
    </div>
  )
}

export default NewsletterSignup
