"use client";

import { useEffect, useRef, useState } from "react";
import { CONTENT } from "@/data/content";
import { prefersReducedMotion } from "@/utils/effects";

export default function OpenWhenSection() {
  const sectionRef = useRef(null);
  const dialogRef = useRef(null);
  const timerRef = useRef(null);

  const [activeTitle, setActiveTitle] = useState("");
  const [activeSticker, setActiveSticker] = useState("💌");
  const [typedBody, setTypedBody] = useState("");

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

    section
      .querySelectorAll(".rv, .rv2")
      .forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      clearInterval(timerRef.current);
    };
  }, []);

  const openLetter = (letter) => {
    clearInterval(timerRef.current);
    setActiveTitle(`Open when ${letter.t}`);
    setActiveSticker(letter.sticker || "💌");
    const dlg = dialogRef.current;
    if (dlg && !dlg.open) {
      dlg.showModal();
    }

    if (prefersReducedMotion()) {
      setTypedBody(letter.b);
      return;
    }

    setTypedBody("");
    let i = 0;
    timerRef.current = setInterval(() => {
      i += 1;
      setTypedBody(letter.b.slice(0, i));
      if (i >= letter.b.length) {
        clearInterval(timerRef.current);
      }
    }, 24);
  };

  const closeLetter = () => {
    clearInterval(timerRef.current);
    dialogRef.current?.close();
  };

  return (
    <section ref={sectionRef}>
      <h2 className="rv">Open when…</h2>
      <p className="sub rv">
        Little birthday notes for the days I can&apos;t be right next to you.
      </p>

      <div className="grid" id="grid">
        {CONTENT.letters.map((letter, index) => (
          <button
            key={index}
            className="mini rv2"
            style={{ "--d": `${index * 0.12}s` }}
            onClick={() => openLetter(letter)}
          >
            <div className="mini-sticker" aria-hidden="true">
              {letter.sticker || "💌"}
            </div>
            <span>Open when</span>
            {letter.t}
          </button>
        ))}
      </div>

      <dialog id="dlg" ref={dialogRef} onClose={() => clearInterval(timerRef.current)}>
        <div className="dlg-sticker" aria-hidden="true">
          {activeSticker}
        </div>
        <h3 id="dt">{activeTitle}</h3>
        <p id="dp">{typedBody}</p>
        <button className="btn" id="dx" onClick={closeLetter}>
          Close
        </button>
      </dialog>
    </section>
  );
}
