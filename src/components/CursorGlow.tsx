import { useEffect, useRef } from 'react';

/** Cursor light, nebula parallax and click bursts. */
export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const s = document.documentElement.style;
      s.setProperty('--px', `${(e.clientX / innerWidth - 0.5) * -18}px`);
      s.setProperty('--py', `${(e.clientY / innerHeight - 0.5) * -18}px`);
      if (ref.current) ref.current.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
    };
    let sx = 0, sy = 0;
    const down = (e: PointerEvent) => { sx = e.clientX; sy = e.clientY; };
    const click = (e: MouseEvent) => {
      if (Math.hypot(e.clientX - sx, e.clientY - sy) > 5) return;
      if ((e.target as Element).closest('a,button,input,select,label,article,ul,p,h1,h2')) return;
      for (let i = 0; i < 12; i++) {
        const d = document.createElement('b');
        d.className = 'spark';
        d.style.left = `${e.clientX}px`; d.style.top = `${e.clientY}px`;
        const a = (i / 12) * Math.PI * 2, r = 30 + Math.random() * 35;
        d.style.setProperty('--x', `${Math.cos(a) * r}px`);
        d.style.setProperty('--y', `${Math.sin(a) * r}px`);
        d.onanimationend = () => d.remove();
        document.body.appendChild(d);
      }
    };
    addEventListener('pointermove', move); addEventListener('click', click);
    return () => { removeEventListener('pointermove', move); removeEventListener('click', click); };
  }, []);
  return <div ref={ref} className="glow" />;
}
