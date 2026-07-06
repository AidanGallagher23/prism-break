import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap.js";
import { ELSEWHERE, BANDS } from "../data/content.js";

function Row({ item, index, mobile, reduced }) {
  const root = useRef();

  // magnetic pull on desktop
  useGSAP(
    () => {
      if (mobile || reduced) return;
      const el = root.current;
      const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
      const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
      const move = (e) => {
        const r = el.getBoundingClientRect();
        x(((e.clientX - r.left) / r.width - 0.5) * 24);
        y(((e.clientY - r.top) / r.height - 0.5) * 14);
      };
      const leave = () => {
        x(0);
        y(0);
      };
      el.addEventListener("mousemove", move);
      el.addEventListener("mouseleave", leave);
      return () => {
        el.removeEventListener("mousemove", move);
        el.removeEventListener("mouseleave", leave);
      };
    },
    { scope: root, dependencies: [mobile, reduced] }
  );

  return (
    <a
      ref={root}
      className={`else-row ${item.big ? "is-big" : ""}`}
      href={item.url}
      target="_blank"
      rel="noreferrer"
      data-cursor
    >
      <span className="else-num mono">{String(index + 1).padStart(2, "0")}</span>
      <span className="else-label display">{item.label}</span>
      <span className="else-sub mono">{item.sub}</span>
      <span className="else-arrow display" aria-hidden="true">↗</span>
    </a>
  );
}

export default function Elsewhere({ reduced, mobile }) {
  const root = useRef();

  useGSAP(
    () => {
      if (reduced) return;
      gsap.from(".else-row", {
        opacity: 0,
        x: -60,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
    },
    { scope: root, dependencies: [reduced] }
  );

  return (
    <section id="out" className="elsewhere" ref={root}>
      <div className="band-label mono" style={{ color: BANDS.red }}>
        BAND 04 / 620–750nm — RED · LONGER WAVELENGTHS, LOWER ENERGY
      </div>
      <h2 className="else-title display">
        CALMER VERSIONS
        <br />
        OF ME EXIST
      </h2>
      <p className="else-hint mono">
        want the resume version? it's the first link. it has bullet points. it behaves.
      </p>
      <div className="else-list">
        {ELSEWHERE.map((item, i) => (
          <Row key={item.label} item={item} index={i} mobile={mobile} reduced={reduced} />
        ))}
      </div>
    </section>
  );
}
