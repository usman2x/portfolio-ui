import React from "react"
import { withBasePath } from "../lib/site"

const getInitials = (title = "") =>
  title
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() || "")
    .join("")

const ProjectVisual = ({ image, alt, title, className, srcSet, sizes }) => {
  const visualClassName = [className, "project-visual"]
    .filter(Boolean)
    .join(" ")

  if (typeof image === "string" && /^https?:\/\//i.test(image)) {
    return (
      <img
        src={image}
        srcSet={srcSet || undefined}
        sizes={srcSet ? sizes : undefined}
        alt={alt}
        className={visualClassName}
        loading="lazy"
        decoding="async"
      />
    )
  }

  if (typeof image === "string" && image) {
    const imageSrc = withBasePath(
      image.startsWith("/") ? image : `/images/${image}`
    )
    return (
      <img
        src={imageSrc}
        alt={alt}
        className={visualClassName}
        loading="lazy"
        decoding="async"
      />
    )
  }

  return (
    <div
      className={`${visualClassName} project-visual-fallback`}
      role="img"
      aria-label={alt}
    >
      <span className="project-visual-fallback-mark">{getInitials(title)}</span>
      <span className="project-visual-fallback-title">{title}</span>
    </div>
  )
}

export default ProjectVisual
