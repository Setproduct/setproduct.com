import { useState } from "react";
import dynamic from "next/dynamic";
import AppLightbox, { preloadLightbox } from "../ui/AppLightbox";
import { reviewForSrc } from "./review/registry";
import { useReviewMode } from "./review/useReviewMode";

// Review mode is a local-only tool. The ternary is folded at build time, so
// webpack drops the whole branch and never emits the picker chunk into
// production: `?review` does nothing on the live site.
const REVIEW_BUILD = process.env.NODE_ENV !== "production";

const ImageReview = REVIEW_BUILD
  ? dynamic(() => import("./review/ImageReview"), { ssr: false })
  : null;

type MDXImageProps = {
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
  caption?: string;
  /** "right" | "left" → image floats and text wraps around it. */
  float?: "right" | "left";
};

export default function MDXImage({
  src,
  alt = "",
  width,
  height,
  caption,
  float,
}: MDXImageProps) {
  const [open, setOpen] = useState(false);
  const reviewEntry = REVIEW_BUILD ? reviewForSrc(src) : null;
  const reviewOn = useReviewMode(reviewEntry?.slug);

  if (!src) return null;

  if (ImageReview && reviewOn && reviewEntry) {
    return (
      <ImageReview
        entry={reviewEntry}
        alt={alt}
        width={width}
        height={height}
        float={float}
      />
    );
  }

  const floatClass =
    float === "right"
      ? "blog-img-float blog-img-float--right"
      : float === "left"
        ? "blog-img-float blog-img-float--left"
        : "";

  const imageEl = (
    <img
      src={src}
      alt={alt}
      width={width || 1600}
      height={height || 900}
      className="radius-24"
      style={{
        width: "100%",
        height: "auto",
        maxWidth: "100%",
        cursor: "zoom-in",
      }}
      loading="lazy"
      onClick={() => setOpen(true)}
      onMouseEnter={preloadLightbox}
      onTouchStart={preloadLightbox}
    />
  );

  const lightbox = (
    <AppLightbox open={open} close={() => setOpen(false)} slides={[{ src, alt }]} />
  );

  if (caption) {
    return (
      <figure className={floatClass || "my-6"}>
        {imageEl}
        <figcaption className="mt-2 text-center text-sm text-gray-500">
          {caption}
        </figcaption>
        {lightbox}
      </figure>
    );
  }

  if (floatClass) {
    return (
      <span className={floatClass}>
        {imageEl}
        {lightbox}
      </span>
    );
  }

  return (
    <>
      {imageEl}
      {lightbox}
    </>
  );
}
