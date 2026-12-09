// Local-only picker that sits in the same slot as the reviewed image, so the
// author compares candidates inside the article and keeps the prose in view.
// The chosen variant is persisted and announced, so the floating panel stays
// in sync.
import { useEffect, useState } from "react";
import type { ResolvedEntry } from "./registry";
import { loadSelection, saveChoice } from "./store";

type Props = {
  entry: ResolvedEntry;
  alt?: string;
  width?: number;
  height?: number;
  float?: "right" | "left";
};

export function reviewSrc(entry: ResolvedEntry, variant: string) {
  const base = entry.name.replace(/\.webp$/, "");
  return `/_review/${entry.dir}/${base}-${variant}.webp`;
}

export default function ImageReview({ entry, alt = "", width, height, float }: Props) {
  // The picker mounts only after the page is interactive, so reading storage
  // in the initialiser cannot disagree with a server render.
  const [variant, setVariant] = useState<string>(() => {
    const saved = loadSelection(entry.slug)[entry.pos];
    if (saved && entry.variants.includes(saved)) return saved;
    // `current` is empty while a batch is still under review: nothing has been
    // copied into the article yet, so there is no shipped frame to open on.
    return entry.current || entry.variants[0];
  });
  const floating = float === "right" || float === "left";
  const anchor = `m3e-pos-${entry.pos}`;

  useEffect(() => {
    saveChoice(entry.slug, entry.pos, variant);
    window.dispatchEvent(
      new CustomEvent("m3e-review-select", { detail: { pos: entry.pos, variant } })
    );
  }, [entry.slug, entry.pos, variant]);

  // The panel can drive the article as well, so a pick from the list swaps the
  // frame in place.
  useEffect(() => {
    const onPanel = (e: Event) => {
      const d = (e as CustomEvent<{ pos: string; variant: string }>).detail;
      if (d?.pos === entry.pos && entry.variants.includes(d.variant)) setVariant(d.variant);
    };
    window.addEventListener("m3e-review-inline", onPanel);
    return () => window.removeEventListener("m3e-review-inline", onPanel);
  }, [entry.pos, entry.variants]);

  const bar = (
    <span
      style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        flexWrap: "wrap",
        margin: floating ? "6px 0 14px" : "8px 0 4px",
        font: "500 11px/1.2 ui-monospace, SFMono-Regular, Menlo, monospace",
        letterSpacing: ".04em",
        textTransform: "uppercase",
        color: "#4F378B",
      }}
    >
      <span style={{ opacity: 0.6 }}>
        поз. {entry.pos} · {entry.ratio}
      </span>
      {entry.variants.map((v) => {
        const active = v === variant;
        return (
          <button
            key={v}
            type="button"
            onClick={() => setVariant(v)}
            aria-pressed={active}
            style={{
              cursor: "pointer",
              border: active ? "1px solid #6750A4" : "1px solid #d7ccfc",
              background: active ? "#EADDFF" : "#fff",
              color: active ? "#21005D" : "#4F378B",
              borderRadius: 8,
              padding: "3px 9px",
              font: "inherit",
              fontWeight: active ? 700 : 500,
            }}
          >
            {v}
            {entry.current && v === entry.current ? " •" : ""}
          </button>
        );
      })}
      {!entry.current ? (
        <span style={{ opacity: 0.6, textTransform: "none", letterSpacing: 0 }}>
          выберите вариант
        </span>
      ) : variant !== entry.current ? (
        <button
          type="button"
          onClick={() => setVariant(entry.current)}
          style={{
            cursor: "pointer",
            border: 0,
            background: "none",
            padding: "3px 2px",
            font: "inherit",
            textTransform: "none",
            letterSpacing: 0,
            color: "#6750A4",
            textDecoration: "underline",
          }}
        >
          вернуть {entry.current}
        </button>
      ) : (
        <span style={{ opacity: 0.6, textTransform: "none", letterSpacing: 0 }}>
          точка — сейчас в статье
        </span>
      )}
    </span>
  );

  const img = (
    <img
      src={reviewSrc(entry, variant)}
      alt={alt}
      width={width || 1600}
      height={height || 900}
      className="radius-24"
      style={{ width: "100%", height: "auto", maxWidth: "100%", display: "block" }}
    />
  );

  // Root stays a <span> in both cases: MDX wraps images in a <p>, and a
  // block-level <div> there breaks hydration.
  return (
    <span
      id={anchor}
      className={
        floating
          ? float === "right"
            ? "blog-img-float blog-img-float--right"
            : "blog-img-float blog-img-float--left"
          : undefined
      }
      data-m3e-review={entry.pos}
      // A code block right after a float has `position: relative` on its
      // wrapper, so its box slides under the float and paints on top of it,
      // swallowing clicks on the variant buttons. Lift the picker above it.
      style={
        floating
          ? { position: "relative", zIndex: 3 }
          : { display: "block", scrollMarginTop: 120, position: "relative", zIndex: 3 }
      }
    >
      {img}
      {bar}
    </span>
  );
}
