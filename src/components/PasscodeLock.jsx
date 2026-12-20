"use client";

import { useEffect, useState } from "react";
import { CONTENT } from "@/data/content";
import { burst } from "@/utils/effects";

export default function PasscodeLock({ onUnlock, onCorrect }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [shaking, setShaking] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  const target = String(CONTENT.passcode || "002165");
  const maxLen = target.length;

  const submitCode = (nextCode) => {
    if (nextCode === target) {
      setError("");
      setUnlocked(true);
      onCorrect?.();
      burst(window.innerWidth / 2, window.innerHeight / 2, 24);
      setTimeout(() => {
        onUnlock();
      }, 650);
    } else {
      setError("Not quite — try your birthday date!");
      setShaking(true);
      setTimeout(() => {
        setShaking(false);
        setCode("");
      }, 450);
    }
  };

  const handleDigit = (digit) => {
    if (unlocked || code.length >= maxLen) return;
    setError("");
    const next = code + digit;
    setCode(next);
    if (next.length === maxLen) {
      submitCode(next);
    }
  };

  const handleBackspace = () => {
    if (unlocked) return;
    setError("");
    setCode((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    if (unlocked) return;
    setError("");
    setCode("");
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (unlocked) return;
      if (/^[0-9]$/.test(e.key)) {
        handleDigit(e.key);
      } else if (e.key === "Backspace") {
        handleBackspace();
      } else if (e.key === "Escape") {
        handleClear();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

  return (
    <div className={`lock-screen${unlocked ? " unlocked" : ""}`} role="dialog" aria-modal="true" aria-label="Birthday passcode">
      <div className="lock-card">
        <div className="lock-sticker" aria-hidden="true">🎂</div>
        <span className="lock-badge">20 Dec · For {CONTENT.herShort}</span>
        <h2>Unlock your surprise</h2>
        <p className="lock-hint">{CONTENT.passcodeHint}</p>

        <div className={`pin-dots${shaking ? " shake" : ""}`} aria-label={`${code.length} of ${maxLen} digits entered`}>
          {Array.from({ length: maxLen }).map((_, i) => (
            <span
              key={i}
              className={`pin-dot${i < code.length ? " filled" : ""}`}
            />
          ))}
        </div>

        <p className="lock-error" role="alert">
          {error}
        </p>

        <div className="keypad">
          {keys.map((digit) => (
            <button
              key={digit}
              type="button"
              onClick={() => handleDigit(digit)}
            >
              {digit}
            </button>
          ))}
          <button
            type="button"
            className="key-action"
            onClick={handleClear}
            aria-label="Clear passcode"
          >
            Clear
          </button>
          <button type="button" onClick={() => handleDigit("0")}>
            0
          </button>
          <button
            type="button"
            className="key-action"
            onClick={handleBackspace}
            aria-label="Delete last digit"
          >
            ⌫
          </button>
        </div>
      </div>
    </div>
  );
}
