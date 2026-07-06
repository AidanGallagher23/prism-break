import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap.js";

// Custom cursor: a hot white core and a lagging spectral ring that
// swells over anything marked [data-cursor]. Fine pointers only.
export default function Cursor() {
  const dot = useRef();
  const ring = useRef();

  useEffect(() => {
    const dotX = gsap.quickTo(dot.current, "x", { duration: 0.12, ease: "power3" });
    const dotY = gsap.quickTo(dot.current, "y", { duration: 0.12, ease: "power3" });
    const ringX = gsap.quickTo(ring.current, "x", { duration: 0.45, ease: "power3" });
    const ringY = gsap.quickTo(ring.current, "y", { duration: 0.45, ease: "power3" });

    const move = (e) => {
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };
    const over = (e) => {
      const hot = e.target.closest("[data-cursor]");
      gsap.to(ring.current, {
        scale: hot ? 2.4 : 1,
        opacity: hot ? 1 : 0.6,
        duration: 0.3,
        ease: "power3",
      });
      gsap.to(dot.current, { scale: hot ? 0.4 : 1, duration: 0.3 });
    };
    const down = () => gsap.to(ring.current, { scale: 0.8, duration: 0.15 });
    const up = () => gsap.to(ring.current, { scale: 1, duration: 0.3, ease: "back.out(3)" });

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
    };
  }, []);

  return (
    <div className="cursor" aria-hidden="true">
      <div ref={ring} className="cursor-ring" />
      <div ref={dot} className="cursor-dot" />
    </div>
  );
}
