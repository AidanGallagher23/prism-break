import { useEffect, useRef } from "react";
import { scrollState, wavelengthAt, useLenis } from "../lib/state.js";
import { gsap } from "../lib/gsap.js";

const LINKS = [
  { label: "WHO", target: "#who" },
  { label: "WORK", target: "#work" },
  { label: "PLAY", target: "#play" },
  { label: "OUT", target: "#out" },
];

// Fixed instrument header: prism mark, section links, live wavelength readout.
export default function Nav() {
  const lambda = useRef();
  const lenis = useLenis();

  useEffect(() => {
    const tick = () => {
      if (lambda.current) lambda.current.textContent = wavelengthAt(scrollState.progress);
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);

  const go = (target) => (e) => {
    e.preventDefault();
    const el = document.querySelector(target);
    if (!el) return;
    if (lenis?.current) lenis.current.scrollTo(el, { duration: 1.6 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="nav mono">
      <a href="#hero" className="nav-mark" onClick={go("#hero")} data-cursor>
        AG<span className="nav-mark-slash">⟋</span>PRISM
      </a>
      <nav className="nav-links">
        {LINKS.map((l) => (
          <a key={l.label} href={l.target} onClick={go(l.target)} data-cursor>
            {l.label}
          </a>
        ))}
      </nav>
      <span className="nav-lambda" ref={lambda}>
        λ 380nm
      </span>
    </header>
  );
}
