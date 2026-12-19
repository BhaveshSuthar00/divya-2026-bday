"use client";

import { useEffect, useRef, useState } from "react";

function formatTime(t) {
  if (!Number.isFinite(t)) return "0:00";
  return `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
}

export default function MusicPlayer({ audioRef, visible, tracks, trackIndex, reached, onSelect }) {
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [canSetVolume, setCanSetVolume] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [seeking, setSeeking] = useState(false);

  const playerRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const aud = audioRef.current;
    if (!aud) return;

    aud.volume = 0.8;
    if (aud.volume !== 0.8) {
      setCanSetVolume(false);
    }

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onTimeUpdate = () => setCurrentTime(aud.currentTime);
    const onLoadedMetadata = () => setDuration(aud.duration || 0);

    aud.addEventListener("play", onPlay);
    aud.addEventListener("pause", onPause);
    aud.addEventListener("timeupdate", onTimeUpdate);
    aud.addEventListener("loadedmetadata", onLoadedMetadata);

    setPlaying(!aud.paused);
    setMuted(aud.muted || aud.volume === 0);

    return () => {
      aud.removeEventListener("play", onPlay);
      aud.removeEventListener("pause", onPause);
      aud.removeEventListener("timeupdate", onTimeUpdate);
      aud.removeEventListener("loadedmetadata", onLoadedMetadata);
    };
  }, [audioRef]);

  useEffect(() => {
    const handlePointerDown = (e) => {
      if (
        open &&
        playerRef.current &&
        buttonRef.current &&
        !playerRef.current.contains(e.target) &&
        !buttonRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  const togglePlay = () => {
    const aud = audioRef.current;
    if (!aud) return;
    if (aud.paused) {
      aud.play().catch(() => {});
    } else {
      aud.pause();
    }
  };

  const skipBy = (sec) => {
    const aud = audioRef.current;
    if (!aud || !duration) return;
    const t = Math.min(Math.max(aud.currentTime + sec, 0), duration);
    aud.currentTime = t;
    setCurrentTime(t);
  };

  const hasPrev = trackIndex > 0;
  const hasNext = trackIndex < Math.min(reached, tracks.length - 1);

  const stopAudio = () => {
    const aud = audioRef.current;
    if (!aud) return;
    aud.pause();
    aud.currentTime = 0;
    setCurrentTime(0);
  };

  const toggleMute = () => {
    const aud = audioRef.current;
    if (!aud) return;
    if (aud.volume === 0) {
      aud.volume = 0.8;
      aud.muted = false;
      setVolume(0.8);
      setMuted(false);
    } else {
      aud.muted = !aud.muted;
      setMuted(aud.muted);
    }
  };

  const handleVolumeChange = (e) => {
    const aud = audioRef.current;
    if (!aud) return;
    const val = Number(e.target.value);
    aud.volume = val;
    aud.muted = false;
    setVolume(val);
    setMuted(val === 0);
  };

  const handleSeek = (e) => {
    const aud = audioRef.current;
    if (!aud || !duration) return;
    const pct = Number(e.target.value);
    const nextTime = (pct / 100) * duration;
    aud.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const seekValue = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <>
      <button
        ref={buttonRef}
        id="mus"
        className={`${visible ? "on" : ""}${playing ? " playing" : ""}`}
        aria-label="Toggle music"
        onClick={() => setOpen((v) => !v)}
      >
        ♪
      </button>

      <div
        ref={playerRef}
        id="pl"
        className={`${open ? "open" : ""}${muted ? " muted" : ""}`}
        role="group"
        aria-label="Music player"
      >
        <div className="pt" id="ptitle">
          {tracks[trackIndex]?.title}
        </div>
        <input
          type="range"
          id="seek"
          min="0"
          max="100"
          step="0.1"
          value={seeking ? undefined : seekValue}
          aria-label="Seek"
          onPointerDown={() => setSeeking(true)}
          onPointerUp={() => setSeeking(false)}
          onChange={handleSeek}
        />
        <div className="pr">
          <span id="tcur">{formatTime(currentTime)}</span>
          <span id="tdur">{formatTime(duration)}</span>
        </div>
        <div className="pc tr">
          <button
            aria-label="Previous song"
            disabled={!hasPrev}
            onClick={() => onSelect(trackIndex - 1)}
          >
            ⏮
          </button>
          <button aria-label="Back 10 seconds" onClick={() => skipBy(-10)}>
            −10
          </button>
          <button
            id="pp"
            aria-label={playing ? "Pause" : "Play"}
            onClick={togglePlay}
          >
            {playing ? "❚❚" : "▶"}
          </button>
          <button aria-label="Forward 10 seconds" onClick={() => skipBy(10)}>
            +10
          </button>
          <button
            aria-label="Next song"
            disabled={!hasNext}
            onClick={() => onSelect(trackIndex + 1)}
          >
            ⏭
          </button>
        </div>
        <div className="pc">
          <button id="ps" aria-label="Stop" onClick={stopAudio}>
            ■
          </button>
          <button
            id="pm"
            aria-label={muted ? "Unmute" : "Mute"}
            onClick={toggleMute}
          >
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 9v6h4l5 4V5L8 9H4z" />
              <path className="w" d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" />
              <path className="x" d="M16 9l5 6M21 9l-5 6" />
            </svg>
          </button>
          {canSetVolume && (
            <input
              type="range"
              id="vol"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              aria-label="Volume"
              onChange={handleVolumeChange}
            />
          )}
        </div>
      </div>
    </>
  );
}
