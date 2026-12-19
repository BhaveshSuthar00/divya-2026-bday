"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CONTENT } from "@/data/content";

const INTERVAL = 4800;

export default function WeddingGallery({ open, onClose }) {
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState([]); // photos that don't exist yet are skipped
  const touchX = useRef(null);

  // keep the latest onClose without making effects depend on it
  // (parent re-renders every second for the countdown)
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  const slides = CONTENT.weddingPhotos.filter(([src]) => !failed.includes(src));
  const count = slides.length;
  const cur = count ? index % count : 0; // stays valid if a photo is dropped

  const go = useCallback(
    (dir) => setIndex((i) => (count ? (i + dir + count) % count : 0)),
    [count]
  );

  // auto-play loop (restarts after every manual change)
  useEffect(() => {
    if (!open || count < 2) return;
    const id = setTimeout(() => go(1), INTERVAL);
    return () => clearTimeout(id);
  }, [open, index, count, go]);

  // reset to the first photo only when the gallery opens
  useEffect(() => {
    if (open) setIndex(0);
  }, [open]);

  // body scroll lock + keyboard controls
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onCloseRef.current();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, go]);

  if (!open || typeof document === "undefined") return null;

  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
  };

  return createPortal(
    <div
      className="wg"
      role="dialog"
      aria-modal="true"
      aria-label="Wedding files"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <button className="wg-close" aria-label="Close wedding files" onClick={onClose}>
        ✕
      </button>

      <div className="wg-head">
        <span className="wg-ring" aria-hidden="true">💍</span>
        <h2>{CONTENT.weddingTitle}</h2>
        <p>{CONTENT.weddingSubtitle}</p>
      </div>

      {count === 0 ? (
        <p className="wg-empty">Our wedding photos are coming soon 💍</p>
      ) : (
        <>
          <div className="wg-stage">
            {slides.map(([src, caption], i) => (
              <figure
                key={src}
                className={`wg-slide${i === cur ? " on" : ""}`}
                aria-hidden={i !== cur}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={caption}
                  onError={() => setFailed((f) => [...f, src])}
                />
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
            {count > 1 && (
              <>
                <button className="wg-nav prev" aria-label="Previous photo" onClick={() => go(-1)}>
                  ‹
                </button>
                <button className="wg-nav next" aria-label="Next photo" onClick={() => go(1)}>
                  ›
                </button>
              </>
            )}
          </div>

          <div className="wg-dots" role="tablist" aria-label="Choose photo">
            {slides.map(([src], i) => (
              <button
                key={src}
                role="tab"
                aria-selected={i === cur}
                aria-label={`Photo ${i + 1}`}
                className={i === cur ? "on" : ""}
                onClick={() => setIndex(i)}
              >
                <i key={i === cur ? `${cur}-run` : "idle"} />
              </button>
            ))}
          </div>
        </>
      )}
    </div>,
    document.body
  );
}