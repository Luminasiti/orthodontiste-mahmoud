// Canonical public URL of the site (no trailing slash). Override with NEXT_PUBLIC_SITE_URL.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.orthodontiste-mahmoud.com"
).replace(/\/+$/, "");

// Google tag (created from Google Analytics). It only loads on the production host, so
// previews and local development never send data.
export const gtmId = "GTM-PBSBHTGX";
export const productionHost = new URL(siteUrl).hostname;
