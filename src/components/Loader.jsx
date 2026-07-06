import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap.js";
import { SPECTRUM_STOPS } from "../data/content.js";

// Boot sequence: a white beam charges up while the instrument "calibrates",
// then splits into seven spectral beams and the whole overlay peels away.
export default function Loader({ onDone, reduced }) {
  const root = useRef();

  useGSAP(
    () => {
      if (reduced) {
        gsap.set(root.current, { autoAlpha: 0 });
        onDone();
        return;
      }
      const pct = { v: 0 };
      const pctEl = root.current.querySelector(".loader-pct");
      const tl = gsap.timeline({
        defaults: { ease: "power3.inOut" },
        onComplete: onDone,
      });

      tl.to(".loader-beam-white", { scaleX: 1, duration: 1.3, ease: "power2.inOut" }, 0)
        .to(
          pct,
          {
            v: 100,
            duration: 1.3,
            ease: "power2.inOut",
            onUpdate: () => {
              pctEl.textContent = String(Math.round(pct.v)).padStart(3, "0") + "%";
            },
          },
          0
        )
        .set(".loader-label", { textContent: "DISPERSING" })
        .to(".loader-beam-split", { opacity: 1, duration: 0.12, stagger: 0.03 }, "<")
        .to(
          ".loader-beam-split",
          {
            rotation: (i) => (i - 3) * 7,
            duration: 0.7,
            ease: "back.out(1.6)",
            stagger: 0.04,
          },
          "<"
        )
        .to(".loader-beams", { scale: 1.6, opacity: 0, duration: 0.55, ease: "power2.in" }, "+=0.35")
        .to(".loader-meta", { opacity: 0, duration: 0.3 }, "<")
        .to(root.current, { yPercent: -100, duration: 0.8, ease: "power4.inOut" }, "<+0.15")
        .set(root.current, { display: "none" });
    },
    { scope: root, dependencies: [reduced] }
  );

  return (
    <div className="loader" ref={root} aria-hidden="true">
      <div className="loader-beams">
        <div className="loader-beam loader-beam-white" />
        {SPECTRUM_STOPS.map((c, i) => (
          <div
            key={i}
            className="loader-beam loader-beam-split"
            style={{ background: c, boxShadow: `0 0 12px ${c}` }}
          />
        ))}
      </div>
      <div className="loader-meta mono">
        <span className="loader-label">CALIBRATING OPTICS</span>
        <span className="loader-pct">000%</span>
      </div>
    </div>
  );
}
