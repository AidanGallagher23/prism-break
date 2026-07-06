import { createContext, useContext } from "react";
import * as THREE from "three";
import { SPECTRUM_STOPS } from "../data/content.js";

// Mutable scroll state shared between DOM-land (GSAP) and the WebGL canvas —
// written every scroll tick, read every frame, never triggers React renders.
export const scrollState = {
  progress: 0, // 0..1 over the whole page
  velocity: 0, // lenis velocity, for skew/aberration effects
  mouse: { x: 0, y: 0 }, // -1..1, lerped by consumers
};

const stopColors = SPECTRUM_STOPS.map((hex) => new THREE.Color(hex));
const white = new THREE.Color("#F2EFE9");

// Current spectral color for a page progress value. The first ~8% of the
// page is "white light" (hero); after that we walk violet → red.
export function bandColorAt(progress, out = new THREE.Color()) {
  const t = THREE.MathUtils.clamp((progress - 0.08) / 0.84, 0, 1);
  if (progress < 0.06) return out.copy(white);
  const scaled = t * (stopColors.length - 1);
  const i = Math.min(Math.floor(scaled), stopColors.length - 2);
  out.lerpColors(stopColors[i], stopColors[i + 1], scaled - i);
  if (progress < 0.1) out.lerp(white, (0.1 - progress) / 0.04);
  return out;
}

// Wavelength readout for the nav: 380nm → 780nm across the page, "IR" past red.
export function wavelengthAt(progress) {
  const nm = Math.round(380 + THREE.MathUtils.clamp(progress, 0, 1) * 440);
  return nm > 750 ? `λ ${nm}nm · IR` : `λ ${nm}nm`;
}

export const LenisContext = createContext(null);
export const useLenis = () => useContext(LenisContext);
