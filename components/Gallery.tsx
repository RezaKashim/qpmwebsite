"use client";

import { useState, useEffect, useCallback } from "react";
import { gallery } from "@/lib/site";

export default function Gallery() {
  const [idx, setIdx] = useState<number | null>(null);

  const close = useCallback(() => setIdx(null), []);
  const prev = useCallback(
    () => setIdx((i) => (i === null ? i : (i - 1 + gallery.length) % gallery.length)),
    []
  );
  const next = useCallback(
    () => setIdx((i) => (i === null ? i : (i + 1) % gallery.length)),
    []
  );

  useEffect(() => {
    if (idx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [idx, close, prev, next]);

  return (
    <>
      <div className="gallery">
        {gallery.map((g, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={g.src}
            src={g.src}
            alt={g.alt}
            loading="lazy"
            onClick={() => setIdx(i)}
          />
        ))}
      </div>

      {idx !== null && (
        <div className="lightbox" onClick={close}>
          <button className="lightbox__close" aria-label="Close" onClick={close}>
            ×
          </button>
          <button
            className="lightbox__nav lightbox__nav--prev"
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
          >
            ‹
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={gallery[idx].src}
            alt={gallery[idx].alt}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="lightbox__nav lightbox__nav--next"
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
          >
            ›
          </button>
        </div>
      )}
    </>
  );
}
