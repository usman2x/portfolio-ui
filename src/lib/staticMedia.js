import { withBasePath } from "./site"

// Copies a CMS image into public/cms-media/ at build time so the static export serves it from
// the site, instead of the page loading it from the CMS when someone views it (audit D22).
// Only for getStaticProps; the returned path includes the site's base path. On any failure the CMS URL is kept, so a build never breaks on it.
export const toStaticMedia = async url => {
  if (!url || !/^https?:\/\//i.test(url)) return url
  try {
    const { mkdir, writeFile } = await import("fs/promises")
    const path = await import("path")
    const fileName = decodeURIComponent(new URL(url).pathname.split("/").pop() || "")
    if (!/^[\w.-]+\.(png|jpe?g|webp|avif|gif|svg)$/i.test(fileName)) return url
    const response = await fetch(url, { signal: AbortSignal.timeout(15000) })
    if (!response.ok) throw new Error(`${response.status} ${response.statusText}`)
    const directory = path.join(process.cwd(), "public", "cms-media")
    await mkdir(directory, { recursive: true })
    await writeFile(
      path.join(directory, fileName),
      Buffer.from(await response.arrayBuffer())
    )
    return withBasePath(`/cms-media/${fileName}`)
  } catch (error) {
    console.warn(`[static-media] kept the CMS URL for ${url}: ${error.message}`)
    return url
  }
}
