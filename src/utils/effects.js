export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function burst(x, y, n = 8) {
  if (typeof document === "undefined" || prefersReducedMotion()) return;
  const glyphs = ["✦", "♥", "★", "✿"];
  for (let i = 0; i < n; i++) {
    const s = document.createElement("span");
    const a = Math.random() * 6.28;
    const d = 30 + Math.random() * 58;
    s.className = "sp";
    s.textContent = glyphs[(Math.random() * glyphs.length) | 0];
    s.style.cssText = `left:${x}px;top:${y}px;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d}px`;
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 900);
  }
}

export function spawnCelebration(n = 36) {
  if (typeof document === "undefined" || prefersReducedMotion()) return;
  const glyphs = ["♥", "✦", "🎉", "🎂", "❀", "✨"];
  const colors = ["#e6a3ae", "#f5c451", "#ffd1dc", "#ff8fab", "#fde68a"];
  for (let i = 0; i < n; i++) {
    const h = document.createElement("span");
    h.className = "h";
    h.textContent = glyphs[(Math.random() * glyphs.length) | 0];
    h.style.cssText = `left:${Math.random() * 100}vw;color:${
      colors[(Math.random() * colors.length) | 0]
    };font-size:${16 + Math.random() * 24}px;animation-delay:${Math.random() * 0.9}s`;
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 3800);
  }
}
