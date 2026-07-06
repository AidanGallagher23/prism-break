import { useMemo, useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap.js";
import { WORLDS, BANDS, SPECTRUM_STOPS } from "../data/content.js";

// Fake spectrograph: bars with absorption dips, colored across the spectrum.
function CubeViz() {
  const bars = useMemo(() => {
    const out = [];
    for (let i = 0; i < 26; i++) {
      const t = i / 25;
      const dip = i % 7 === 3 || i % 11 === 5 ? 0.28 : 1;
      out.push({
        h: (0.35 + 0.55 * Math.abs(Math.sin(i * 1.7))) * dip,
        c: SPECTRUM_STOPS[Math.floor(t * (SPECTRUM_STOPS.length - 1))],
      });
    }
    return out;
  }, []);
  return (
    <div className="viz viz-cube">
      <div className="viz-cube-slices" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <div className="viz-cube-slice" key={i} style={{ "--i": i }} />
        ))}
      </div>
      <div className="viz-spectrum">
        {bars.map((b, i) => (
          <span
            key={i}
            className="viz-bar"
            style={{ "--h": b.h, background: b.c, "--d": `${i * 0.06}s` }}
          />
        ))}
      </div>
      <div className="viz-caption mono">SIMULATED CUBE — 1.9–5.3µm · K/L/M BANDS · NOT REAL. THAT'S THE POINT.</div>
    </div>
  );
}

// Generative pulse grid for Torrey Studio.
function GridViz() {
  const cells = useMemo(
    () => Array.from({ length: 48 }, () => ({ d: Math.random() * 4, on: Math.random() < 0.3 })),
    []
  );
  return (
    <div className="viz viz-grid" aria-hidden="true">
      {cells.map((c, i) => (
        <span
          key={i}
          className={`viz-cell ${c.on ? "is-on" : ""}`}
          style={{ "--d": `${c.d}s` }}
        />
      ))}
      <div className="viz-caption mono">REPLACE ME — swap for real Torrey Studio work</div>
    </div>
  );
}

export default function Worlds({ reduced, mobile }) {
  const root = useRef();

  useGSAP(
    () => {
      if (reduced) return;
      if (!mobile) {
        const track = root.current.querySelector(".worlds-track");
        const getX = () => -(track.scrollWidth - window.innerWidth);
        gsap.to(track, {
          x: getX,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${track.scrollWidth - window.innerWidth}`,
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        });
      } else {
        gsap.utils.toArray(".world").forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            y: 60,
            duration: 0.9,
            scrollTrigger: { trigger: el, start: "top 85%" },
          });
        });
      }
    },
    { scope: root, dependencies: [reduced, mobile] }
  );

  return (
    <section id="work" className="worlds" ref={root}>
      <div className="worlds-track">
        <div className="worlds-intro">
          <div className="band-label mono" style={{ color: BANDS.green }}>
            BAND 02 / 495–570nm — GREEN · PEAK EYE SENSITIVITY
          </div>
          <h2 className="worlds-title display">
            TWO ONGOING
            <br />
            EXPERIMENTS
          </h2>
          <p className="worlds-hint mono">{mobile ? "KEEP SCROLLING ↓" : "SCROLL → SIDEWAYS"}</p>
        </div>

        {WORLDS.map((w) => (
          <article className="world" key={w.id}>
            <div className="world-text">
              <div className="world-kicker mono" style={{ color: BANDS.green }}>
                {w.kicker}
              </div>
              <h3 className="world-name display">{w.title}</h3>
              <p className="world-lede">{w.lede}</p>
              <p className="world-body">{w.body}</p>
              <div className="world-tags mono">
                {w.tags.map((t, i) => (
                  <span key={i}>{t}</span>
                ))}
              </div>
              {w.link && (
                <a className="world-link mono" href={w.link.url} data-cursor>
                  {w.link.label} →
                </a>
              )}
            </div>
            <div className="world-viz">{w.viz === "cube" ? <CubeViz /> : <GridViz />}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
