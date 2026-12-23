import { useEffect, useRef } from 'react';
import sky from '../data/sky.json';

const DRIFT = 6; // pixels per second
const ZOOM = 2.5; // map width in screen widths
// Dragging does not start on these, so controls and text keep working
const BLOCKED = 'a,button,input,select,article,ul,p,h1,h2,h3,table,.art,.search';

const REACH = 70; // how close (px) the pointer must be to a figure

// Make each line continuous where it crosses the edge of the map
const figures = sky.figures.map(paths => paths.map(path => {
  let last = path[0][0];
  return path.map(([x, y]) => [(last = x - Math.round(x - last)), y]);
}));

/** Distance from point p to the segment a–b. */
function distance(px: number, py: number, ax: number, ay: number, bx: number, by: number) {
  const dx = bx - ax, dy = by - ay;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(px - ax - t * dx, py - ay - t * dy);
}

/** Paints the stars once. It repeats seamlessly from left to right. */
function paint(w: number, h: number) {
  const tile = document.createElement('canvas');
  const s = Math.min(devicePixelRatio, 2, 4096 / w); // stay within mobile canvas limits
  tile.width = w * s; tile.height = h * s;
  const g = tile.getContext('2d')!;
  g.scale(s, s);
  const copies = [-1, 0, 1];
  const cloud = (x: number, y: number, rx: number, ry: number, color: string) => copies.forEach(k => {
    g.save(); g.translate((x + k) * w, y * h); g.scale(rx * w, ry * h);
    const f = g.createRadialGradient(0, 0, 0, 0, 0, 1);
    f.addColorStop(0, color); f.addColorStop(1, 'transparent');
    g.fillStyle = f; g.fillRect(-1, -1, 2, 2); g.restore();
  });
  cloud(0.5, 0.5, 0.45, 0.17, '#8036A555');
  cloud(0.5, 0.5, 0.2, 0.13, '#C69AFF44');
  for (let i = 0; i < 12; i++) cloud(i / 12, 0.5 + Math.sin(i * 2.3) * 0.015, 0.09, 0.08, '#8036A533');
  cloud(0.721, 0.683, 0.022, 0.04, '#C69AFF55'); // Large Magellanic Cloud
  cloud(0.659, 0.746, 0.014, 0.026, '#C69AFF44'); // Small Magellanic Cloud

  for (const k of copies) for (const [x, y, mag] of sky.stars) {
    g.fillStyle = mag < 2 ? '#fff' : '#e4d2ffcc';
    g.shadowColor = '#C69AFF'; g.shadowBlur = mag < 2 ? 10 : 0;
    g.beginPath();
    g.arc((x + k) * w, y * h, Math.max(0.6, (5.5 - mag) * 0.6), 0, Math.PI * 2);
    g.fill();
  }
  return tile;
}

export default function SkyMap() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!, g = canvas.getContext('2d')!;
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    let W = 0, H = 0, w = 0, h = 0, x = 0, y = 0, speed = 0, then = 0, frame = 0;
    let tile: HTMLCanvasElement;
    let drag: { x: number; y: number; t: number } | null = null;

    let pointer: { x: number; y: number } | null = null;
    const glow = figures.map(() => 0); // line opacity of each constellation
    const shifts = [-1, 0, 1, 2];

    const nearest = () => {
      let found = -1, best = REACH;
      if (!pointer || drag) return found;
      const { x: px, y: py } = pointer;
      figures.forEach((paths, n) => {
        for (const path of paths) for (const k of shifts) for (let i = 1; i < path.length; i++) {
          const d = distance(px, py,
            x + (path[i - 1][0] + k) * w, y + path[i - 1][1] * h,
            x + (path[i][0] + k) * w, y + path[i][1] * h);
          if (d < best) { best = d; found = n; }
        }
      });
      return found;
    };

    const connect = (dt: number) => {
      const active = nearest();
      g.strokeStyle = '#e4d2ff'; g.lineWidth = 1.4;
      g.shadowColor = '#C69AFF'; g.shadowBlur = 8;
      figures.forEach((paths, n) => {
        glow[n] += ((n === active ? 1 : 0) - glow[n]) * Math.min(1, dt * 8);
        if (glow[n] < 0.02) return;
        g.globalAlpha = glow[n];
        g.beginPath();
        for (const path of paths) for (const k of shifts) path.forEach(([u, v], i) => {
          if (i) g.lineTo(x + (u + k) * w, y + v * h);
          else g.moveTo(x + (u + k) * w, y + v * h);
        });
        g.stroke();
        // Light the figure's stars (every 8th point is a real star)
        g.fillStyle = '#fff';
        g.beginPath();
        for (const path of paths) for (const k of shifts) path.forEach(([u, v], i) => {
          if (i % 8) return;
          const sx = x + (u + k) * w, sy = y + v * h;
          g.moveTo(sx + 2.5, sy);
          g.arc(sx, sy, 2.5, 0, Math.PI * 2);
        });
        g.fill();
      });
      g.globalAlpha = 1; g.shadowBlur = 0;
    };

    const resize = () => {
      const dpr = Math.min(devicePixelRatio, 2);
      const first = !w, oldW = w, oldH = h;
      W = innerWidth; H = innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const next = Math.max(W * ZOOM, H * 3);
      if (next !== w) { w = next; h = w / 2; tile = paint(w, h); }
      // Start on the galactic centre
      x = first ? W / 2 - w / 2 : (x / oldW) * w;
      y = first ? (H - h) / 2 : (y / oldH) * h;
    };

    const loop = (now: number) => {
      const dt = Math.min((now - then) / 1000, 0.05); then = now;
      if (!drag) {
        x += (speed - (still.matches ? 0 : DRIFT)) * dt;
        speed *= Math.exp(-3 * dt); // glide to a stop after a flick
      }
      x = ((x % w) - w) % w; // always between -w and 0
      y = Math.min(0, Math.max(H - h, y));
      g.clearRect(0, 0, W, H);
      for (let left = x; left < W; left += w) g.drawImage(tile, left, y, w, h);
      connect(dt);
      frame = requestAnimationFrame(loop);
    };

    const point = (e: PointerEvent) => {
      pointer = (e.target as Element).closest(BLOCKED) ? null : { x: e.clientX, y: e.clientY };
    };
    const leave = (e: PointerEvent) => { if (e.pointerType === 'mouse') pointer = null; };
    const down = (e: PointerEvent) => {
      point(e); // a tap reveals a constellation on touch screens
      if (e.button || (e.target as Element).closest(BLOCKED)) return;
      if (e.pointerType === 'mouse') e.preventDefault(); // no text selection
      drag = { x: e.clientX, y: e.clientY, t: e.timeStamp };
      speed = 0;
      document.body.classList.add('dragging');
    };
    const move = (e: PointerEvent) => {
      point(e);
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      x += dx;
      if (e.pointerType === 'mouse') y += dy; // on touch, vertical swipes scroll the page
      speed = still.matches ? 0 : (dx / Math.max(e.timeStamp - drag.t, 8)) * 1000;
      drag = { x: e.clientX, y: e.clientY, t: e.timeStamp };
    };
    const up = () => { drag = null; document.body.classList.remove('dragging'); };

    resize();
    then = performance.now();
    frame = requestAnimationFrame(loop);
    addEventListener('resize', resize);
    addEventListener('pointerdown', down);
    addEventListener('pointermove', move);
    addEventListener('pointerup', up);
    addEventListener('pointercancel', up);
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame); up();
      removeEventListener('resize', resize);
      removeEventListener('pointerdown', down);
      removeEventListener('pointermove', move);
      removeEventListener('pointerup', up);
      removeEventListener('pointercancel', up);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, []);
  return <canvas ref={ref} className="skymap" />;
}