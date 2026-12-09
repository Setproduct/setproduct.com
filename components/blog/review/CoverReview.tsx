// Local-only picker for the article cover. The hero draws the cover with
// `next/image` and `fill`, not through MDXImage, so it needs its own picker;
// the variant row is the same component the inline pickers use, and the same
// localStorage key, so the floating panel stays in sync.
import Image from "next/image";
import { useEffect, useState } from "react";
import { reviewSrc, type ResolvedEntry } from "./registry";
import { loadSelection, saveChoice } from "./store";
import VariantBar from "./VariantBar";

type Props = {
  entry: ResolvedEntry;
  alt: string;
};

export default function CoverReview({ entry, alt }: Props) {
  const [variant, setVariant] = useState<string>(() => {
    const saved = loadSelection(entry.slug)[entry.pos];
    if (saved && entry.variants.includes(saved)) return saved;
    return entry.current || entry.variants[0];
  });

  useEffect(() => {
    saveChoice(entry.slug, entry.pos, variant);
    window.dispatchEvent(
      new CustomEvent("m3e-review-select", { detail: { pos: entry.pos, variant } })
    );
  }, [entry.slug, entry.pos, variant]);

  useEffect(() => {
    const onPanel = (e: Event) => {
      const d = (e as CustomEvent<{ pos: string; variant: string }>).detail;
      if (d?.pos === entry.pos && entry.variants.includes(d.variant)) setVariant(d.variant);
    };
    window.addEventListener("m3e-review-inline", onPanel);
    return () => window.removeEventListener("m3e-review-inline", onPanel);
  }, [entry.pos, entry.variants]);

  return (
    <div id={`m3e-pos-${entry.pos}`} data-m3e-review={entry.pos}>
      <div className="blogpost_hero-img-wr relative overflow-hidden">
        <Image
          src={reviewSrc(entry, variant)}
          alt={alt}
          fill
          priority
          sizes="(max-width: 991px) 100vw, 960px"
          className="image-cover"
        />
      </div>
      <VariantBar entry={entry} variant={variant} onPick={setVariant} margin="10px 0 0" />
    </div>
  );
}
