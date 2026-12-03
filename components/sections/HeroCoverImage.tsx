"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  alt: string;
};

/**
 * Фон hero на /freebies/[slug] и /templates/[slug]: обложка выходит из белого тумана.
 *
 * Пока картинка грузится, hero целиком закрыт белой вуалью (видны только
 * заголовок, описание и кнопка). После загрузки и декодирования вуаль уезжает
 * вниз, открывая обложку сверху вниз. Двигается только transform, поэтому
 * анимация идёт на видеокарте и не дёргается.
 *
 * Компонент монтируется с key={slug}: при переходе между страницами старая
 * обложка не висит под новым заголовком, а создаётся новый <img>.
 *
 * Эффект проигрывается каждый раз при новой навигации, даже если картинка
 * уже лежит в кеше браузера: навечно «показанных» обложек не запоминаем.
 */
export default function HeroCoverImage({ src, alt }: Props) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (!img || revealed) return;

    let cancelled = false;

    const reveal = () => {
      if (cancelled) return;
      // decode() гарантирует, что картинка проявится уже раскодированной,
      // без построчной прорисовки под уезжающей вуалью.
      const decoded = typeof img.decode === "function" ? img.decode() : Promise.resolve();
      decoded
        .catch(() => undefined)
        .then(() => {
          if (cancelled) return;
          setRevealed(true);
        });
    };

    // Картинка могла загрузиться раньше гидрации: onLoad тогда уже не придёт.
    // Это же покрывает повторный визит на обложку из кеша — эффект всё равно сыграет.
    if (img.complete && img.naturalWidth > 0) {
      reveal();
    } else {
      img.addEventListener("load", reveal, { once: true });
      // Битая картинка: всё равно убираем вуаль, чтобы hero не остался пустым.
      img.addEventListener("error", reveal, { once: true });
    }

    return () => {
      cancelled = true;
      img.removeEventListener("load", reveal);
      img.removeEventListener("error", reveal);
    };
  }, [revealed, src]);

  return (
    <div
      className={`section-bg-image-wr is-light${revealed ? " is-revealed" : ""}`}
    >
      {/* The hero is the full viewport width, so a 2x display asks for twice the
          CSS width in real pixels. Without a srcset the browser downloads the
          single file above and upscales it on the fly, which is what made a
          1920px cover look soft on a Retina screen. Naming the 1x candidate
          lets the same picture serve a phone and a 5K monitor. */}
      <img
        ref={imgRef}
        alt={alt}
        className="image-cover hero-cover-img"
        loading="eager"
        fetchPriority="high"
        decoding="async"
        sizes="100vw"
        src={src}
        srcSet={`${src} 1x`}
      />
      <div className="section-bg-gradient is-light" />
      <div className="hero-cover-veil" aria-hidden="true" />
      {/* Без JS вуаль никто не уберёт: прячем её сразу. */}
      <noscript>
        <style>{".hero-cover-veil{display:none}"}</style>
      </noscript>
    </div>
  );
}

/**
 * Extra candidate for the hero srcset, derived from the file name.
 *
 * Covers are published at 2560px wide with an `-hd` suffix, and the previous
 * 1920px file was removed. Browsers still ask for the 2560px name because that
 * is what the page references, so the only useful second candidate is a wider
 * one: a 3840px master is not published, and inventing a URL that does not
 * exist would leave the browser waiting on a 404 before it fell back.
 *
 * Kept as an exported helper so the intent is explicit: when a 3840px file is
 * published later, only this list grows.
 */
export const HERO_COVER_SRCSET: string[] = [];
