import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "../lib/gsap.js";
import { OFF_CLOCK, BANDS } from "../data/content.js";
import { scramble } from "../lib/scramble.js";

// ── Card visualizations ──────────────────────────────────────

// German Volume Training: a 10×10 grid that fills rep by rep.
function GvtViz() {
  return (
    <div className="viz-gvt" aria-hidden="true">
      {Array.from({ length: 100 }, (_, i) => (
        <span className="gvt-cell" key={i} />
      ))}
    </div>
  );
}

// Rust inventory hotbar.
const LOOT = ["SCRAP", "WOOD ×1k", "SULFUR", "MEDS", "C4", "AK", "PICKAXE", "TC"];
function InventoryViz() {
  return (
    <div className="viz-inv mono" aria-hidden="true">
      {LOOT.map((l, i) => (
        <span className="inv-slot" key={l} style={{ "--d": `${i * 0.4}s` }}>
          {l}
        </span>
      ))}
    </div>
  );
}

// Goalkeeper shot map: nine zones, saves flash across them.
const ZONES = ["TL", "T", "TR", "L", "C", "R", "BL", "B", "BR"];
function KeeperViz() {
  return (
    <div className="viz-keeper mono" aria-hidden="true">
      {ZONES.map((z, i) => (
        <span className="keeper-zone" key={z} style={{ "--d": `${i * 0.7}s` }}>
          {z}
        </span>
      ))}
      <div className="viz-caption">SHOT MAP — SAVES CLAIMED: ALL OF THEM</div>
    </div>
  );
}

// Conveyor belt of resources, forever in motion.
const BELT = ["ORE", "PLATE", "GEAR", "CIRCUIT", "SCIENCE", "ROCKET"];
function BeltViz() {
  const row = [...BELT, ...BELT];
  return (
    <div className="viz-belt" aria-hidden="true">
      <div className="belt-track mono">
        {row.map((item, i) => (
          <span className="belt-item" key={i}>
            {item}
          </span>
        ))}
      </div>
      <div className="viz-caption mono">PRODUCTION CHAIN — THROUGHPUT: NEVER ENOUGH</div>
    </div>
  );
}

// Coil: an SVG spiral that draws itself as it enters view.
function CoilViz() {
  const path = useRef();
  useGSAP(() => {
    const el = path.current;
    const len = el.getTotalLength();
    gsap.fromTo(
      el,
      { strokeDasharray: len, strokeDashoffset: len },
      {
        strokeDashoffset: 0,
        duration: 2.2,
        ease: "power2.inOut",
        scrollTrigger: { trigger: el, start: "top 90%" },
      }
    );
  });
  return (
    <div className="viz-coil" aria-hidden="true">
      <svg viewBox="0 0 200 80">
        <path
          ref={path}
          d="M4 40 C 14 8, 28 8, 38 40 S 62 72, 72 40 S 96 8, 106 40 S 130 72, 140 40 S 164 8, 174 40 S 188 60, 196 44"
          fill="none"
          stroke={BANDS.orange}
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
      <div className="viz-caption mono">CURL PATTERN 4a/4b — LENGTH: COMPOUNDING</div>
    </div>
  );
}

// Debate: cycling hot takes with a scramble transition.
function TakesViz({ takes }) {
  const [idx, setIdx] = useState(0);
  const el = useRef();
  useEffect(() => {
    const cancel = scramble(el.current, takes[idx], { duration: 550 });
    return cancel;
  }, [idx, takes]);
  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % takes.length), 4200);
    return () => clearInterval(id);
  }, [takes]);
  return (
    <div className="viz-takes">
      <p className="take mono" ref={el} />
      <button
        className="take-btn mono"
        data-cursor
        onClick={() => setIdx((i) => (i + 1) % takes.length)}
      >
        NEXT TAKE ↻
      </button>
    </div>
  );
}

// ── Card + section ───────────────────────────────────────────

function Card({ item, mobile, reduced }) {
  const root = useRef();

  useGSAP(
    () => {
      if (mobile || reduced) return;
      const rx = gsap.quickTo(root.current, "rotationX", { duration: 0.5, ease: "power3" });
      const ry = gsap.quickTo(root.current, "rotationY", { duration: 0.5, ease: "power3" });
      const el = root.current;
      const move = (e) => {
        const r = el.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        rx(-ny * 7);
        ry(nx * 9);
        el.style.setProperty("--gx", `${(nx + 0.5) * 100}%`);
        el.style.setProperty("--gy", `${(ny + 0.5) * 100}%`);
      };
      const leave = () => {
        rx(0);
        ry(0);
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

  // GVT grid fill when the lift card enters view
  useGSAP(
    () => {
      if (item.viz !== "gvt") return;
      const cells = gsap.utils.toArray(".gvt-cell");
      if (reduced) {
        gsap.set(cells, { opacity: 1 });
        return;
      }
      gsap.fromTo(
        cells,
        { opacity: 0.08, scale: 0.5 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.35,
          stagger: { each: 0.018, grid: [10, 10], from: "start" },
          ease: "power1.out",
          scrollTrigger: { trigger: root.current, start: "top 75%" },
        }
      );
    },
    { scope: root, dependencies: [reduced] }
  );

  return (
    <article className={`card card-${item.viz}`} ref={root}>
      <div className="card-head mono">
        <span>{item.num}</span>
        <span>{item.stat.label}: {item.stat.value}</span>
      </div>
      <h3 className="card-title display">{item.title}</h3>
      <p className="card-sub">{item.sub}</p>
      <p className="card-body">{item.body}</p>
      <div className="card-viz">
        {item.viz === "gvt" && <GvtViz />}
        {item.viz === "keeper" && <KeeperViz />}
        {item.viz === "inventory" && <InventoryViz />}
        {item.viz === "belt" && <BeltViz />}
        {item.viz === "coil" && <CoilViz />}
        {item.viz === "takes" && <TakesViz takes={item.takes} />}
      </div>
      <div className="card-glare" aria-hidden="true" />
    </article>
  );
}

export default function OffClock({ reduced, mobile }) {
  const root = useRef();

  useGSAP(
    () => {
      if (reduced) return;
      gsap.from(".card", {
        opacity: 0,
        y: 90,
        rotation: (i) => (i % 2 ? 1.5 : -1.5),
        duration: 1,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: ".offclock-grid", start: "top 80%" },
      });
    },
    { scope: root, dependencies: [reduced] }
  );

  return (
    <section id="play" className="offclock" ref={root}>
      <div className="band-label mono" style={{ color: BANDS.orange }}>
        BAND 03 / 590–620nm — ORANGE · OFF THE CLOCK
      </div>
      <h2 className="offclock-title display">
        THE PARTS THAT DON'T
        <br />
        FIT ON A RESUME
      </h2>
      <div className="offclock-grid">
        {OFF_CLOCK.map((item) => (
          <Card key={item.id} item={item} mobile={mobile} reduced={reduced} />
        ))}
      </div>
    </section>
  );
}
