import { useEffect, useRef } from 'react';
import { useTheme } from '../hooks/theme.jsx';

/** Reads the current theme's colours from CSS variables. */
export function readColors() {
  const cs = getComputedStyle(document.documentElement);
  const v = (name, fallback) => cs.getPropertyValue(name).trim() || fallback;
  return {
    dark: document.documentElement.getAttribute('data-theme') === 'dark',
    canvas: v('--canvas', '#fafafa'),
    surface: v('--surface', '#ffffff'),
    fg: v('--fg-highlight', '#09090b'),
    secondary: v('--fg-secondary', '#52525b'),
    muted: v('--fg-muted', '#71717a'),
    line: v('--line-hair', 'rgba(9,9,11,0.14)'),
    ghost: v('--line-ghost', 'rgba(9,9,11,0.08)'),
    accent: v('--surface-accent', '#e4e4e7'),
    positive: v('--positive', '#15803d'),
  };
}

/** '#rrggbb' + alpha -> 'rgba(r,g,b,a)'. Non-hex input is returned unchanged. */
export function withAlpha(hex, alpha) {
  if (!hex || hex[0] !== '#') return hex;
  let h = hex.slice(1);
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const n = parseInt(h, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

/**
 * Generic 2D canvas runner.
 * `scene` = { init(state), draw(state, dt) } — must be a stable (module-level) object.
 * Handles DPR, resizing, pausing when off-screen, pointer tracking, theme colours
 * and prefers-reduced-motion (renders a single static frame).
 */
export default function CanvasStage({ scene, resetKey = 0, className = 'viz-canvas', ariaLabel }) {
  const canvasRef = useRef(null);
  const stateRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const state = {
      ctx,
      w: 0,
      h: 0,
      t: 0,
      reduce,
      colors: readColors(),
      pointer: { x: -9999, y: -9999, active: false, down: false },
      data: {},
    };
    stateRef.current = state;

    let raf = 0;
    let visible = false;
    let last = 0;

    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      state.t += dt;
      scene.draw(state, dt);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (raf || reduce || !state.w) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      state.w = rect.width;
      state.h = rect.height;
      scene.init(state);
      scene.draw(state, 0);
      if (visible) start();
    };

    const toLocal = (e) => {
      const rect = canvas.getBoundingClientRect();
      state.pointer.x = e.clientX - rect.left;
      state.pointer.y = e.clientY - rect.top;
    };
    const onMove = (e) => {
      toLocal(e);
      state.pointer.active = true;
      if (reduce) scene.draw(state, 0);
    };
    const onLeave = () => {
      state.pointer.active = false;
      state.pointer.down = false;
      state.pointer.x = -9999;
      state.pointer.y = -9999;
    };
    const onDown = (e) => {
      toLocal(e);
      state.pointer.active = true;
      state.pointer.down = true;
    };
    const onUp = () => {
      state.pointer.down = false;
    };

    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { rootMargin: '120px' }
    );
    io.observe(canvas);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      stateRef.current = null;
    };
  }, [scene, resetKey]);

  // Re-read colours when the theme flips (and repaint a static frame).
  useEffect(() => {
    const s = stateRef.current;
    if (!s) return;
    s.colors = readColors();
    if (s.w) {
      s.data.themeChanged = true; // scenes with trails repaint their background
      scene.draw(s, 0);
    }
  }, [theme, scene]);

  return <canvas ref={canvasRef} className={className} role="img" aria-label={ariaLabel} />;
}
