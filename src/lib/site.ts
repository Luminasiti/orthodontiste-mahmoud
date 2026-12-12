// Canonical public URL of the site (no trailing slash). Override with NEXT_PUBLIC_SITE_URL.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.orthodontiste-mahmoud.com"
).replace(/\/+$/, "");
