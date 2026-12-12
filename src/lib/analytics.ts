type EventParams = Record<string, string | number | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Send an event to Google Analytics through the Google tag.
 * The tag (and window.gtag) only exists on the production host, so this is a
 * no-op on previews and in development. Never pass personal data.
 */
export function trackEvent(event: string, params: EventParams = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", event, params);
}
