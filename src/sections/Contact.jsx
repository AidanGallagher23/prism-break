import { useRef, useState } from "react";
import { gsap, useGSAP } from "../lib/gsap.js";
import { SITE, BANDS } from "../data/content.js";
import { scramble } from "../lib/scramble.js";
import { useLenis } from "../lib/state.js";

export default function Contact({ reduced }) {
  const root = useRef();
  const emailEl = useRef();
  const cancelRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const lenis = useLenis();

  useGSAP(
    () => {
      if (reduced) return;
      gsap.from(".contact-inner > *", {
        opacity: 0,
        y: 50,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
    },
    { scope: root, dependencies: [reduced] }
  );

  const onHover = () => {
    if (reduced) return;
    cancelRef.current?.();
    cancelRef.current = scramble(emailEl.current, SITE.email, { duration: 650 });
  };

  const copy = async (e) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
    }
  };

  const toTop = () => {
    if (lenis?.current) lenis.current.scrollTo(0, { duration: 2 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section id="contact" className="contact" ref={root}>
      <div className="contact-inner">
        <div className="band-label mono" style={{ color: BANDS.ir }}>
          BEYOND 750nm — INFRARED
        </div>
        <h2 className="contact-title display">
          YOU'VE SCROLLED PAST
          <br />
          THE VISIBLE SPECTRUM.
        </h2>
        <p className="contact-copy">
          Infrared: invisible to the eye, detectable as heat. Exactly the band where SCALES
          hunts for exoplanets — and where this site keeps its inbox. Say something warm.
        </p>
        <a
          className="contact-email display"
          href={`mailto:${SITE.email}`}
          onMouseEnter={onHover}
          onClick={copy}
          data-cursor
        >
          <span ref={emailEl}>{SITE.email}</span>
        </a>
        <div className={`contact-toast mono ${copied ? "is-on" : ""}`} aria-live="polite">
          {copied ? "COPIED TO CLIPBOARD — SIGNAL ACQUIRED" : "CLICK TO COPY · HOVER TO SCRAMBLE"}
        </div>
      </div>

      <footer className="footer mono">
        <span>© {new Date().getFullYear()} {SITE.name} — designed & over-engineered by hand</span>
        <span className="footer-rock">SOUNDTRACK: ROCK, LOUD</span>
        <button className="footer-top" onClick={toTop} data-cursor>
          RE-COLLIMATE ↑
        </button>
        <span>no photons were harmed · reduced-motion respected</span>
      </footer>
    </section>
  );
}
