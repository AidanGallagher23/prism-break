// Tiny text scrambler (no Club GSAP plugins needed).
// Returns a cancel function.
const GLYPHS = "!<>-_\\/[]{}—=+*^?#λΔ∫Ω";

export function scramble(el, finalText, { duration = 700, fps = 30 } = {}) {
  const chars = finalText.split("");
  const start = performance.now();
  let raf;
  const tick = (now) => {
    const t = Math.min((now - start) / duration, 1);
    const settled = Math.floor(t * chars.length);
    el.textContent = chars
      .map((c, i) => {
        if (i < settled || c === " ") return c;
        return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      })
      .join("");
    if (t < 1) raf = requestAnimationFrame(tick);
    else el.textContent = finalText;
  };
  raf = requestAnimationFrame(tick);
  return () => {
    cancelAnimationFrame(raf);
    el.textContent = finalText;
  };
}
