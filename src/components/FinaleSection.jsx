"use client";

import { useEffect, useRef, useState } from "react";
import { CONTENT } from "@/data/content";
import { burst, spawnCelebration } from "@/utils/effects";
import WeddingGallery from "./WeddingGallery";

const pad = (n) => String(n).padStart(2, "0");

function computeCounters() {
  const now = Date.now();
  const s = Math.max(0, now - new Date(CONTENT.firstMeet).getTime());
  const u = Math.max(0, new Date(CONTENT.wedding).getTime() - now);

  return {
    since: [
      { v: Math.floor(s / 864e5), l: "days" },
      { v: pad(Math.floor(s / 36e5) % 24), l: "hours" },
      { v: pad(Math.floor(s / 6e4) % 60), l: "min" },
    ],
    until: [
      { v: Math.floor(u / 864e5), l: "days" },
      { v: pad(Math.floor(u / 36e5) % 24), l: "hours" },
      { v: pad(Math.floor(u / 6e4) % 60), l: "min" },
      { v: pad(Math.floor(u / 1e3) % 60), l: "sec" },
    ],
  };
}

export default function FinaleSection({ onBlow, onWeddingOpen }) {
  const [wished, setWished] = useState(false);
  const [counters, setCounters] = useState(null);
  const [eggCount, setEggCount] = useState(0);
  const [galleryOpen, setGalleryOpen] = useState(false);

  const sectionRef = useRef(null);
  const afterRef = useRef(null);
  const secretDialogRef = useRef(null);
  const eggBtnRef = useRef(null);
  const eggResetRef = useRef(null);

  const requiredTaps = CONTENT.eggTaps || 5;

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

    return () => {
      observer.disconnect();
      clearTimeout(eggResetRef.current);
    };
  }, []);

  useEffect(() => {
    if (!wished) return;
    setCounters(computeCounters());
    const id = setInterval(() => setCounters(computeCounters()), 1000);
    return () => clearInterval(id);
  }, [wished]);

  const handleBlowCandles = () => {
    onBlow?.();
    setWished(true);
    setCounters(computeCounters());
    spawnCelebration(38);
    requestAnimationFrame(() => {
      afterRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  };

  const openGallery = () => {
    onWeddingOpen?.();
    setGalleryOpen(true);
  };

  const handleEggTap = (e) => {
    e.stopPropagation();
    clearTimeout(eggResetRef.current);

    if (eggBtnRef.current) {
      const r = eggBtnRef.current.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, 7);
    }

    const nextCount = eggCount + 1;

    if (nextCount >= requiredTaps) {
      setEggCount(0);
      spawnCelebration(44);
      const dlg = secretDialogRef.current;
      if (dlg && !dlg.open) {
        dlg.showModal();
      }
      return;
    }

    setEggCount(nextCount);
    eggResetRef.current = setTimeout(() => {
      setEggCount(0);
    }, 2600);
  };

  return (
    <section className="fin" ref={sectionRef}>
      <div className="beat" aria-hidden="true">
        {wished ? "🎉" : "🎂"}
      </div>
      <h2 id="q" className="rv">
        {CONTENT.finale.heading}
      </h2>

      {!wished && (
        <>
          <p className="fin-sub rv">{CONTENT.finale.subtext}</p>
          <button className="btn" id="yes" onClick={handleBlowCandles}>
            {CONTENT.finale.buttonLabel}
          </button>
        </>
      )}

      <div id="after" ref={afterRef} className={wished ? "on" : ""}>
        {counters && (
          <>
            <p className="wish-note">{CONTENT.finale.wishMessage}</p>

            <p className="big">Since the day we first met</p>
            <div className="num" id="since">
              {counters.since.map((cell) => (
                <div key={cell.l}>
                  <b>{cell.v}</b>
                  <small>{cell.l}</small>
                </div>
              ))}
            </div>

            <p className="big">Until we&apos;re married</p>
            <div className="num" id="until">
              {counters.until.map((cell) => (
                <div key={cell.l}>
                  <b>{cell.v}</b>
                  <small>{cell.l}</small>
                </div>
              ))}
            </div>

            <button className="btn" id="wed" onClick={openGallery}>
              {CONTENT.weddingButtonLabel}
            </button>
          </>
        )}
      </div>

      <WeddingGallery open={galleryOpen} onClose={() => setGalleryOpen(false)} />

      <div className="egg-wrap">
        <button
          ref={eggBtnRef}
          type="button"
          id="egg"
          className={eggCount > 0 ? "tapped" : ""}
          aria-label="Tap the tiny heart five times for a secret note"
          onClick={handleEggTap}
        >
          ♥
        </button>
        <span className="egg-progress" aria-live="polite">
          {eggCount > 0 ? "• ".repeat(eggCount).trim() : ""}
        </span>
      </div>

      <dialog id="secret" ref={secretDialogRef}>
        <div className="dlg-sticker" aria-hidden="true">
          💝
        </div>
        <h3>You found it, {CONTENT.herShort}.</h3>
        <p id="sp">{CONTENT.secret}</p>
        <button
          className="btn"
          id="sx"
          onClick={() => secretDialogRef.current?.close()}
        >
          Close
        </button>
      </dialog>
    </section>
  );
}
