// Review mode is decided in the browser, not on the server: the post pages
// are statically generated, so the query string exists only on the client.
// Reading it after mount keeps the prerendered markup identical to the
// hydrated tree.
import { useEffect, useState } from "react";
import { REVIEW_SETS, hasReview } from "./registry";

const DEV = process.env.NODE_ENV !== "production";

// Escape hatch: NEXT_PUBLIC_M3E_REVIEW_FORCE=1 in .env.local turns every
// picker on without a query string. Useful when the URL has to stay clean
// (screen recording, screenshots) or the query gets stripped by a proxy.
const FORCED = process.env.NEXT_PUBLIC_M3E_REVIEW_FORCE === "1";

export function useReviewMode(slug?: string): boolean {
  const [on, setOn] = useState(false);

  // `NEXT_PUBLIC_*` is inlined at build time, so the forced flag can be read
  // during render without asking the browser anything. That keeps the pickers
  // in the very first client render, before hydration settles.
  // A post marked `autoOn` in the registry is always in review mode locally.
  const forced =
    DEV && hasReview(slug) && (FORCED || Boolean(slug && REVIEW_SETS[slug]?.autoOn));

  useEffect(() => {
    if (!DEV) return;
    const check = () => setOn(/(^\?|&)review\b/.test(window.location.search));
    check();
    window.addEventListener("popstate", check);
    return () => window.removeEventListener("popstate", check);
  }, []);

  return forced || on;
}
