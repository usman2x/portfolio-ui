import React, { useEffect, useMemo, useRef, useState } from "react"
import Layout from "../components/Layout"
import SEO from "../components/seo"
import { fetchQuotePage, fetchSiteSettings } from "../lib/cms"

const INITIAL_VALUES = {
  intent: "",
  work_type: "",
  timeline: "",
  budget: "",
  context: "",
  wants_reply: false,
  name: "",
  email: "",
  phone: "",
  company: "",
  preferred_contact: "Email",
}

const INTENT_COPY = {
  Feedback: "Share a thought, suggestion, or something I could improve.",
  "Project or services":
    "Tell me about a product, platform, or engineering need.",
  Consultancy: "Start a focused advisory or technical review conversation.",
  "General message": "For introductions, questions, and everything else.",
}

const RequiredMark = () => <span aria-hidden="true"> *</span>

// Shown under its field and linked with aria-describedby, so it is read when focus moves there.
const FieldError = ({ id, message }) =>
  message ? (
    <p id={`${id}-error`} className="quote-field-error">
      {message}
    </p>
  ) : null

// Fields are checked in this order, so focus goes to the first problem on screen.
const FIELD_ORDER = [
  "intent",
  "work_type",
  "timeline",
  "budget",
  "context",
  "name",
  "preferred_contact",
  "phone",
  "email",
]

const ContactPage = ({ quotePage, siteSettings }) => {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [stepIndex, setStepIndex] = useState(0)
  const [submission, setSubmission] = useState({ state: "idle", message: "" })
  const [errors, setErrors] = useState({})
  const panelRef = useRef(null)
  const trapRef = useRef(null)
  const cmsUrl = (
    process.env.NEXT_PUBLIC_CMS_URL || "http://localhost:3001"
  ).replace(/\/$/, "")
  const isCommercial =
    values.intent === "Project or services" || values.intent === "Consultancy"
  const needsReply = isCommercial || values.wants_reply

  const steps = useMemo(() => {
    const nextSteps = [
      { id: "intent", label: "Intent", title: "What brings you here?" },
    ]
    if (isCommercial)
      nextSteps.push({
        id: "details",
        label: "Details",
        title: "A little about the engagement",
      })
    nextSteps.push(
      {
        id: "message",
        label: "Message",
        title: isCommercial
          ? "What should I know?"
          : "What would you like to share?",
      },
      {
        id: "contact",
        label: "Contact",
        title: isCommercial
          ? "How should I reach you?"
          : "Would you like a reply?",
      },
      { id: "review", label: "Review", title: "Review and send" }
    )
    return nextSteps
  }, [isCommercial])

  const currentStep = steps[Math.min(stepIndex, steps.length - 1)]
  const intentOptions = quotePage.helpTypes?.length
    ? quotePage.helpTypes
    : Object.keys(INTENT_COPY).map(value => ({ label: value, value }))

  // Service cards on the homepage link here with ?intent=<help type>; preselect it.
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("intent")
    if (!requested) return
    const match = intentOptions.find(option => option.value === requested)
    if (match) setValues(current => ({ ...current, intent: match.value }))
    // Runs once on load; intentOptions comes from static props.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const updateValue = event => {
    const { name, type, checked, value } = event.target
    setValues(current =>
      name === "intent"
        ? {
            ...current,
            intent: value,
            work_type: "",
            timeline: "",
            budget: "",
          }
        : {
            ...current,
            [name]: type === "checkbox" ? checked : value,
          }
    )
    setErrors(current => {
      if (name === "intent") return {}
      if (!current[name]) return current
      const { [name]: _cleared, ...rest } = current
      return rest
    })
  }

  // Props that tie a field to its error message.
  const errorProps = name =>
    errors[name]
      ? { "aria-invalid": "true", "aria-describedby": `${name}-error` }
      : {}

  const focusPanel = () => window.setTimeout(() => panelRef.current?.focus(), 0)

  // Every problem on the current step at once, keyed by field name.
  const validateStep = () => {
    const found = {}
    if (currentStep.id === "intent" && !values.intent)
      found.intent = "Choose what you would like to contact me about."
    if (currentStep.id === "details") {
      if (!values.work_type) found.work_type = "Choose an engagement type."
      if (!values.timeline) found.timeline = "Choose a timeline."
      if (!values.budget) found.budget = "Choose a budget range."
    }
    if (currentStep.id === "message" && values.context.trim().length < 10)
      found.context = "Please add at least 10 characters so I have enough context."
    if (currentStep.id === "contact" && needsReply) {
      if (!values.name.trim())
        found.name = "Add your name so I know how to address you."
      if (!values.preferred_contact)
        found.preferred_contact = "Choose how you would prefer me to respond."
      if (
        values.preferred_contact === "WhatsApp" &&
        !/^\+?[\d\s().-]{7,30}$/.test(values.phone)
      )
        found.phone =
          "Enter a valid WhatsApp phone number, including the country code."
      if (
        values.preferred_contact !== "WhatsApp" &&
        !/^\S+@\S+\.\S+$/.test(values.email)
      )
        found.email = "Enter a valid email address so I can reply."
    }
    return found
  }

  // Focus the first invalid field and centre it, so the sticky action bar on phones can't
  // cover it or its message.
  const focusFirstError = found => {
    const first = FIELD_ORDER.find(name => found[name])
    if (!first) return
    window.setTimeout(() => {
      const field =
        first === "intent"
          ? document.querySelector('input[name="intent"]')
          : document.getElementById(first)
      if (!field) return
      field.focus({ preventScroll: true })
      field.scrollIntoView({ block: "center" })
    }, 0)
  }

  const goNext = () => {
    const found = validateStep()
    setErrors(found)
    if (Object.keys(found).length) {
      focusFirstError(found)
      return
    }
    setStepIndex(index => Math.min(index + 1, steps.length - 1))
    focusPanel()
  }

  const goBack = () => {
    setErrors({})
    setStepIndex(index => Math.max(index - 1, 0))
    focusPanel()
  }

  const submitContact = async event => {
    event.preventDefault()

    if (currentStep.id !== "review") {
      goNext()
      return
    }

    setSubmission({ state: "submitting", message: quotePage.submittingLabel })
    setErrors({})

    try {
      const response = await fetch(`${cmsUrl}/api/quote-requests/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          name: needsReply ? values.name : "",
          email: needsReply ? values.email : "",
          phone: needsReply ? values.phone : "",
          company: isCommercial ? values.company : "",
          preferred_contact: needsReply ? values.preferred_contact : "",
          help_type: values.intent,
          wants_reply: needsReply,
          source_url: window.location.href,
          hp_trap_7f3k: trapRef.current?.value || "",
        }),
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok)
        throw new Error(result.message || quotePage.errorMessage)
      setValues(INITIAL_VALUES)
      setStepIndex(0)
      setSubmission({ state: "success", message: quotePage.successMessage })
    } catch (error) {
      setSubmission({
        state: "error",
        message:
          error instanceof Error ? error.message : quotePage.errorMessage,
      })
    }
  }

  const startAgain = () => {
    setValues(INITIAL_VALUES)
    setStepIndex(0)
    setSubmission({ state: "idle", message: "" })
  }

  return (
    <Layout showBookCall={false} siteSettings={siteSettings}>
      <SEO
        title={quotePage.seoTitle}
        description={quotePage.seoDescription}
        pathname="/contact/"
        siteSettings={siteSettings}
      />
      <section className="container interior-page quote-page-shell">
        <section className="interior-section page-intro quote-intro">
          <h1 className="page-title">{quotePage.title}</h1>
          <p className="page-description">{quotePage.description}</p>
        </section>

        <div className="quote-layout contact-wizard-layout">

          <section
            className="quote-form-section contact-wizard"
            aria-labelledby="contact-form-heading"
          >
            {submission.state === "success" ? (
              <div className="quote-success" role="status" aria-live="polite">
                <span className="quote-success-icon" aria-hidden="true">
                  ✓
                </span>
                <p className="quote-form-step">{quotePage.successEyebrow}</p>
                <h2 id="contact-form-heading">{quotePage.successTitle}</h2>
                <p>{submission.message}</p>
                <button
                  type="button"
                  className="theme-btn-outline theme-btn-sm"
                  onClick={startAgain}
                >
                  {quotePage.sendAnotherLabel}
                </button>
              </div>
            ) : (
              <>
              {/* Spam trap, hidden from people and outside the <form>: browser autofill fills
                  fields per form, so it cannot reach this one, while bots that fill every input
                  still do. Its name must not look like a contact field (fax, phone, website).
                  The CMS keeps a request that fills it, marked as spam. */}
              <div className="quote-honeypot" aria-hidden="true">
                <input
                  ref={trapRef}
                  name="hp_trap_7f3k"
                  type="text"
                  tabIndex="-1"
                  autoComplete="off"
                  data-lpignore="true"
                  data-1p-ignore="true"
                />
              </div>
              {/* noValidate: the wizard shows its own messages per field; `required` stays for
                  assistive technology. */}
              <form className="quote-form" onSubmit={submitContact} noValidate>
                <div className="wizard-progress-mobile" aria-hidden="true">
                  <span
                    style={{
                      transform: `scaleX(${(stepIndex + 1) / steps.length})`,
                    }}
                  />
                </div>
                <div className="quote-form-header wizard-form-header">
                  <div>
                    <p className="quote-form-step">
                      Step {stepIndex + 1} of {steps.length} ·{" "}
                      {currentStep.label}
                    </p>
                    <h2 id="contact-form-heading" ref={panelRef} tabIndex="-1">
                      {currentStep.title}
                    </h2>
                  </div>
                  <p>
                    {currentStep.id === "contact" && !needsReply
                      ? "Optional details"
                      : "One step at a time"}
                  </p>
                </div>

                <div className="wizard-panel" key={currentStep.id}>
                  {currentStep.id === "intent" && (
                    <fieldset
                      className="quote-fieldset"
                      aria-describedby={errors.intent ? "intent-error" : undefined}
                    >
                      <legend className="sr-only">Choose your intent</legend>
                      <p className="wizard-guidance">
                        I’ll only ask questions that fit your choice.
                      </p>
                      <div className="intent-options">
                        {intentOptions.map(option => (
                          <label
                            key={option.value}
                            className={`intent-option ${
                              values.intent === option.value
                                ? "is-selected"
                                : ""
                            }`}
                          >
                            <input
                              type="radio"
                              name="intent"
                              value={option.value}
                              checked={values.intent === option.value}
                              onChange={updateValue}
                              required
                              aria-invalid={errors.intent ? "true" : undefined}
                            />
                            <span>
                              <strong>{option.label}</strong>
                              <small>
                                {INTENT_COPY[option.value] ||
                                  "Start with a short message and choose whether you need a reply."}
                              </small>
                            </span>
                          </label>
                        ))}
                      </div>
                      <FieldError id="intent" message={errors.intent} />
                    </fieldset>
                  )}

                  {currentStep.id === "details" && (
                    <fieldset className="quote-fieldset">
                      <legend className="sr-only">Engagement details</legend>
                      <p className="wizard-guidance">
                        Rough answers are fine. They help me suggest a useful
                        next step.
                      </p>
                      <div className="quote-grid">
                        {[
                          [
                            "work_type",
                            quotePage.workTypeLabel,
                            quotePage.workTypes,
                          ],
                          [
                            "timeline",
                            quotePage.timelineLabel,
                            quotePage.timelines,
                          ],
                          ["budget", quotePage.budgetLabel, quotePage.budgets],
                        ].map(([name, label, options]) => (
                          <div
                            className={`quote-field ${
                              name === "work_type" ? "quote-field-wide" : ""
                            }`}
                            key={name}
                          >
                            <label
                              className="contact-form-label"
                              htmlFor={name}
                            >
                              {label}
                              <RequiredMark />
                            </label>
                            <select
                              id={name}
                              name={name}
                              className="contact-form-input"
                              value={values[name]}
                              onChange={updateValue}
                              required
                              {...errorProps(name)}
                            >
                              <option value="">
                                {quotePage.selectPlaceholder}
                              </option>
                              {options.map(option => (
                                <option key={option.value} value={option.value}>
                                  {option.label}
                                </option>
                              ))}
                            </select>
                            <FieldError id={name} message={errors[name]} />
                          </div>
                        ))}
                      </div>
                    </fieldset>
                  )}

                  {currentStep.id === "message" && (
                    <fieldset className="quote-fieldset">
                      <legend className="sr-only">Your message</legend>
                      <div className="quote-field">
                        <label className="contact-form-label" htmlFor="context">
                          {isCommercial
                            ? quotePage.contextLabel
                            : "Your message"}
                          <RequiredMark />
                        </label>
                        <textarea
                          id="context"
                          name="context"
                          rows="7"
                          className="contact-form-input"
                          value={values.context}
                          onChange={updateValue}
                          placeholder={
                            isCommercial
                              ? quotePage.contextPlaceholder
                              : "Share your feedback, question, or note here."
                          }
                          maxLength="5000"
                          required
                          {...errorProps("context")}
                        />
                        <FieldError id="context" message={errors.context} />
                        <span className="quote-field-help">
                          {isCommercial
                            ? quotePage.contextHelp
                            : "A short message is perfectly fine."}{" "}
                          {values.context.length}/5000
                        </span>
                      </div>
                    </fieldset>
                  )}

                  {currentStep.id === "contact" && (
                    <fieldset className="quote-fieldset">
                      <legend className="sr-only">Contact details</legend>
                      {!isCommercial && (
                        <label
                          className={`reply-choice ${
                            values.wants_reply ? "is-selected" : ""
                          }`}
                        >
                          <input
                            type="checkbox"
                            name="wants_reply"
                            checked={values.wants_reply}
                            onChange={updateValue}
                          />
                          <span>
                            <strong>I’d like a reply</strong>
                            <small>
                              Leave this unchecked to send your message
                              anonymously.
                            </small>
                          </span>
                        </label>
                      )}
                      {needsReply ? (
                        <div className="quote-grid quote-contact-grid">
                          <div className="quote-field">
                            <label
                              className="contact-form-label"
                              htmlFor="name"
                            >
                              {quotePage.nameLabel}
                              <RequiredMark />
                            </label>
                            <input
                              id="name"
                              name="name"
                              className="contact-form-input"
                              value={values.name}
                              onChange={updateValue}
                              placeholder={quotePage.namePlaceholder}
                              autoComplete="name"
                              required
                              {...errorProps("name")}
                            />
                            <FieldError id="name" message={errors.name} />
                          </div>
                          <div className="quote-field">
                            <label
                              className="contact-form-label"
                              htmlFor="preferred_contact"
                            >
                              {quotePage.preferredContactLabel}
                              <RequiredMark />
                            </label>
                            <select
                              id="preferred_contact"
                              name="preferred_contact"
                              className="contact-form-input"
                              value={values.preferred_contact}
                              onChange={updateValue}
                              required
                              {...errorProps("preferred_contact")}
                            >
                              {quotePage.contactMethods.map(option => (
                                <option key={option.value} value={option.value}>
                                  {option.label}
                                </option>
                              ))}
                            </select>
                            <FieldError
                              id="preferred_contact"
                              message={errors.preferred_contact}
                            />
                          </div>
                          {values.preferred_contact === "WhatsApp" ? (
                            <div className="quote-field">
                              <label
                                className="contact-form-label"
                                htmlFor="phone"
                              >
                                WhatsApp number
                                <RequiredMark />
                              </label>
                              <input
                                id="phone"
                                name="phone"
                                type="tel"
                                className="contact-form-input"
                                value={values.phone}
                                onChange={updateValue}
                                placeholder="+92 300 1234567"
                                autoComplete="tel"
                                required
                                {...errorProps("phone")}
                              />
                              <FieldError id="phone" message={errors.phone} />
                            </div>
                          ) : (
                            <div className="quote-field">
                              <label
                                className="contact-form-label"
                                htmlFor="email"
                              >
                                {quotePage.emailLabel}
                                <RequiredMark />
                              </label>
                              <input
                                id="email"
                                name="email"
                                type="email"
                                className="contact-form-input"
                                value={values.email}
                                onChange={updateValue}
                                placeholder={quotePage.emailPlaceholder}
                                autoComplete="email"
                                required
                                {...errorProps("email")}
                              />
                              <FieldError id="email" message={errors.email} />
                            </div>
                          )}
                          {isCommercial && (
                            <div className="quote-field">
                              <label
                                className="contact-form-label"
                                htmlFor="company"
                              >
                                {quotePage.companyLabel}
                              </label>
                              <input
                                id="company"
                                name="company"
                                className="contact-form-input"
                                value={values.company}
                                onChange={updateValue}
                                placeholder={quotePage.companyPlaceholder}
                                autoComplete="organization"
                              />
                            </div>
                          )}
                        </div>
                      ) : (
                        <p className="anonymous-note">
                          No personal details are needed. Your message will be
                          submitted without contact details.
                        </p>
                      )}
                    </fieldset>
                  )}

                  {currentStep.id === "review" && (
                    <div className="wizard-review">
                      <p className="wizard-guidance">
                        Check the essentials before sending. Use Back if you
                        want to change anything.
                      </p>
                      <dl>
                        <div>
                          <dt>Intent</dt>
                          <dd>{values.intent}</dd>
                        </div>
                        {isCommercial && (
                          <>
                            <div>
                              <dt>Engagement</dt>
                              <dd>{values.work_type}</dd>
                            </div>
                            <div>
                              <dt>Timing</dt>
                              <dd>{values.timeline}</dd>
                            </div>
                            <div>
                              <dt>Budget</dt>
                              <dd>{values.budget}</dd>
                            </div>
                          </>
                        )}
                        <div>
                          <dt>Message</dt>
                          <dd>{values.context}</dd>
                        </div>
                        <div>
                          <dt>Reply</dt>
                          <dd>
                            {needsReply
                              ? `${values.name} · ${
                                  values.preferred_contact === "WhatsApp"
                                    ? values.phone
                                    : values.email
                                } · ${values.preferred_contact}`
                              : "No reply requested"}
                          </dd>
                        </div>
                      </dl>
                      <p className="quote-privacy-note">
                        {quotePage.privacyNote}
                      </p>
                    </div>
                  )}
                </div>

                {submission.state === "error" && (
                  <p
                    className="quote-form-status quote-form-status-error"
                    role="alert"
                  >
                    {submission.message}
                  </p>
                )}

                <div className="wizard-actions">
                  {stepIndex > 0 && (
                    <button
                      type="button"
                      className="theme-btn-outline"
                      onClick={goBack}
                    >
                      Back
                    </button>
                  )}
                  {/* Distinct keys: without them React reuses the clicked Continue button and
                      turns it into the submit button during the click, which sends the form
                      instead of stopping on Review. */}
                  {currentStep.id === "review" ? (
                    <button
                      key="submit"
                      type="submit"
                      className="theme-btn-primary quote-submit-btn"
                      disabled={submission.state === "submitting"}
                    >
                      {submission.state === "submitting"
                        ? quotePage.submittingLabel
                        : quotePage.submitLabel}
                    </button>
                  ) : (
                    <button
                      key="continue"
                      type="button"
                      className="theme-btn-primary"
                      onClick={goNext}
                    >
                      Continue <span className="btn-arrow" aria-hidden="true">→</span>
                    </button>
                  )}
                </div>
              </form>
              </>
            )}
          </section>

          {/* After the form in the DOM, so on phones (where it sits below the form) Tab reaches
              the form first; the desktop grid puts it in the left column. */}
          <aside className="quote-aside" aria-label="Form progress">
            <div className="quote-aside-card">
              <p className="quote-aside-kicker">Your path</p>
              <ol className="wizard-progress-list">
                {steps.map((step, index) => (
                  <li
                    key={step.id}
                    className={
                      index === stepIndex
                        ? "is-current"
                        : index < stepIndex
                        ? "is-complete"
                        : ""
                    }
                    aria-current={index === stepIndex ? "step" : undefined}
                  >
                    <span>{index < stepIndex ? "✓" : index + 1}</span>
                    <div>
                      <strong>{step.label}</strong>
                      <small>
                        {index === stepIndex
                          ? step.title
                          : index < stepIndex
                          ? "Complete"
                          : "Up next"}
                      </small>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="quote-response-note">{quotePage.responseNote}</p>
            </div>
            <div className="quote-alternatives">
              <p className="quote-aside-kicker">
                {quotePage.alternativesTitle}
              </p>
              <a
                href={siteSettings.meetingLink}
                className="text-link-cta link-underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                {quotePage.callLabel}
              </a>
              <a
                href={`mailto:${siteSettings.email}`}
                className="text-link-cta link-underline"
              >
                {quotePage.emailLinkLabel}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </Layout>
  )
}

export const getStaticProps = async () => {
  const [quotePage, siteSettings] = await Promise.all([
    fetchQuotePage(),
    fetchSiteSettings(),
  ])
  return { props: { quotePage, siteSettings } }
}

export default ContactPage
