import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/*
  Scroll-driven 3D night world (in the spirit of oussamaaz.dev).
  The camera flies forward through one persistent scene as you scroll:

    Overview      → a glowing particle RING floats above a still lake, framed by the portrait
    Work          → the camera glides up to the ring and through it
    Experience    → flying low over the lake between mountain ridges, everything mirrored in the water
    Stack         → rising over a field of dark blocks …
    Achievements  → … as towers grow out of it
    Contact       → looking out at the far range, the moon and the night sky

  Every layer except stars and water is drawn twice: once normally, once mirrored
  below y = 0 with ripples, which is the lake reflection.
  Purely decorative: fixed behind the page, no pointer events.
*/

const STAGE_IDS = ['overview', 'work', 'experience', 'stack', 'achievements', 'contact'];
const FOV = 45;
const RING_C = [0, 2.6, 0];
const RING_R = 2.2;
const HERO_DIST = 6.4;

// Camera keyframes per stage (stage 0 is computed so the ring frames the portrait).
const KEYS = [
  null,
  { pos: [0, 2.55, 4.2], tgt: [0, 2.4, -20] },
  { pos: [0.6, 1.25, -16], tgt: [-0.8, 1.6, -40] },
  { pos: [0, 6.5, -36], tgt: [0, 0.6, -62] },
  { pos: [4.5, 2.8, -51.9], tgt: [-2, 3.2, -72] },
  { pos: [0, 9, -66], tgt: [0, 11, -150] },
];

// Per-layer look. kind: 0 terrain · 1 ring · 2 stars · 3 towers · 4 water · 5 moon
const LAYERS = {
  stars: { kind: 2, size: 1, reflect: false, dark: { a: '#bcd2ff', b: '#ffffff', o: 0.95 }, light: { a: '#7b93c4', b: '#4a64a0', o: 0 } },
  terrain: { kind: 0, size: 30, reflect: true, dark: { a: '#1d3c8a', b: '#a9c9ff', o: 0.55 }, light: { a: '#a4b6da', b: '#1e3a78', o: 0.6 } },
  water: { kind: 4, size: 20, reflect: false, dark: { a: '#2a58c4', b: '#9cc8ff', o: 0.55 }, light: { a: '#5b7fc4', b: '#1e3a78', o: 0.4 } },
  ring: { kind: 1, size: 26, reflect: true, dark: { a: '#4ea2ff', b: '#eef7ff', o: 1 }, light: { a: '#2563eb', b: '#0b1f4d', o: 0.85 } },
  towers: { kind: 3, size: 26, reflect: true, dark: { a: '#2a4794', b: '#a3e0ff', o: 0.75 }, light: { a: '#8fa3cc', b: '#1e3a78', o: 0.65 } },
  moon: { kind: 5, size: 70, reflect: true, dark: { a: '#8fa9e6', b: '#f4f8ff', o: 0.85 }, light: { a: '#f5c38a', b: '#f08a4b', o: 0.6 } },
};

const vertexShader = /* glsl */ `
uniform float uTime;
uniform float uSize;
uniform float uPixelRatio;
uniform float uReflect;
uniform float uKind;
uniform float uRise;
uniform float uOpacity;
uniform vec3 uCenter;
attribute float aRandom;
attribute float aTint;
attribute float aRise;
varying float vAlpha;
varying float vTint;

void main() {
  vec3 p = position;
  float alpha = 0.35 + aRandom * 0.65;

  if (uKind > 0.5 && uKind < 1.5) {
    // Ring: particles orbit the centre at different speeds and the ring breathes
    vec2 d = p.xy - uCenter.xy;
    float ang = uTime * (0.04 + aRandom * 0.12);
    float c = cos(ang);
    float s = sin(ang);
    d = mat2(c, -s, s, c) * d;
    d *= 1.0 + 0.02 * sin(uTime * 1.3 + aRandom * 12.0);
    p.xy = uCenter.xy + d;
    p.z += sin(uTime * 0.9 + aRandom * 20.0) * 0.04;
  } else if (uKind > 1.5 && uKind < 2.5) {
    // Stars twinkle
    alpha *= max(0.0, 0.45 + 0.55 * sin(uTime * (0.8 + aRandom * 2.5) + aRandom * 40.0));
  } else if (uKind > 2.5 && uKind < 3.5) {
    // Towers grow out of the block field
    if (aRise > 0.5) p.y *= mix(0.06, 1.0, uRise);
    alpha *= mix(0.5, 1.0, aTint);
  } else if (uKind > 3.5 && uKind < 4.5) {
    // Water surface shimmer
    float w = 0.5 + 0.5 * sin(p.x * 0.7 + uTime * 1.1 + aRandom * 6.28) * sin(p.z * 0.5 - uTime * 0.6);
    alpha *= 0.12 + 0.88 * w * w;
  }

  if (uReflect > 0.5) {
    // Mirror below the waterline with ripples, fading with depth
    p.y = -p.y;
    p.x += sin(p.y * 5.0 + uTime * 1.6 + p.z * 0.4) * 0.05 * min(-p.y, 3.0);
    alpha *= 0.3 * exp(p.y * 0.18);
  }

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float depth = -mv.z;

  if (uKind > 1.5 && uKind < 2.5) {
    gl_PointSize = (0.8 + aRandom * 1.6) * uPixelRatio;
  } else {
    gl_PointSize = clamp(uSize * (0.6 + aRandom * 0.8) * uPixelRatio / max(depth, 0.1), 0.0, 8.0 * uPixelRatio);
  }

  // Atmospheric fade with distance (stars and moon are exempt)
  if (uKind < 1.5 || (uKind > 2.5 && uKind < 4.5)) alpha *= 1.0 - smoothstep(110.0, 190.0, depth);
  alpha *= smoothstep(0.3, 1.6, depth);

  vAlpha = alpha * uOpacity;
  vTint = aTint;
}
`;

const fragmentShader = /* glsl */ `
uniform vec3 uColorA;
uniform vec3 uColorB;
varying float vAlpha;
varying float vTint;
void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float soft = smoothstep(0.5, 0.05, d);
  gl_FragColor = vec4(mix(uColorA, uColorB, clamp(vTint, 0.0, 1.0)), soft * vAlpha);
}
`;

/* ─────────── World construction (CPU, once) ─────────── */
const rand = (a, b) => a + Math.random() * (b - a);
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
const sstep = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function terrainHeight(x, z) {
  const n =
    Math.abs(Math.sin(x * 0.35 + Math.sin(z * 0.21) * 1.7) * Math.cos(z * 0.27 + x * 0.11)) +
    0.5 * Math.abs(Math.sin(x * 0.9 + z * 0.63)) +
    0.25 * Math.abs(Math.sin(x * 2.1 - z * 1.7));
  // Valley: open water in the middle, widening where the block field sits
  const inner = 4 + 11 * sstep(-40, -50, z);
  const sides = sstep(inner, inner + 7, Math.abs(x)) * n * (2.4 + Math.abs(x) * 0.12);
  // Big range on the horizon
  const back = sstep(-88, -102, z) * n * 6;
  return Math.max(sides, back);
}

function makeGeometry(pos, rnd, tint, rise) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aRandom', new THREE.BufferAttribute(rnd, 1));
  g.setAttribute('aTint', new THREE.BufferAttribute(tint, 1));
  g.setAttribute('aRise', new THREE.BufferAttribute(rise || new Float32Array(rnd.length), 1));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, -60), 400);
  return g;
}

function buffers(n) {
  return { pos: new Float32Array(n * 3), rnd: new Float32Array(n), tint: new Float32Array(n), rise: new Float32Array(n) };
}

function buildStars(n) {
  const b = buffers(n);
  for (let i = 0; i < n; i++) {
    const u = Math.random() * Math.PI * 2;
    const el = Math.asin(rand(0.03, 1)); // above the horizon
    const R = 180;
    b.pos[i * 3] = Math.cos(el) * Math.cos(u) * R;
    b.pos[i * 3 + 1] = Math.sin(el) * R;
    b.pos[i * 3 + 2] = Math.cos(el) * Math.sin(u) * R - 60;
    b.rnd[i] = Math.random();
    b.tint[i] = Math.random();
  }
  return makeGeometry(b.pos, b.rnd, b.tint);
}

function buildTerrain(n) {
  const b = buffers(n);
  let i = 0;
  let guard = 0;
  while (i < n && guard < n * 40) {
    guard++;
    const x = rand(-34, 34);
    const z = rand(-130, 18);
    const h = terrainHeight(x, z);
    if (h < 0.25 || Math.random() > Math.min(1, h / 3) + 0.12) continue;
    b.pos[i * 3] = x;
    b.pos[i * 3 + 1] = h;
    b.pos[i * 3 + 2] = z;
    b.rnd[i] = Math.random();
    b.tint[i] = Math.min(1, Math.pow(h / 7, 1.3));
    i++;
  }
  return makeGeometry(b.pos.subarray(0, i * 3), b.rnd.subarray(0, i), b.tint.subarray(0, i), b.rise.subarray(0, i));
}

function buildWater(n) {
  const b = buffers(n);
  let i = 0;
  let guard = 0;
  while (i < n && guard < n * 20) {
    guard++;
    const x = rand(-30, 30);
    const z = rand(-95, 18);
    if (terrainHeight(x, z) > 0.3) continue;
    b.pos[i * 3] = x;
    b.pos[i * 3 + 1] = 0;
    b.pos[i * 3 + 2] = z;
    b.rnd[i] = Math.random();
    b.tint[i] = Math.random() * 0.5;
    i++;
  }
  return makeGeometry(b.pos.subarray(0, i * 3), b.rnd.subarray(0, i), b.tint.subarray(0, i), b.rise.subarray(0, i));
}

function buildRing(n) {
  const b = buffers(n);
  for (let i = 0; i < n; i++) {
    const u = Math.random() * Math.PI * 2;
    const core = Math.random() < 0.65;
    const r = RING_R + gauss() * (core ? 0.04 : 0.38);
    b.pos[i * 3] = RING_C[0] + Math.cos(u) * r;
    b.pos[i * 3 + 1] = RING_C[1] + Math.sin(u) * r;
    b.pos[i * 3 + 2] = RING_C[2] + gauss() * (core ? 0.05 : 0.3);
    b.rnd[i] = Math.random();
    b.tint[i] = core ? 0.65 + Math.random() * 0.35 : Math.random() * 0.35;
  }
  return makeGeometry(b.pos, b.rnd, b.tint);
}

function buildTowers(n) {
  // Box list: short dark blocks everywhere, with some cells holding tall towers
  const boxes = [];
  for (let x = -13; x <= 13; x += 1.4) {
    for (let z = -80; z <= -50; z += 1.4) {
      const tower = Math.random() < 0.28;
      const h = tower ? 2.5 + Math.pow(Math.random(), 2) * 6.5 : rand(0.2, 0.6);
      const w = rand(0.75, 1.0);
      boxes.push({ x: x + rand(-0.1, 0.1), z: z + rand(-0.1, 0.1), w, h, tower, len: 4 * h + 8 * w });
    }
  }
  let acc = 0;
  for (const bx of boxes) {
    acc += bx.len * (bx.tower ? 1.6 : 1);
    bx.cum = acc;
  }
  const pick = () => {
    const t = Math.random() * acc;
    let lo = 0;
    let hi = boxes.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (boxes[mid].cum < t) lo = mid + 1;
      else hi = mid;
    }
    return boxes[lo];
  };

  const b = buffers(n);
  for (let i = 0; i < n; i++) {
    const bx = pick();
    const hw = bx.w / 2;
    let x;
    let y;
    let z;
    const r = Math.random() * bx.len;
    if (bx.tower && Math.random() < 0.2) {
      // sparse "window" points on a side face
      const face = Math.floor(Math.random() * 4);
      const along = rand(-hw, hw);
      y = Math.random() * bx.h;
      x = bx.x + (face === 0 ? hw : face === 1 ? -hw : along);
      z = bx.z + (face === 2 ? hw : face === 3 ? -hw : along);
    } else if (r < 4 * bx.h) {
      // vertical edges
      const c = Math.floor(Math.random() * 4);
      x = bx.x + (c & 1 ? hw : -hw);
      z = bx.z + (c & 2 ? hw : -hw);
      y = Math.random() * bx.h;
    } else {
      // horizontal edges (bottom or top)
      y = Math.random() < 0.5 ? 0 : bx.h;
      const along = rand(-hw, hw);
      const e = Math.floor(Math.random() * 4);
      x = bx.x + (e === 0 ? hw : e === 1 ? -hw : along);
      z = bx.z + (e === 2 ? hw : e === 3 ? -hw : along);
    }
    b.pos[i * 3] = x;
    b.pos[i * 3 + 1] = y;
    b.pos[i * 3 + 2] = z;
    b.rnd[i] = Math.random();
    b.tint[i] = bx.tower ? Math.min(1, 0.25 + (y / bx.h) * 0.75) : 0.08;
    b.rise[i] = bx.tower ? 1 : 0;
  }
  return makeGeometry(b.pos, b.rnd, b.tint, b.rise);
}

function buildMoon(n) {
  const b = buffers(n);
  const C = [0, 30, -150];
  const R = 6;
  for (let i = 0; i < n; i++) {
    const u = Math.random() * Math.PI * 2;
    const disc = Math.random() < 0.7;
    const r = disc ? R * Math.sqrt(Math.random()) : R * (1 + Math.pow(Math.random(), 2) * 1.3);
    b.pos[i * 3] = C[0] + Math.cos(u) * r;
    b.pos[i * 3 + 1] = C[1] + Math.sin(u) * r;
    b.pos[i * 3 + 2] = C[2];
    b.rnd[i] = Math.random();
    b.tint[i] = disc ? 0.6 + Math.random() * 0.4 : 0.1 * Math.random();
  }
  return makeGeometry(b.pos, b.rnd, b.tint);
}

export function buildWorld(scale = 1) {
  const s = (n) => Math.max(200, Math.round(n * scale));
  return {
    stars: buildStars(s(3500)),
    terrain: buildTerrain(s(30000)),
    water: buildWater(s(6000)),
    ring: buildRing(s(8000)),
    towers: buildTowers(s(14000)),
    moon: buildMoon(s(2500)),
  };
}

/* ─────────── Scroll / layout tracking ─────────── */
function useScrollLayout() {
  const layout = useRef({ tops: [], fx: 0.75, fy: 0.5 });

  useEffect(() => {
    const measure = () => {
      const sy = window.scrollY;
      layout.current.tops = STAGE_IDS.map((id) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + sy : null;
      });
      const hero = document.querySelector('.hero__visual');
      if (hero) {
        const r = hero.getBoundingClientRect();
        layout.current.fx = (r.left + r.width / 2) / window.innerWidth;
        const fy = (r.top + sy + r.height / 2) / window.innerHeight;
        layout.current.fy = Math.min(0.75, Math.max(0.3, fy));
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  return layout;
}

export function stageFromScroll(tops) {
  const doc = document.documentElement;
  const maxScroll = doc.scrollHeight - window.innerHeight;
  const last = STAGE_IDS.length - 1;
  const y = window.scrollY;
  if (maxScroll > 0 && y >= maxScroll - 4) return last;
  // Stage i begins when its section's top reaches ~55% down the viewport (stage 0 begins at scroll 0).
  const offset = window.innerHeight * 0.55;
  const starts = tops.map((t, i) => (t == null ? null : i === 0 ? 0 : Math.min(maxScroll, Math.max(0, t - offset))));
  for (let i = last; i >= 0; i--) {
    const start = starts[i];
    if (start == null || y < start) continue;
    if (i === last) return last;
    let next = maxScroll;
    for (let j = i + 1; j <= last; j++) {
      if (starts[j] != null) {
        next = starts[j];
        break;
      }
    }
    return Math.min(last, i + (y - start) / Math.max(1, next - start));
  }
  return 0;
}

const smooth = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;

/* ─────────── Scene ─────────── */
function Layer({ geometry, cfg, common, dark, reflect }) {
  const uniforms = useMemo(
    () => ({
      ...common,
      uSize: { value: cfg.size },
      uKind: { value: cfg.kind },
      uReflect: { value: reflect ? 1 : 0 },
      uOpacity: { value: 1 },
      uColorA: { value: new THREE.Color() },
      uColorB: { value: new THREE.Color() },
      uCenter: { value: new THREE.Vector3(...RING_C) },
    }),
    [common, cfg, reflect]
  );
  const look = dark ? cfg.dark : cfg.light;
  uniforms.uColorA.value.set(look.a);
  uniforms.uColorB.value.set(look.b);
  uniforms.uOpacity.value = look.o;
  if (look.o <= 0) return null;

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        key={dark ? 'dark' : 'light'}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={dark ? THREE.AdditiveBlending : THREE.NormalBlending}
      />
    </points>
  );
}

function World({ dark, reduceMotion }) {
  const { camera, size, gl } = useThree();
  const layout = useScrollLayout();
  const stage = useRef(0);
  const mouse = useRef({ x: 0, y: 0, sx: 0, sy: 0 });
  const camPos = useMemo(() => new THREE.Vector3(), []);
  const camTgt = useMemo(() => new THREE.Vector3(), []);
  const mobile = size.width < 768;
  const world = useMemo(() => buildWorld(mobile ? 0.45 : 1), [mobile]);

  useEffect(() => () => Object.values(world).forEach((g) => g.dispose()), [world]);

  const common = useMemo(() => ({ uTime: { value: 0 }, uPixelRatio: { value: 1 }, uRise: { value: 0 } }), []);

  useEffect(() => {
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    common.uTime.value += reduceMotion ? dt * 0.15 : dt;
    common.uPixelRatio.value = gl.getPixelRatio();

    // Follow scroll smoothly
    const target = stageFromScroll(layout.current.tops);
    stage.current += (target - stage.current) * (1 - Math.exp(-dt * (reduceMotion ? 12 : 2.6)));
    const s = stage.current;
    const i = Math.min(STAGE_IDS.length - 2, Math.floor(s));
    const f = Math.min(1, Math.max(0, s - i));

    // Towers rise between the Experience and Achievements stages
    common.uRise.value = smooth(Math.min(1, Math.max(0, (s - 2.5) / 1.3)));

    // Camera path
    const aspect = size.width / Math.max(1, size.height);
    const h = 2 * Math.tan((FOV * Math.PI) / 360) * HERO_DIST;
    const w = h * aspect;
    const fx = mobile ? 0.5 : layout.current.fx;
    const hx = RING_C[0] - (fx - 0.5) * w;
    const hy = RING_C[1] + (layout.current.fy - 0.5) * h;
    const key = (n) => KEYS[n] || { pos: [hx, hy, RING_C[2] + HERO_DIST], tgt: [hx, hy, RING_C[2] - 10] };
    const A = key(i);
    const B = key(i + 1);
    const e = smooth(f);
    camPos.set(lerp(A.pos[0], B.pos[0], e), lerp(A.pos[1], B.pos[1], e), lerp(A.pos[2], B.pos[2], e));
    camTgt.set(lerp(A.tgt[0], B.tgt[0], e), lerp(A.tgt[1], B.tgt[1], e), lerp(A.tgt[2], B.tgt[2], e));

    // Gentle mouse parallax
    const m = mouse.current;
    const k = 1 - Math.exp(-dt * 2.5);
    m.sx += (m.x - m.sx) * k;
    m.sy += (m.y - m.sy) * k;
    if (!reduceMotion) {
      camPos.x += m.sx * 0.3;
      camPos.y -= m.sy * 0.18;
      camTgt.x += m.sx * 0.6;
    }

    camera.position.copy(camPos);
    camera.lookAt(camTgt);
  });

  return (
    <>
      <Layer geometry={world.stars} cfg={LAYERS.stars} common={common} dark={dark} />
      {['moon', 'terrain', 'towers', 'ring'].map((name) => (
        <Layer key={`${name}-r`} geometry={world[name]} cfg={LAYERS[name]} common={common} dark={dark} reflect />
      ))}
      <Layer geometry={world.water} cfg={LAYERS.water} common={common} dark={dark} />
      {['moon', 'terrain', 'towers', 'ring'].map((name) => (
        <Layer key={name} geometry={world[name]} cfg={LAYERS[name]} common={common} dark={dark} />
      ))}
    </>
  );
}

export default function Background3D({ dark, reduceMotion = false }) {
  return (
    <div className="bg3d" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 2.6, 8], fov: FOV, near: 0.1, far: 420 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ position: 'absolute', inset: 0 }}
      >
        <World dark={dark} reduceMotion={reduceMotion} />
      </Canvas>
    </div>
  );
}
