import React, { useEffect } from "react"
import Head from "next/head"
import Script from "next/script"
import { IBM_Plex_Mono, Inter, Newsreader } from "next/font/google"
import "../styles/global.css"
import {
  applyStoredTheme,
  getSystemTheme,
  setTheme,
  THEME_KEY,
} from "../utils/theme"

// Self-hosted at build time by next/font; exposed as CSS variables for the type roles in global.css.
// Only the faces the first screen uses are preloaded (Inter, upright Newsreader, and the small
// mono used for dates and labels). Preloading the italic too made the largest text wait behind
// ~300 KiB of fonts on phones (audit P1).
const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal"],
  axes: ["opsz"],
  variable: "--font-serif",
  display: "swap",
})
// Italic serif is only used by testimonial quotes, far below the fold.
const serifItalic = Newsreader({
  subsets: ["latin"],
  style: ["italic"],
  axes: ["opsz"],
  variable: "--font-serif-italic",
  display: "swap",
  preload: false,
})
const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono-face",
  display: "swap",
})

const App = ({ Component, pageProps }) => {
  const gaTrackingId =
    process.env.NEXT_PUBLIC_GA_TRACKING_ID || process.env.GA_TRACKING_ID || ""

  useEffect(() => {
    applyStoredTheme()
    window.setTheme = setTheme

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")
    const followSystemTheme = () => {
      if (!localStorage.getItem(THEME_KEY)) {
        setTheme(getSystemTheme(), { persist: false })
      }
    }
    mediaQuery.addEventListener("change", followSystemTheme)
    return () => mediaQuery.removeEventListener("change", followSystemTheme)
  }, [])

  return (
    <>
      <Head>
        {/* Replaces Next's default (width only). */}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      {gaTrackingId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaTrackingId}`}
            strategy="lazyOnload"
          />
          {/* lazyOnload: analytics waits until the page is idle, so its ~180 KiB never competes
              with first render (audit P2). Events queue in dataLayer until it arrives. */}
          <Script id="google-analytics" strategy="lazyOnload">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaTrackingId}', {
                anonymize_ip: true,
                respect_dnt: true
              });
            `}
          </Script>
        </>
      ) : null}
      <div
        className={`font-root ${serif.variable} ${serifItalic.variable} ${sans.variable} ${mono.variable}`}
      >
        <Component {...pageProps} />
      </div>
    </>
  )
}

export default App
