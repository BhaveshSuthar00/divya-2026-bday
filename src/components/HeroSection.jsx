"use client";

import { useEffect, useRef } from "react";
import { CONTENT } from "@/data/content";
import { prefersReducedMotion } from "@/utils/effects";

export default function HeroSection() {
  const titleRef = useRef(null);
  const titleText = `Happy Birthday, ${CONTENT.herShort}`;

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const el = titleRef.current;
      if (!el) return;
      const y = window.scrollY;
      if (y < window.innerHeight) {
        el.style.transform = `translateY(${y * 0.3}px)`;
        el.style.opacity = String(Math.max(0, 1 - y / (window.innerHeight * 0.7)));
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="hero">
      <div className="hero-badge">
        <span aria-hidden="true">🎂</span>
        <span>{CONTENT.birthdayLabel} · {CONTENT.her}</span>
      </div>

      <h1 id="title" ref={titleRef} aria-label={titleText}>
        {[...titleText].map((char, index) => (
          <span key={index} aria-hidden="true" style={{ "--i": index }}>
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </h1>

      <p>Scroll slowly. Every part of this is a little birthday celebration of us.</p>
      <div className="dn" aria-hidden="true">
        ↓
      </div>
    </section>
  );
}
