import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "../lib/gsap.js";
import { BIO_STATEMENTS, BANDS } from "../data/content.js";

// "Who I am" — a pinned chamber. Statements surface one at a time while a
// wavelength readout climbs through the violet band.
export default function Spectrum({ reduced, mobile }) {
  const root = useRef();

  useGSAP(
    () => {
      if (reduced || mobile) {
        // calm fallback: statements stack and fade in on entry
        gsap.utils.toArray(".spec-statement").forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            y: reduced ? 0 : 40,
            duration: 0.8,
            scrollTrigger: { trigger: el, start: "top 85%" },
          });
        });
        return;
      }

      const statements = gsap.utils.toArray(".spec-statement");
      const nmEl = root.current.querySelector(".spec-nm");
      const nm = { v: 380 };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: `+=${statements.length * 90}%`,
          pin: true,
          scrub: 0.8,
        },
      });

      statements.forEach((el, i) => {
        const em = el.querySelector("em");
        tl.fromTo(
          el,
          { opacity: 0, yPercent: 24, filter: "blur(10px)" },
          { opacity: 1, yPercent: 0, filter: "blur(0px)", duration: 1 },
          i * 3
        )
          .fromTo(
            em,
            { "--wght": 250 },
            { "--wght": 850, duration: 1.4, ease: "power2.inOut" },
            i * 3 + 0.3
          )
          .to(
            el,
            { opacity: 0, yPercent: -24, filter: "blur(10px)", duration: 1 },
            i * 3 + 2
          );
      });

      tl.to(
        nm,
        {
          v: 450,
          duration: statements.length * 3,
          ease: "none",
          onUpdate: () => {
            nmEl.textContent = `${Math.round(nm.v)}nm`;
          },
        },
        0
      );
    },
    { scope: root, dependencies: [reduced, mobile] }
  );

  return (
    <section id="who" className="spec" ref={root}>
      <div className="spec-stage">
        <div className="band-label mono" style={{ color: BANDS.violet }}>
          BAND 01 / 380–450nm — VIOLET · HIGHEST ENERGY FIRST
        </div>
        <div className="spec-statements">
          {BIO_STATEMENTS.map((s, i) => (
            <p className="spec-statement display" key={i}>
              {s.pre && <span>{s.pre} </span>}
              <em style={{ color: BANDS.violet }}>{s.em}</em>
              {s.post && <span> {s.post}</span>}
            </p>
          ))}
        </div>
        <div className="spec-readout mono">
          <span>DETECTOR: BIO</span>
          <span className="spec-nm">380nm</span>
        </div>
      </div>
    </section>
  );
}
