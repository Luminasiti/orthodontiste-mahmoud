"use client";

import Script from "next/script";
import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";
import { gtmId, productionHost } from "@/lib/site";

// Google tag snippet as provided by Google Analytics, loaded on the production host only.
const googleTagSnippet = `if (location.hostname === ${JSON.stringify(productionHost)}) {
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtm.js?id=" + ${JSON.stringify(gtmId)};
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(){ window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
}`;

/** Which event a clicked link should send, or null for ordinary internal navigation. */
function classifyLink(a: HTMLAnchorElement): string | null {
  const explicit = a.dataset.track;
  if (explicit) return `${explicit}_click`;

  const href = a.getAttribute("href") || "";
  if (href.startsWith("tel:")) return "phone_click";
  if (href.startsWith("mailto:")) return "email_click";
  if (/wa\.me|whatsapp\.com/i.test(href)) return "whatsapp_click";
  if (/google\.[a-z.]+\/maps|share\.google|maps\.app\.goo\.gl|goo\.gl\/maps/i.test(href)) return "directions_click";

  let url: URL;
  try {
    url = new URL(href, window.location.href);
  } catch {
    return null;
  }
  if (/^\/contact\/?$/.test(url.pathname)) return "appointment_cta_click";
  return null;
}

/** Where on the page the link sits: header, footer, floating button, or the section's title. */
function clickLocation(a: HTMLElement): string {
  const tagged = a.closest<HTMLElement>("[data-track-location]");
  if (tagged?.dataset.trackLocation) return tagged.dataset.trackLocation;
  if (a.closest("header")) return "header";
  if (a.closest("footer")) return "footer";
  if (a.closest("aside")) return "floating_button";
  const heading = a.closest("section")?.querySelector("h1, h2")?.textContent?.trim();
  return heading ? heading.slice(0, 80) : "page";
}

export default function Analytics() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!(a instanceof HTMLAnchorElement)) return;
      const event = classifyLink(a);
      if (!event) return;
      trackEvent(event, {
        link_text: (a.innerText || a.textContent || a.getAttribute("aria-label") || "").replace(/\s+/g, " ").trim().slice(0, 100),
        link_url: a.href.startsWith("tel:") || a.href.startsWith("mailto:") ? a.href.split(":")[0] : a.href.split("?")[0],
        click_location: clickLocation(a),
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return (
    <Script id="google-tag" strategy="afterInteractive">
      {googleTagSnippet}
    </Script>
  );
}
