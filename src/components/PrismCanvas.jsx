import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollState, bandColorAt } from "../lib/state.js";
import { SPECTRUM_STOPS } from "../data/content.js";

// NOTE: all uniform animation mutates material.uniforms via ref — R3F's
// uniforms prop is only reliable for initial values, not live mutation.

// ── Starfield ────────────────────────────────────────────────

const starVert = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute float aSpeed;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vTwinkle;
  void main() {
    vColor = aColor;
    vTwinkle = 0.55 + 0.45 * sin(uTime * aSpeed + aPhase);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * uPixelRatio * (36.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

const starFrag = /* glsl */ `
  varying vec3 vColor;
  varying float vTwinkle;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.05, d) * vTwinkle;
    gl_FragColor = vec4(vColor, a);
  }
`;

function Starfield({ count, reduced }) {
  const group = useRef();
  const mat = useRef();

  const { positions, sizes, phases, speeds, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);
    const speeds = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    const tint = new THREE.Color();
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 2] = -2 - Math.random() * 11;
      sizes[i] = 0.6 + Math.random() * 2.4;
      phases[i] = Math.random() * Math.PI * 2;
      speeds[i] = 0.4 + Math.random() * 1.6;
      // ~1 in 5 stars carries a spectral tint; the rest stay near-white
      if (Math.random() < 0.2) {
        tint.set(SPECTRUM_STOPS[Math.floor(Math.random() * SPECTRUM_STOPS.length)]);
        tint.lerp(new THREE.Color("#ffffff"), 0.35);
      } else {
        tint.set("#ffffff").multiplyScalar(0.75 + Math.random() * 0.25);
      }
      colors[i * 3] = tint.r;
      colors[i * 3 + 1] = tint.g;
      colors[i * 3 + 2] = tint.b;
    }
    return { positions, sizes, phases, speeds, colors };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
    }),
    []
  );

  useFrame((_, delta) => {
    if (reduced) return;
    const u = mat.current?.uniforms;
    if (u) u.uTime.value += delta;
    const g = group.current;
    if (!g) return;
    // travel "up the spectrum": stars sink as the page scrolls down
    g.position.y = THREE.MathUtils.lerp(g.position.y, scrollState.progress * 6, 0.05);
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, scrollState.mouse.x * 0.06, 0.04);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -scrollState.mouse.y * 0.04, 0.04);
    g.rotation.z += delta * 0.004;
  });

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-aSize" args={[sizes, 1]} />
          <bufferAttribute attach="attributes-aPhase" args={[phases, 1]} />
          <bufferAttribute attach="attributes-aSpeed" args={[speeds, 1]} />
          <bufferAttribute attach="attributes-aColor" args={[colors, 3]} />
        </bufferGeometry>
        <shaderMaterial
          ref={mat}
          vertexShader={starVert}
          fragmentShader={starFrag}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

// ── Prism beam + nebula plane ────────────────────────────────

const beamFrag = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uAspect;
  uniform float uSpread;
  uniform float uBeam;
  uniform vec3 uBand;
  uniform vec2 uMouse;
  uniform vec3 uColors[7];

  float sdSegment(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
    return length(pa - ba * h);
  }
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 3; i++) {
      v += a * noise(p);
      p *= 2.1;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
    vec3 col = vec3(0.0);

    // ambient nebula tinted by the current spectral band
    float n = fbm(p * 1.5 + vec2(uTime * 0.02, -uTime * 0.014) + uMouse * 0.12);
    col += uBand * n * n * 0.22;

    if (uBeam > 0.003) {
      vec2 apex = vec2(-0.22, 0.06);
      float flick = 0.88 + 0.12 * noise(vec2(uTime * 2.2, 3.7));

      // incoming white beam from upper-left
      float d = sdSegment(p, vec2(-1.9, 0.44), apex);
      col += vec3(1.0, 0.985, 0.95)
        * (exp(-d * d * 22000.0) * 1.25 + exp(-d * d * 320.0) * 0.13)
        * uBeam * flick;

      // dispersed spectral fan
      for (int i = 0; i < 7; i++) {
        float fi = float(i);
        float ang = -0.21 + (fi - 3.0) * 0.088 * uSpread;
        vec2 dir = vec2(cos(ang), sin(ang));
        float dd = sdSegment(p, apex, apex + dir * 3.5);
        float fl = 0.82 + 0.18 * noise(vec2(uTime * (1.4 + fi * 0.17), fi * 7.31));
        col += uColors[i]
          * (exp(-dd * dd * 16000.0) * 1.05 + exp(-dd * dd * 380.0) * 0.16)
          * uBeam * uSpread * fl;
      }

      // hot spot at the prism apex
      col += vec3(1.0) * exp(-dot(p - apex, p - apex) * 160.0) * 0.55 * uBeam;
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;

const beamVert = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

function BeamPlane({ loaded, reduced }) {
  const mesh = useRef();
  const mat = useRef();
  const band = useMemo(() => new THREE.Color(), []);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAspect: { value: window.innerWidth / window.innerHeight },
      uSpread: { value: reduced ? 1 : 0 },
      uBeam: { value: reduced ? 0.55 : 0 },
      uBand: { value: new THREE.Color("#F2EFE9") },
      uMouse: { value: new THREE.Vector2() },
      uColors: { value: SPECTRUM_STOPS.map((c) => new THREE.Color(c)) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useFrame(({ viewport }, delta) => {
    if (mesh.current) mesh.current.scale.set(viewport.width, viewport.height, 1);
    const u = mat.current?.uniforms;
    if (!u) return;
    u.uAspect.value = viewport.width / viewport.height;
    if (reduced) return;
    u.uTime.value += delta;

    const p = scrollState.progress;
    // beams live in the hero, dissolve as the light disperses down-page
    const heroBeam = (loaded ? 1 : 0) * (1 - THREE.MathUtils.smoothstep(p, 0.03, 0.13));
    u.uBeam.value += (heroBeam - u.uBeam.value) * Math.min(delta * 2.2, 1);
    u.uSpread.value += ((loaded ? 1 : 0) - u.uSpread.value) * Math.min(delta * 1.6, 1);

    bandColorAt(p, band);
    u.uBand.value.lerp(band, Math.min(delta * 3, 1));
    u.uMouse.value.x += (scrollState.mouse.x - u.uMouse.value.x) * 0.04;
    u.uMouse.value.y += (scrollState.mouse.y - u.uMouse.value.y) * 0.04;
  });

  return (
    <mesh ref={mesh} position={[0, 0, 0]}>
      <planeGeometry />
      <shaderMaterial
        ref={mat}
        vertexShader={beamVert}
        fragmentShader={beamFrag}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

// ── Canvas wrapper ───────────────────────────────────────────

export default function PrismCanvas({ loaded, reduced, mobile }) {
  return (
    <div className="webgl" aria-hidden="true">
      <Canvas
        dpr={mobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        frameloop={reduced ? "demand" : "always"}
      >
        <Starfield count={mobile ? 700 : 2200} reduced={reduced} />
        <BeamPlane loaded={loaded} reduced={reduced} />
      </Canvas>
    </div>
  );
}
