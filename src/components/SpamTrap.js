import React, { forwardRef } from "react"

// Same trap as the contact form: hidden from people and placed outside the <form> so browser
// autofill cannot reach it, while bots that fill every input still do. The CMS keeps a
// submission that fills it, marked as spam, and sends no email.
const SpamTrap = forwardRef((_props, ref) => (
  <div className="quote-honeypot" aria-hidden="true">
    <input
      ref={ref}
      name="hp_trap_7f3k"
      type="text"
      tabIndex="-1"
      autoComplete="off"
      data-lpignore="true"
      data-1p-ignore="true"
    />
  </div>
))

SpamTrap.displayName = "SpamTrap"

export default SpamTrap
