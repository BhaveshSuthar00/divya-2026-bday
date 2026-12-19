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
  const [trackIndex, setTrackIndex] = useState(0);
  const [reached, setReached] = useState(-1); // highest song unlocked so far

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

  const loadTrack = (i) => {
    const aud = audioRef.current;
    const src = CONTENT.songs[i]?.src;
    if (!aud || !src) return false;
    if (!aud.src.endsWith(src)) aud.src = src;
    return true;
  };

  // Switch to song i and play it. `unlock` marks it as reached (stage-triggered);
  // the player's prev/next only move within songs already reached.
  const playTrack = (i, unlock = false, restart = true) => {
    const aud = audioRef.current;
    const same = !!aud && !!CONTENT.songs[i] && aud.src.endsWith(CONTENT.songs[i].src);
    if (!loadTrack(i)) return;
    if (restart || !same) audioRef.current.currentTime = 0;
    audioRef.current.play().catch(() => {});
    setTrackIndex(i);
    if (unlock) setReached((r) => Math.max(r, i));
    setMusicVisible(true);
  };

  useEffect(() => {
    loadTrack(0); // start buffering song 1 while the PIN screen is up
  }, []);

  return (
    <>
      <DustCanvas />
      <i id="bar" ref={barRef} aria-hidden="true" />

      {!passcodePassed && (
        <PasscodeLock
          onCorrect={() => playTrack(0, true)}
          onUnlock={() => setPasscodePassed(true)}
        />
      )}

      <IntroEnvelope
        onContinue={() => {
          setUnlocked(true);
          // playTrack(1, true);
        }}
      />

      <audio ref={audioRef} id="aud" loop preload="auto" />
      <MusicPlayer
        audioRef={audioRef}
        visible={musicVisible}
        tracks={CONTENT.songs}
        trackIndex={trackIndex}
        reached={reached}
        onSelect={(i) => playTrack(i)}
      />

      <main>
        <HeroSection />
        <TimelineSection />
        <OpenWhenSection />
        <ReasonsSection />
        <FinaleSection
          onBlow={() => playTrack(1, true)}
          onWeddingOpen={() => playTrack(2, true, false)}
        />
      </main>
    </>
  );
}
