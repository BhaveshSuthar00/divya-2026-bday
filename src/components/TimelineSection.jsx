"use client";

import { useEffect, useRef, useState } from "react";
import { CONTENT } from "@/data/content";

function Polaroid({ src, caption, fallbackAlt }) {
  const [hidden, setHidden] = useState(false);

  if (hidden) return null;

  return (
    <figure>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        loading="lazy"
        src={src}
        alt={caption || fallbackAlt}
        onError={() => setHidden(true)}
      />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export default function TimelineSection() {
  const sectionRef = useRef(null);
  const tlRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    section.querySelectorAll(".rv").forEach((el) => revealObserver.observe(el));

    const photoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("seen");
            photoObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    section
      .querySelectorAll(".pol figure")
      .forEach((fig) => photoObserver.observe(fig));

    let raf = 0;
    const updateLine = () => {
      raf = 0;
      const tlEl = tlRef.current;
      if (!tlEl) return;
      const r = tlEl.getBoundingClientRect();
      const pct = Math.min(
        100,
        Math.max(0, ((window.innerHeight * 0.65 - r.top) / r.height) * 100)
      );
      tlEl.style.setProperty("--p", String(pct));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateLine);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateLine();

    return () => {
      revealObserver.disconnect();
      photoObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={sectionRef}>
      <h2 className="rv">Our story so far</h2>
      <p className="sub rv">
        It didn&apos;t begin with a love story. It began with two families, and
        ended up as ours.
      </p>
      <div className="tl" id="tl" ref={tlRef}>
        {CONTENT.chapters.map((chapter, idx) => (
          <article className="ch rv" key={idx}>
            <div className="when-row">
              <div className="when">{chapter.when}</div>
              {chapter.sticker && (
                <span className="ch-sticker" aria-hidden="true">
                  {chapter.sticker}
                </span>
              )}
            </div>
            <h3>{chapter.title}</h3>
            <p>{chapter.text}</p>
            <div className="pol">
              {chapter.photos.map(([src, caption], pIdx) => (
                <Polaroid
                  key={pIdx}
                  src={src}
                  caption={caption}
                  fallbackAlt={chapter.title}
                />
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
