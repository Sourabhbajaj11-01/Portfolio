// Canvas 2D scenes. Each scene = { init(state), draw(state, dt) }.
// state: { ctx, w, h, t, reduce, colors, pointer, data }
import { withAlpha } from './CanvasStage.jsx';

const rand = (a, b) => a + Math.random() * (b - a);
const MONO = '500 10px "JetBrains Mono", ui-monospace, monospace';

function clear(s) {
  const { ctx, w, h, colors } = s;
  ctx.fillStyle = colors.canvas;
  ctx.fillRect(0, 0, w, h);
}

function label(ctx, text, x, y, color, align = 'left') {
  ctx.font = MONO;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(text, x, y);
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(x, y, w, h, r);
  else ctx.rect(x, y, w, h);
}

/* ═══════════ 1. Neural network packet flow (IDS project) ═══════════ */
export const networkScene = {
  init(s) {
    const { w, h, data: d } = s;
    const layers = [6, 10, 10, 6];
    const padX = Math.max(36, w * 0.1);
    const padY = Math.max(48, h * 0.16);
    d.layers = layers.map((count, li) => {
      const x = padX + (li / (layers.length - 1)) * (w - padX * 2);
      return Array.from({ length: count }, (_, ni) => ({
        x,
        y: padY + (count === 1 ? 0.5 : ni / (count - 1)) * (h - padY * 2),
        flash: 0,
        attack: false,
      }));
    });
    d.packets = [];
    d.spawn = 0;
    d.detected = 0;
    d.scanned = 0;
    // Pre-populate so the first (or reduced-motion) frame already looks alive.
    for (let i = 0; i < 18; i++) d.packets.push(makePacket(d, Math.random() * (layers.length - 1)));
  },
  draw(s, dt) {
    const { ctx, w, h, colors: c, data: d, pointer } = s;
    if (!d.layers) return;
    clear(s);

    // Nearest node to pointer
    let hot = null;
    if (pointer.active) {
      let best = 70 * 70;
      d.layers.forEach((layer, li) =>
        layer.forEach((n, ni) => {
          const dd = (n.x - pointer.x) ** 2 + (n.y - pointer.y) ** 2;
          if (dd < best) {
            best = dd;
            hot = { li, ni };
          }
        })
      );
    }

    // Edges
    ctx.lineWidth = 1;
    for (let li = 0; li < d.layers.length - 1; li++) {
      const A = d.layers[li];
      const B = d.layers[li + 1];
      ctx.strokeStyle = c.ghost;
      ctx.beginPath();
      for (const a of A) for (const b of B) {
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
      }
      ctx.stroke();
    }
    if (hot) {
      ctx.strokeStyle = c.line;
      ctx.beginPath();
      const n = d.layers[hot.li][hot.ni];
      if (hot.li > 0) for (const a of d.layers[hot.li - 1]) { ctx.moveTo(a.x, a.y); ctx.lineTo(n.x, n.y); }
      if (hot.li < d.layers.length - 1) for (const b of d.layers[hot.li + 1]) { ctx.moveTo(n.x, n.y); ctx.lineTo(b.x, b.y); }
      ctx.stroke();
    }

    // Packets
    d.spawn += dt;
    while (d.spawn > 0.11) {
      d.spawn -= 0.11;
      if (d.packets.length < 60) d.packets.push(makePacket(d, 0));
    }
    const last = d.layers.length - 1;
    for (let i = d.packets.length - 1; i >= 0; i--) {
      const p = d.packets[i];
      p.p += dt * p.speed;
      if (p.p >= last) {
        const out = d.layers[last][p.path[last]];
        out.flash = 1;
        out.attack = p.attack;
        d.scanned++;
        if (p.attack) d.detected++;
        d.packets.splice(i, 1);
        continue;
      }
      const seg = Math.floor(p.p);
      const f = p.p - seg;
      const a = d.layers[seg][p.path[seg]];
      const b = d.layers[seg + 1][p.path[seg + 1]];
      const x = a.x + (b.x - a.x) * f;
      const y = a.y + (b.y - a.y) * f;
      if (p.attack) {
        ctx.strokeStyle = c.fg;
        ctx.lineWidth = 1;
        ctx.strokeRect(x - 3, y - 3, 6, 6);
      } else {
        ctx.fillStyle = withAlpha(c.fg, 0.75) || c.fg;
        ctx.beginPath();
        ctx.arc(x, y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Nodes
    d.layers.forEach((layer, li) =>
      layer.forEach((n, ni) => {
        n.flash = Math.max(0, n.flash - dt * 1.6);
        const isHot = hot && hot.li === li && hot.ni === ni;
        ctx.fillStyle = c.surface;
        ctx.strokeStyle = isHot ? c.fg : c.line;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(n.x, n.y, isHot ? 5 : 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        if (n.flash > 0) {
          ctx.strokeStyle = withAlpha(c.fg, n.flash) || c.fg;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 4 + (1 - n.flash) * 12, 0, Math.PI * 2);
          ctx.stroke();
        }
      })
    );

    label(ctx, 'INPUT // LOG TOKENS', 14, 22, c.muted);
    label(ctx, 'BERT → DNN', w / 2, 22, c.muted, 'center');
    label(ctx, 'CLASSES', w - 14, 22, c.muted, 'right');
    label(ctx, `SCANNED ${String(d.scanned).padStart(5, '0')}`, w - 14, h - 32, c.muted, 'right');
    label(ctx, `FLAGGED ${String(d.detected).padStart(5, '0')}  □`, w - 14, h - 16, c.fg, 'right');
  },
};

function makePacket(d, startP) {
  return {
    path: d.layers.map((l) => Math.floor(Math.random() * l.length)),
    p: startP,
    speed: rand(0.7, 1.2),
    attack: Math.random() < 0.28,
  };
}

/* ═══════════ 3. Client → API → DB request flow (freelance) ═══════════ */
export const apiScene = {
  init(s) {
    const { w, h, data: d } = s;
    const y = h * 0.5;
    const bw = Math.min(110, w * 0.24);
    d.nodes = [
      { x: w * 0.17, y, title: 'CLIENT', sub: 'REACT' },
      { x: w * 0.5, y, title: 'API', sub: 'EXPRESS · JWT' },
      { x: w * 0.83, y, title: 'DB', sub: 'MONGODB' },
    ];
    d.bw = bw;
    d.packets = [];
    d.spawn = 0;
    d.auth = 0;
    d.count = 0;
    for (let i = 0; i < 4; i++) d.packets.push({ p: Math.random() * 4, speed: rand(0.8, 1.1) });
  },
  draw(s, dt) {
    const { ctx, w, h, colors: c, data: d } = s;
    if (!d.nodes) return;
    clear(s);
    const [A, B, C] = d.nodes;
    const bw = d.bw;
    const bh = 54;

    // Wires (requests above, responses below)
    ctx.lineWidth = 1;
    ctx.strokeStyle = c.line;
    ctx.beginPath();
    ctx.moveTo(A.x + bw / 2, A.y - 8); ctx.lineTo(C.x - bw / 2, C.y - 8);
    ctx.stroke();
    ctx.setLineDash([3, 4]);
    ctx.beginPath();
    ctx.moveTo(A.x + bw / 2, A.y + 8); ctx.lineTo(C.x - bw / 2, C.y + 8);
    ctx.stroke();
    ctx.setLineDash([]);

    // Packets: p in [0,4): 0-1 A→B, 1-2 B→C, 2-3 C→B, 3-4 B→A
    d.spawn += dt;
    if (d.spawn > 0.7) { d.spawn = 0; d.packets.push({ p: 0, speed: rand(0.8, 1.1) }); }
    for (let i = d.packets.length - 1; i >= 0; i--) {
      const pk = d.packets[i];
      const before = pk.p;
      pk.p += dt * pk.speed;
      if (before < 1 && pk.p >= 1) d.auth = 1;
      if (pk.p >= 4) { d.packets.splice(i, 1); d.count++; continue; }
      const seg = Math.floor(pk.p);
      const f = pk.p - seg;
      const req = seg < 2;
      const from = [A, B, C, B][seg];
      const to = [B, C, B, A][seg];
      const sx = req ? from.x + bw / 2 : from.x - bw / 2;
      const ex = req ? to.x - bw / 2 : to.x + bw / 2;
      const x = sx + (ex - sx) * f;
      const y = A.y + (req ? -8 : 8);
      if (req) {
        ctx.fillStyle = c.fg;
        ctx.fillRect(x - 3, y - 3, 6, 6);
      } else {
        ctx.strokeStyle = c.fg;
        ctx.strokeRect(x - 3, y - 3, 6, 6);
      }
    }

    // Boxes
    d.auth = Math.max(0, d.auth - dt * 1.5);
    for (const n of d.nodes) {
      roundRect(ctx, n.x - bw / 2, n.y - bh / 2, bw, bh, 4);
      ctx.fillStyle = c.surface;
      ctx.fill();
      ctx.strokeStyle = n === B && d.auth > 0 ? c.fg : c.line;
      ctx.stroke();
      ctx.font = '600 13px "Hanken Grotesk", system-ui, sans-serif';
      ctx.fillStyle = c.fg;
      ctx.textAlign = 'center';
      ctx.fillText(n.title, n.x, n.y - 2);
      label(ctx, n.sub, n.x, n.y + 14, c.muted, 'center');
    }
    if (d.auth > 0) label(ctx, 'TOKEN ✓', B.x, B.y - bh / 2 - 10, withAlpha(c.fg, d.auth) || c.fg, 'center');

    label(ctx, 'REST // REQUEST CYCLE', 14, 22, c.muted);
    label(ctx, `200 OK × ${String(d.count).padStart(4, '0')}`, w - 14, h - 16, c.muted, 'right');
  },
};
