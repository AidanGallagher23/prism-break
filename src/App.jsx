import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./lib/gsap.js";
import { scrollState, LenisContext } from "./lib/state.js";
import { useReducedMotion, useIsMobile, useFinePointer } from "./lib/hooks.js";

import PrismCanvas from "./components/PrismCanvas.jsx";
import Loader from "./components/Loader.jsx";
import Cursor from "./components/Cursor.jsx";
import Nav from "./components/Nav.jsx";
import Marquee from "./components/Marquee.jsx";

import Hero from "./sections/Hero.jsx";
import Spectrum from "./sections/Spectrum.jsx";
import Worlds from "./sections/Worlds.jsx";
import OffClock from "./sections/OffClock.jsx";
import Elsewhere from "./sections/Elsewhere.jsx";
import Contact from "./sections/Contact.jsx";

export default function App() {
  const reduced = useReducedMotion();
  const mobile = useIsMobile();
  const finePointer = useFinePointer();
  const [loaded, setLoaded] = useState(false);
  const lenisRef = useRef(null);

  // Smooth scroll + shared scroll state
  useEffect(() => {
    if (reduced) {
      const onScroll = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        scrollState.progress = max > 0 ? window.scrollY / max : 0;
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }

    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
    lenisRef.current = lenis;
    lenis.on("scroll", (e) => {
      ScrollTrigger.update();
      scrollState.progress = e.limit > 0 ? e.scroll / e.limit : 0;
      scrollState.velocity = e.velocity;
    });
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  // Normalized mouse for the canvas parallax
  useEffect(() => {
    const onMove = (e) => {
      scrollState.mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      scrollState.mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // Lock scroll during the loader
  useEffect(() => {
    document.documentElement.classList.toggle("is-loading", !loaded);
    if (loaded) ScrollTrigger.refresh();
  }, [loaded]);

  return (
    <LenisContext.Provider value={lenisRef}>
      <PrismCanvas loaded={loaded} reduced={reduced} mobile={mobile} />
      <Loader onDone={() => setLoaded(true)} reduced={reduced} />
      <Nav />
      {finePointer && !reduced && <Cursor />}

      <main>
        <Hero loaded={loaded} reduced={reduced} mobile={mobile} />
        <Spectrum reduced={reduced} mobile={mobile} />
        <Marquee
          items={["LIGHT", "MASS", "CODE", "NOISE", "SPECTRA", "REPS"]}
          color="#45FFA0"
        />
        <Worlds reduced={reduced} mobile={mobile} />
        <Marquee
          items={["OFF THE CLOCK", "10×10", "CLEAN SHEETS", "WIPE DAY", "THE FACTORY MUST GROW", "WOLF CUT", "HOT TAKES"]}
          reverse
          color="#FF8A3D"
        />
        <OffClock reduced={reduced} mobile={mobile} />
        <Elsewhere reduced={reduced} mobile={mobile} />
        <Contact reduced={reduced} />
      </main>

      <div className="grain" aria-hidden="true" />
    </LenisContext.Provider>
  );
}
