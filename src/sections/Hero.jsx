import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap.js";
import { SITE } from "../data/content.js";

// Chromatic title line: white base + R/G/B ghost layers that separate
// with cursor movement and scroll velocity.
function GhostLine({ text }) {
  return (
    <span className="hero-line">
      <span className="hero-layer hero-layer-r" aria-hidden="true">{text}</span>
      <span className="hero-layer hero-layer-g" aria-hidden="true">{text}</span>
      <span className="hero-layer hero-layer-b" aria-hidden="true">{text}</span>
      <span className="hero-layer hero-layer-base">{text}</span>
    </span>
  );
}

export default function Hero({ loaded, reduced, mobile }) {
  const root = useRef();

  useGSAP(
    () => {
      if (reduced || !loaded) return;

      // entrance: lines rise in while gaining font weight & width
      const weight = { wght: 100, wdth: 62 };
      gsap.set(root.current, { "--wght": 100, "--wdth": 62 });
      gsap
        .timeline({ defaults: { ease: "power4.out" } })
        .from(".hero-line", { yPercent: 118, duration: 1.3, stagger: 0.14 }, 0.1)
        .to(
          weight,
          {
            wght: 810,
            wdth: 112,
            duration: 1.6,
            ease: "power2.inOut",
            onUpdate: () => {
              gsap.set(root.current, { "--wght": weight.wght, "--wdth": weight.wdth });
            },
          },
          0.25
        )
        .from(".hero-meta, .hero-sub, .hero-scroll", { opacity: 0, y: 18, stagger: 0.08, duration: 0.7 }, 0.9);

      // cursor → chromatic separation (desktop only)
      if (!mobile) {
        const make = (sel, mult) => ({
          x: gsap.quickTo(sel, "x", { duration: 0.5, ease: "power3" }),
          y: gsap.quickTo(sel, "y", { duration: 0.5, ease: "power3" }),
          mult,
        });
        const layers = [
          make(".hero-layer-r", 26),
          make(".hero-layer-g", -18),
          make(".hero-layer-b", 12),
        ];
        const onMove = (e) => {
          const nx = (e.clientX / window.innerWidth - 0.5) * 2;
          const ny = (e.clientY / window.innerHeight - 0.5) * 2;
          layers.forEach((l) => {
            l.x(nx * l.mult);
            l.y(ny * l.mult * 0.6);
          });
        };
        window.addEventListener("mousemove", onMove);
        return () => window.removeEventListener("mousemove", onMove);
      }
    },
    { scope: root, dependencies: [loaded, reduced, mobile] }
  );

  // exit: the title itself disperses as you scroll off the hero
  useGSAP(
    () => {
      if (reduced) return;
      gsap.to(".hero-inner", {
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
        letterSpacing: "0.18em",
        opacity: 0,
        y: -120,
        ease: "none",
      });
    },
    { scope: root, dependencies: [reduced] }
  );

  return (
    <section id="hero" className="hero" ref={root}>
      <div className="hero-inner">
        <div className="hero-meta mono hero-meta-tl">
          INSTRUMENT: PERSONALITY / v1.0
          <br />
          SPECTRAL TYPE: G2V-ADJACENT
        </div>
        <div className="hero-meta mono hero-meta-tr">
          SAN DIEGO, CA — VIA TORRANCE
          <br />
          32.77°N · 117.19°W
        </div>

        <h1 className="hero-title display" aria-label={SITE.name}>
          <span className="hero-mask"><GhostLine text={SITE.firstName} /></span>
          <span className="hero-mask"><GhostLine text={SITE.lastName} /></span>
        </h1>

        <p className="hero-sub mono">
          {SITE.taglines.join("  /  ")}
        </p>
        <div className="hero-scroll mono">
          <span className="hero-scroll-arrow">▾</span> SCROLL TO DISPERSE — 380nm → ∞
        </div>
      </div>
    </section>
  );
}
