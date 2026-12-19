"use client";

import { useEffect, useRef, useState } from "react";
import { CONTENT } from "@/data/content";
import { burst } from "@/utils/effects";
import DustCanvas from "./DustCanvas-old";
import PasscodeLock from "./PasscodeLock";
import IntroEnvelope from "./IntroEnvelope";
import MusicPlayer from "./MusicPlayer";
import HeroSection from "./HeroSection";
import TimelineSection from "./TimelineSection";
import OpenWhenSection from "./OpenWhenSection";
import ReasonsSection from "./ReasonsSection";
import FinaleSection from "./FinaleSection";

export default function LoveStoryApp() {
  const [passcodePassed, setPasscodePassed] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [musicVisible, setMusicVisible] = useState(false);

  const audioRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    if (unlocked) {
      document.body.classList.remove("lock");
    } else {
      document.body.classList.add("lock");
    }
    return () => {
      document.body.classList.remove("lock");
    };
  }, [unlocked]);

  useEffect(() => {
    const onPointerDown = (e) => burst(e.clientX, e.clientY, 5);
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  useEffect(() => {
    let raf = 0;
    const updateBar = () => {
      raf = 0;
      const bar = barRef.current;
      if (!bar) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      bar.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateBar);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateBar();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const handleEnvelopeOpen = () => {
    audioRef.current?.play().catch(() => {});
    setMusicVisible(true);
  };

  return (
    <>
      <DustCanvas />
      <i id="bar" ref={barRef} aria-hidden="true" />

      {!passcodePassed && (
        <PasscodeLock onUnlock={() => setPasscodePassed(true)} />
      )}

      <IntroEnvelope
        onEnvelopeOpen={handleEnvelopeOpen}
        onContinue={() => setUnlocked(true)}
      />

      <audio ref={audioRef} id="aud" src={CONTENT.song} loop preload="auto" />
      <MusicPlayer audioRef={audioRef} visible={musicVisible} />

      <main>
        <HeroSection />
        <TimelineSection />
        <OpenWhenSection />
        <ReasonsSection />
        <FinaleSection />
      </main>
    </>
  );
}
