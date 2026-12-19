"use client";

import { useEffect, useRef, useState } from "react";
import { CONTENT } from "@/data/content";
import { burst, prefersReducedMotion } from "@/utils/effects";

const CARD_STICKERS = ["✨", "🌸", "🎀", "🧁", "💫", "🌷", "🎂", "💖"];

export default function ReasonsSection() {
  const [index, setIndex] = useState(0);
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const touchStartX = useRef(0);

  const total = CONTENT.reasons.length;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    section.querySelectorAll(".rv").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const showReason = (nextIndex, dir) => {
    const normalized = (nextIndex + total) % total;
    setIndex(normalized);
    if (dir && !prefersReducedMotion() && cardRef.current) {
      cardRef.current.animate(
        [
          { opacity: 0, transform: `translateX(${dir * 40}px)` },
          { opacity: 1, transform: "none" },
        ],
        { duration: 380, easing: "cubic-bezier(.2,.8,.2,1)" }
      );
    }
  };

  const next = () => showReason(index + 1, 1);
  const prev = () => showReason(index - 1, -1);

  const surprise = () => {
    let j = index;
    if (total > 1) {
      do {
        j = (Math.random() * total) | 0;
      } while (j === index);
    }
    showReason(j, 1);
    if (cardRef.current) {
      const r = cardRef.current.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, 12);
    }
  };

  return (
    <section ref={sectionRef}>
      <h2 className="rv">Reasons I adore you</h2>
      <p className="sub rv">Tap the card, use the arrows, or swipe.</p>

      <div id="rs">
        <div
          ref={cardRef}
          className="rcard"
          id="rcard"
          role="button"
          tabIndex={0}
          aria-live="polite"
          onClick={next}
          onKeyDown={(e) => {
            if (["ArrowRight", "Enter", " "].includes(e.key)) {
              e.preventDefault();
              next();
            } else if (e.key === "ArrowLeft") {
              prev();
            }
          }}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            const delta = e.changedTouches[0].clientX - touchStartX.current;
            if (Math.abs(delta) > 50) {
              if (delta < 0) next();
              else prev();
            }
          }}
        >
          <div className="rcard-sticker" aria-hidden="true">
            {CARD_STICKERS[index % CARD_STICKERS.length]}
          </div>
          <b id="rn">Reason {index + 1}</b>
          <p id="rt">{CONTENT.reasons[index]}</p>
          <small>Tap for the next one</small>
        </div>

        <div className="rnav">
          <button id="rp" aria-label="Previous reason" onClick={prev}>
            ‹
          </button>
          <span id="cnt">
            {index + 1} of {total}
          </span>
          <button id="rx" aria-label="Next reason" onClick={next}>
            ›
          </button>
        </div>

        <div className="rbar">
          <i id="rb" style={{ width: `${((index + 1) / total) * 100}%` }} />
        </div>

        <button className="btn" id="rr" onClick={surprise}>
          Surprise me ✨
        </button>
      </div>
    </section>
  );
}
