// Browser-side helpers for the forms that post to the CMS (handbook, newsletter).
export const cmsEndpoint = path =>
  `${(process.env.NEXT_PUBLIC_CMS_URL || "http://localhost:3001").replace(/\/$/, "")}${path}`

export const postToCms = async (path, body, fallbackMessage) => {
  const response = await fetch(cmsEndpoint(path), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })
  const result = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(result.message || fallbackMessage)
  return result
}

// Remembered across visits so the popup never asks someone who already signed up.
const SUBSCRIBED_KEY = "newsletter:subscribed"

export const markSubscribed = () => {
  try {
    window.localStorage.setItem(SUBSCRIBED_KEY, String(Date.now()))
  } catch (_error) {
    // Storage blocked: the popup may ask again, which is harmless.
  }
}

export const hasSubscribed = () => {
  try {
    return Boolean(window.localStorage.getItem(SUBSCRIBED_KEY))
  } catch (_error) {
    return false
  }
}
