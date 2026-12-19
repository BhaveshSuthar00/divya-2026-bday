"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/utils/effects";

function drawHeart(g, x, y, size, rot) {
  g.save();
  g.translate(x, y);
  g.rotate(rot);
  g.translate(0, -size * 0.5);

  const top = size * 0.3;
  g.beginPath();
  g.moveTo(0, top);
  g.bezierCurveTo(0, 0, -size / 2, 0, -size / 2, top);
  g.bezierCurveTo(
    -size / 2,
    (size + top) / 2,
    0,
    (size + top) * 0.72,
    0,
    size
  );
  g.bezierCurveTo(
    0,
    (size + top) * 0.72,
    size / 2,
    (size + top) / 2,
    size / 2,
    top
  );
  g.bezierCurveTo(size / 2, 0, 0, 0, 0, top);
  g.closePath();
  g.fill();
  g.restore();
}

export default function DustCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const cv = canvasRef.current;
    if (!cv) return;
    const g = cv.getContext("2d");
    if (!g) return;

    const particles = Array.from({ length: 38 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: 5 + Math.random() * 5.5, // small delicate hearts (5px–10.5px)
      v: 0.00005 + Math.random() * 0.00012,
      p: Math.random() * 6.28,
      rot: (Math.random() - 0.5) * 0.5, // slight natural tilt
      c: Math.random() > 0.35 ? "242,179,194" : "245,196,81", // mostly rose, some gold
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
        if (q.y < -0.04) {
          q.y = 1.04;
          q.x = Math.random();
        }
        const alpha = 0.18 + 0.32 * Math.sin(t / 800 + q.p) ** 2;
        const px = (q.x + Math.sin(t / 2200 + q.p) * 0.02) * W;
        const py = q.y * H;
        const tilt = q.rot + Math.sin(t / 1600 + q.p) * 0.18;

        g.fillStyle = `rgba(${q.c},${alpha})`;
        drawHeart(g, px, py, q.size * dpr, tilt);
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
