// Local-only floating panel for the image review mode. It lists every reviewed
// position with its current choice, keeps them in sync with the pickers inside
// the article, and copies the final set to the clipboard so the variants can be
// applied in one message.
import { useCallback, useEffect, useMemo, useState } from "react";
import { REVIEW_SETS } from "./registry";
import { clearSelection, loadSelection, saveChoice } from "./store";

type Props = { slug: string };

export default function ReviewPanel({ slug }: Props) {
  // The cover is not in `entries` (it lives at a different path), so it is
  // merged in here under its own key and sorts to the top by position "00".
  const REVIEW = useMemo(() => {
    const set = REVIEW_SETS[slug];
    const inline = set?.entries ?? {};
    return set?.cover ? { [set.cover.file]: set.cover, ...inline } : inline;
  }, [slug]);
  const FILES = useMemo(() => Object.keys(REVIEW), [REVIEW]);
  const ROWS = useMemo(
    () => [...FILES].sort((a, b) => REVIEW[a].pos.localeCompare(REVIEW[b].pos)),
    [FILES, REVIEW]
  );
  const initial = useCallback((): Record<string, string> => {
    const saved = loadSelection(slug);
    const out: Record<string, string> = {};
    FILES.forEach((file) => {
      const e = REVIEW[file];
      out[file] = saved[e.pos] && e.variants.includes(saved[e.pos])
        ? saved[e.pos]
        : e.current || e.variants[0];
    });
    return out;
  }, [slug, FILES, REVIEW]);

  const [sel, setSel] = useState<Record<string, string>>({});
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Fill after mount: the server render has no localStorage.
  useEffect(() => setSel(initial()), [initial]);

  useEffect(() => {
    const onSelect = (e: Event) => {
      const d = (e as CustomEvent<{ pos: string; variant: string }>).detail;
      if (!d) return;
      const file = FILES.find((f) => REVIEW[f].pos === d.pos);
      if (file) setSel((prev) => ({ ...prev, [file]: d.variant }));
    };
    window.addEventListener("m3e-review-select", onSelect);
    return () => window.removeEventListener("m3e-review-select", onSelect);
  }, [FILES, REVIEW]);

  const choose = (file: string, variant: string) => {
    setSel((prev) => ({ ...prev, [file]: variant }));
    const e = REVIEW[file];
    saveChoice(slug, e.pos, variant);
    // Drive the picker in the article from the panel as well.
    window.dispatchEvent(
      new CustomEvent("m3e-review-inline", { detail: { pos: e.pos, variant } })
    );
  };

  const copy = useCallback(async () => {
    const lines = ROWS.map((file) => {
      const e = REVIEW[file];
      return `${e.pos} = ${sel[file] ?? e.current}  (${file})`;
    });
    const body = lines.join("\n");
    try {
      await navigator.clipboard.writeText(body);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.prompt("Скопируйте список", body);
    }
  }, [sel, ROWS, REVIEW]);

  // A frame with an empty `current` has no shipped file yet, so every variant
  // counts as a change and the badge would sit at the full row count.
  const changed = ROWS.filter(
    (f) => REVIEW[f].current && sel[f] && sel[f] !== REVIEW[f].current
  ).length;

  const btn = (active: boolean) => ({
    cursor: "pointer",
    borderRadius: 6,
    padding: "2px 7px",
    border: active ? "1px solid #6750A4" : "1px solid #d7ccfc",
    background: active ? "#EADDFF" : "#fff",
    font: "inherit",
    fontWeight: active ? 700 : 500,
  });

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        style={{
          position: "fixed",
          right: 16,
          bottom: 16,
          zIndex: 9999,
          cursor: "pointer",
          borderRadius: 999,
          padding: "9px 14px",
          border: "1px solid #6750A4",
          background: "#6750A4",
          color: "#fff",
          font: "500 12px/1.35 ui-sans-serif, system-ui, sans-serif",
          fontWeight: 700,
          boxShadow: "0 12px 24px -10px rgba(103,80,164,.7)",
        }}
      >
        Выбор картинок{changed ? ` · ${changed}` : ""}
      </button>
    );
  }

  return (
    <div
      style={{
        position: "fixed",
        right: 16,
        bottom: 16,
        zIndex: 9999,
        width: 360,
        maxHeight: "76vh",
        overflowY: "auto",
        background: "#fff",
        border: "1px solid #d7ccfc",
        borderRadius: 16,
        boxShadow: "0 24px 48px -16px rgba(25,24,27,.28)",
        padding: 12,
        font: "500 12px/1.35 ui-sans-serif, system-ui, sans-serif",
        color: "#1D1B20",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <strong style={{ fontSize: 13 }}>Выбор картинок</strong>
        <button
          type="button"
          onClick={() => setOpen(false)}
          style={{ border: 0, background: "none", cursor: "pointer", fontSize: 16 }}
          aria-label="Свернуть панель"
        >
          ×
        </button>
      </div>

      <div style={{ marginTop: 8, borderTop: "1px solid #ece6f0", paddingTop: 8 }}>
        {ROWS.map((file) => {
          const e = REVIEW[file];
          return (
            <div
              key={file}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 8,
                padding: "4px 0",
              }}
            >
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById(`m3e-pos-${e.pos}`);
                  if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
                title="Перейти к картинке"
                style={{
                  opacity: 0.75,
                  textAlign: "left",
                  border: 0,
                  background: "none",
                  padding: 0,
                  font: "inherit",
                  color: "#4F378B",
                  cursor: "pointer",
                  textDecoration: "underline dotted",
                }}
              >
                поз. {e.pos} · {e.ratio}
              </button>
              <span style={{ display: "flex", gap: 3 }}>
                {e.variants.map((v) => {
                  const active = sel[file] === v;
                  return (
                    <button
                      key={v}
                      type="button"
                      onClick={() => choose(file, v)}
                      aria-pressed={active}
                      style={btn(active)}
                    >
                      {v}
                      {v === e.current ? " •" : ""}
                    </button>
                  );
                })}
              </span>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={copy}
        style={{
          marginTop: 10,
          width: "100%",
          cursor: "pointer",
          borderRadius: 10,
          padding: "7px 10px",
          border: "1px solid #6750A4",
          background: "#6750A4",
          color: "#fff",
          font: "inherit",
          fontWeight: 700,
        }}
      >
        {copied ? "Скопировано" : "Скопировать выбор"}
      </button>

      <button
        type="button"
        onClick={() => {
          clearSelection(slug);
          setSel(initial());
        }}
        style={{
          marginTop: 6,
          width: "100%",
          cursor: "pointer",
          borderRadius: 10,
          padding: "5px 10px",
          border: "1px solid #d7ccfc",
          background: "#fff",
          color: "#4F378B",
          font: "inherit",
        }}
      >
        Сбросить к тому, что в статье
      </button>
    </div>
  );
}
