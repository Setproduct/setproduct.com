// Local-only row of variant buttons. Shared by the picker inside the article
// (`ImageReview`) and by the hero cover picker (`CoverReview`), so the two
// look and behave the same and a fix lands in one place.
import type { ReviewEntry } from "./m3e-review";

type Props = {
  entry: ReviewEntry;
  variant: string;
  onPick: (variant: string) => void;
  /** Top/bottom margin; the hero needs more air under it than an inline image. */
  margin?: string;
};

export default function VariantBar({ entry, variant, onPick, margin = "8px 0 4px" }: Props) {
  return (
    <span
      style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        flexWrap: "wrap",
        margin,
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
            onClick={() => onPick(v)}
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
          onClick={() => onPick(entry.current)}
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
}
