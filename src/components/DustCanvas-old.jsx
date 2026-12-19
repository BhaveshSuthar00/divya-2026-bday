"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/utils/effects";

export default function DustCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const cv = canvasRef.current;
    if (!cv) return;
    const g = cv.getContext("2d");
    if (!g) return;

    const particles = Array.from({ length: 48 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.7 + Math.random() * 1.9,
      v: 0.00006 + Math.random() * 0.00014,
      p: Math.random() * 6.28,
      c: Math.random() > 0.55 ? "242,179,194" : "245,196,81",
    }));

    let W = 0;
    let H = 0;
    let dpr = window.devicePixelRatio || 1;
    let rafId = 0;

    const resize = () => {
      dpr = window.devicePixelRatio || 1;
      W = cv.width = window.innerWidth * dpr;
      H = cv.height = window.innerHeight * dpr;
    };

    resize();
    window.addEventListener("resize", resize);

    const frame = (t) => {
      g.clearRect(0, 0, W, H);
      for (const q of particles) {
        q.y -= q.v * 16;
        if (q.y < -0.02) {
          q.y = 1.02;
          q.x = Math.random();
        }
        g.fillStyle = `rgba(${q.c},${0.22 + 0.35 * Math.sin(t / 700 + q.p) ** 2})`;
        g.beginPath();
        g.arc(
          (q.x + Math.sin(t / 2000 + q.p) * 0.02) * W,
          q.y * H,
          q.r * dpr,
          0,
          6.28
        );
        g.fill();
      }
      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas id="dust" ref={canvasRef} aria-hidden="true" />;
}
