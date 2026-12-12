type DataLayerEvent = Record<string, string | number | undefined> & { event: string };

declare global {
  interface Window {
    dataLayer?: DataLayerEvent[];
  }
}

/** Push a custom event to Google Tag Manager's dataLayer. Never pass personal data. */
export function trackEvent(event: string, params: Omit<DataLayerEvent, "event"> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, page_path: window.location.pathname, ...params });
}
