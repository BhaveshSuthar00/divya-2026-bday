"use client";

import { useEffect, useRef, useState } from "react";
import { CONTENT } from "@/data/content";
import { burst } from "@/utils/effects";

export default function IntroEnvelope({ onEnvelopeOpen, onContinue }) {
  const [opened, setOpened] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [typedDone, setTypedDone] = useState(false);
  const [gone, setGone] = useState(false);

  const envRef = useRef(null);
  const timerRef = useRef(null);
  const delayRef = useRef(null);

  const sealInitial = CONTENT.him?.[0]?.toUpperCase() || "♥";

  useEffect(() => {
    return () => {
      clearInterval(timerRef.current);
      clearTimeout(delayRef.current);
    };
  }, []);

  const finishTyping = () => {
    clearInterval(timerRef.current);
    setTypedText(CONTENT.letter);
    setTypedDone(true);
  };

  function splitGraphemes(text) {
    if (typeof Intl !== "undefined" && Intl.Segmenter) {
      const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
      return Array.from(segmenter.segment(text), (s) => s.segment);
    }
    return Array.from(text);
  }

  const startTyping = () => {
    setShowLetter(true);
    const chars = splitGraphemes(CONTENT.letter);
    let i = 0;
    timerRef.current = setInterval(() => {
      i += 1;
      setTypedText(chars.slice(0, i).join(""));
      if (i >= chars.length) {
        finishTyping();
      }
    }, 34);
  };

  const openEnv = () => {
    if (opened) return;
    setOpened(true);
    if (envRef.current) {
      const r = envRef.current.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, 24);
    }
    onEnvelopeOpen();
    delayRef.current = setTimeout(startTyping, 1800);
  };

  const handleContinue = (e) => {
    e.stopPropagation();
    setGone(true);
    onContinue();
  };

  return (
    <div id="intro" className={gone ? "gone" : ""}>
      <div className="intro-bday-tag">
        <span aria-hidden="true">🎂</span>
        <span>Happy Birthday, {CONTENT.herShort}</span>
        <span aria-hidden="true">✨</span>
      </div>

      <div
        ref={envRef}
        className={`env${opened ? " open" : ""}`}
        id="env"
        role="button"
        tabIndex={0}
        aria-label="Open your birthday envelope"
        onClick={openEnv}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openEnv();
          }
        }}
      >
        <div className="back" />
        <div className="paper" />
        <div className="front" />
        <div className="flap" />
        <div className="seal" id="sealL">
          {sealInitial}
        </div>
      </div>

      {!opened && (
        <p className="tap" id="tapHint">
          tap to open your birthday letter
        </p>
      )}

      <div
        id="letter"
        className={showLetter ? "show" : ""}
        onClick={() => {
          if (!typedDone) finishTyping();
        }}
      >
        <div className="letter-card">
          <div className="letter-stickers">
            <span className="sticker-chip">🎂 20 Dec</span>
            <span className="sticker-chip" style={{ transform: "rotate(4deg)" }}>
              💌 For {CONTENT.herShort}
            </span>
          </div>
          <div id="lt">{typedText}</div>
          <button
            className={`btn${typedDone ? " on" : ""}`}
            id="cont"
            onClick={handleContinue}
          >
            Open your birthday gift
          </button>
        </div>
      </div>
    </div>
  );
}
