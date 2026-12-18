export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";

/**
 * GA4 property that must receive our custom events.
 *
 * In production NEXT_PUBLIC_GA_ID is a Google tag container (`GTM-WF2T8PJ`),
 * not a GA4 measurement ID. The container loads GA4 (`G-QNZTV1KZQP`) on its
 * own, but `gtag('event', ...)` without `send_to` is routed only to targets
 * configured through `gtag('config', ...)` on the page, i.e. to the container,
 * and never reaches GA4. That silently dropped every event added in code
 * (nav_*, contact_*, toc_*, publish_*, search, ...). Every event therefore
 * names its GA4 destination explicitly.
 */
export const GA4_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID ??
  (GA_TRACKING_ID.startsWith("G-") ? GA_TRACKING_ID : "G-QNZTV1KZQP");

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
  }
}

export function pageview(url: string) {
  if (!GA_TRACKING_ID || typeof window.gtag !== "function") return;

  window.gtag("config", GA_TRACKING_ID, {
    page_path: url,
  });
}

export function event(action: string, params: Record<string, unknown> = {}) {
  if (!GA_TRACKING_ID || typeof window.gtag !== "function") return;

  window.gtag("event", action, { ...params, send_to: GA4_MEASUREMENT_ID });
}
