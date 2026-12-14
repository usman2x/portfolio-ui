import React, { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/router"
import ThemeToggle from "./ThemeToggle"
import { withBasePath } from "../lib/site"

const Header = ({ siteSettings }) => {
  const router = useRouter()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navigationRef = useRef(null)
  const toggleRef = useRef(null)

  useEffect(() => {
    if (!isMenuOpen) return undefined

    const handleKeyDown = event => {
      if (event.key === "Escape") {
        setIsMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    const handlePointerDown = event => {
      if (!navigationRef.current?.contains(event.target)) setIsMenuOpen(false)
    }

    // Tabbing past the last link closes the menu, so it doesn't stay open over the page.
    const handleFocusIn = event => {
      if (!navigationRef.current?.contains(event.target)) setIsMenuOpen(false)
    }

    document.addEventListener("keydown", handleKeyDown)
    document.addEventListener("pointerdown", handlePointerDown)
    document.addEventListener("focusin", handleFocusIn)
    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("focusin", handleFocusIn)
    }
  }, [isMenuOpen])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  const getNavClassName = path => {
    const normalizedPath = path.replace(/\/$/, "")
    const isActive =
      router.pathname === normalizedPath ||
      router.pathname.startsWith(`${normalizedPath}/`)

    return [
      "site-nav-link !text-[var(--text-main)] hover:!text-[var(--brand-primary)] focus:!text-[var(--brand-primary)]",
      isActive ? "site-nav-link-active" : "",
    ]
      .filter(Boolean)
      .join(" ")
  }

  return (
    <header className="header">
      <div className="container header-shell">
        <Link href="/" className="logo-link" onClick={closeMenu}>
          {siteSettings.logoUrl ? (
            <img
              className="site-logo-image"
              src={
                siteSettings.logoUrl.startsWith("http")
                  ? siteSettings.logoUrl
                  : withBasePath(siteSettings.logoUrl)
              }
              // The visible name follows, so the image is decorative (audit A1).
              alt=""
              width="44"
              height="44"
              decoding="async"
            />
          ) : null}
          <span className="logo-copy">
            <span className="logo">{siteSettings.name}</span>
          </span>
        </Link>
        <nav
          className="site-nav"
          ref={navigationRef}
          aria-label="Primary navigation"
        >
          <ThemeToggle />
          <button
            ref={toggleRef}
            className="menu-toggle"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
          >
            <span className="menu-toggle-icon" aria-hidden="true">
              {isMenuOpen ? "×" : "☰"}
            </span>
          </button>
          <ul
            id="primary-navigation"
            className={`nav-links ${isMenuOpen ? "active" : ""}`}
          >
            {(siteSettings.navigation || []).map(item => {
              const itemUrl =
                item.isPrimary && siteSettings.meetingLink
                  ? siteSettings.meetingLink
                  : item.url
              const external = /^https?:/i.test(itemUrl)
              const className = item.isPrimary
                ? "theme-btn-outline theme-btn-sm header-nav-cta"
                : getNavClassName(item.url)
              const content = external ? (
                <a
                  className={className}
                  href={itemUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              ) : (
                <Link className={className} href={itemUrl} onClick={closeMenu}>
                  {item.label}
                </Link>
              )
              return (
                <li
                  key={`${item.label}-${itemUrl}`}
                  className={item.isPrimary ? "nav-cta-item" : undefined}
                >
                  {content}
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
