import { event } from "./gtag";

/**
 * Paid publishing (publish.setproduct.com) link helpers.
 *
 * Every on-site link to the publishing portal goes through
 * getPublishLinkProps(), so that:
 * - the portal can attribute each visit to the placement that sent it
 *   (utm_medium = placement, utm_campaign = publish);
 * - GA4 gets one `publish_cta_click` event per click with a `location`
 *   parameter (see trackPublishClicks, wired once in pages/_app.tsx).
 *
 * Links that cannot use the helper (HTML strings in data/faq.ts, links in
 * MDX posts) are still tracked by the delegated listener; their location
 * falls back to `data-publish-location` or "content".
 */

export const PUBLISH_HOST = "publish.setproduct.com";
export const PUBLISH_URL = `https://${PUBLISH_HOST}/`;
/** The Delegate plan on the pricing page (section id="delegate" on the portal). */
export const PUBLISH_DELEGATE_URL = `https://${PUBLISH_HOST}/pricing#delegate`;

/**
 * Offer facts shown next to publishing CTAs. Update here only.
 *
 * Source of truth: https://publish.setproduct.com/ (checked 2026-11-20).
 * Accelerate $390 (1 dofollow link, live in 24 hours, up to 3,000 words),
 * Maximize $490 (2 links, live in 4 hours, homepage, newsletter),
 * Delegate $890 (we write it, 2 links, live in 7 days).
 */
export const PUBLISH_OFFER = {
  priceFrom: 390,
  priceTwoLinks: 490,
  priceWritten: 890,
  readersPerMonth: "17,000",
  domainRating: 42,
  turnaround: "24 hours",
  turnaroundMaximize: "4 hours",
  turnaroundDelegate: "7 days",
  linksDelegate: 2,
  newsletterSubscribers: "7,000",
} as const;

/**
 * Blog categories whose readers are founders and marketers, i.e. potential
 * advertisers. Posts in them get the publishing CTA by default (sidebar card,
 * and the bottom CTA when the post has no inlineCta of its own).
 */
export const PUBLISH_AUDIENCE_CATEGORIES = ["SEO", "Growth Hacking", "Startups & SaaS"];

export function isPublishAudienceCategory(category?: string | null): boolean {
  return !!category && PUBLISH_AUDIENCE_CATEGORIES.includes(category);
}

export type PublishLocation =
  | "header"
  // Historical: the old Company panel. Kept so past `publish_cta_click`
  // reports stay readable; new entry points use `advertise_panel*`.
  | "company_panel"
  | "company_panel_mobile"
  | "advertise_panel"
  | "advertise_panel_mobile"
  | "footer"
  | "footer_band"
  | "home_hero"
  | "home_band"
  | "faq"
  | "blog_inline"
  | "blog_sidebar"
  // Resources (freebie) detail pages, under the "On this page" list.
  | "freebie_sidebar"
  // In-article Delegate banner (components/blog/PublishBanner.tsx).
  | "blog_banner"
  | "terms_page"
  // Closing CTA band that replaced the old "hire us" block (17.11.2026).
  | "template_cta"
  | "dashboard_cta"
  | "testimonials_page"
  // Contact modal: the offer card, and the next step on its success screen.
  | "contact_modal"
  | "contact_success"
  | "content";

export function isPublishHref(href?: string | null): boolean {
  if (!href) return false;
  try {
    return new URL(href).hostname === PUBLISH_HOST;
  } catch {
    return false;
  }
}

/**
 * `target` is a page on the portal, e.g. PUBLISH_DELEGATE_URL. Its path and
 * hash are kept, the UTM tags are added. Anything that is not on the portal
 * falls back to the portal home page.
 */
export function getPublishHref(location: PublishLocation, target: string = PUBLISH_URL): string {
  let url: URL;
  try {
    url = new URL(target, PUBLISH_URL);
    if (url.hostname !== PUBLISH_HOST) url = new URL(PUBLISH_URL);
  } catch {
    url = new URL(PUBLISH_URL);
  }
  url.searchParams.set("utm_source", "setproduct.com");
  url.searchParams.set("utm_medium", location);
  url.searchParams.set("utm_campaign", "publish");
  return url.toString();
}

type PublishLinkProps = {
  href: string;
  target: "_blank";
  rel: string;
  "data-publish-location": PublishLocation;
};

export function getPublishLinkProps(location: PublishLocation, target?: string): PublishLinkProps {
  return {
    href: getPublishHref(location, target),
    target: "_blank",
    rel: "noopener noreferrer",
    "data-publish-location": location,
  };
}

function isPublishAnchor(el: Element | null): el is HTMLAnchorElement {
  return el instanceof HTMLAnchorElement && el.hostname === PUBLISH_HOST;
}

/**
 * Delegated listener: one GA4 `publish_cta_click` per click (left or middle
 * button) on any link to the portal. Returns a cleanup function.
 */
export function trackPublishClicks(): () => void {
  const handler = (e: MouseEvent) => {
    if (e.type === "auxclick" && e.button !== 1) return;
    const target = e.target instanceof Element ? e.target.closest("a") : null;
    if (!isPublishAnchor(target)) return;
    const location = target.dataset.publishLocation ?? "content";
    const payload = {
      location,
      page_path: window.location.pathname,
      transport_type: "beacon",
    };
    if (process.env.NODE_ENV !== "production") {
      // eslint-disable-next-line no-console
      console.debug("[publish]", "publish_cta_click", payload);
    }
    event("publish_cta_click", payload);
  };
  document.addEventListener("click", handler, true);
  document.addEventListener("auxclick", handler, true);
  return () => {
    document.removeEventListener("click", handler, true);
    document.removeEventListener("auxclick", handler, true);
  };
}
