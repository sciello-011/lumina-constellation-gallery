import { useEffect, useRef, useState, type PointerEvent } from 'react';
import type { Constellation } from '../types/constellation';

function decorate(text: string) {
  const svg = new DOMParser().parseFromString(text, 'image/svg+xml').documentElement;
  if (svg.nodeName !== 'svg') return null; // missing files return the app's HTML
  if (!svg.getAttribute('viewBox'))
    svg.setAttribute('viewBox', `0 0 ${parseFloat(svg.getAttribute('width') ?? '500')} ${parseFloat(svg.getAttribute('height') ?? '500')}`);
  svg.removeAttribute('width');
  svg.removeAttribute('height');
  svg.querySelectorAll('path,line,polyline').forEach(l => l.classList.add('line'));
  svg.querySelectorAll('circle,ellipse').forEach(s => s.classList.add('star'));
  return svg.outerHTML;
}

export default function Illustration({ c }: { c: Constellation }) {
  const [html, setHtml] = useState<string | null>(); // undefined = loading, null = missing
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let live = true;
    setHtml(undefined);
    fetch(c.illustration)
      .then(r => (r.ok ? r.text() : ''))
      .then(t => { if (live) setHtml(decorate(t)); })
      .catch(() => { if (live) setHtml(null); });
    return () => { live = false; };
  }, [c.illustration]);

  // Light up stars near the pointer (or finger)
  const light = (e?: PointerEvent) => box.current?.querySelectorAll('.star').forEach(s => {
    const r = s.getBoundingClientRect();
    s.classList.toggle('near', !!e && Math.hypot(e.clientX - r.x - r.width / 2, e.clientY - r.y - r.height / 2) < 60);
  });

  if (html === null) return <div className="art missing">Illustration coming soon</div>;
  return <div ref={box} className="art" role="img" aria-label={`${c.name} illustration`}
    onPointerMove={light} onPointerDown={light} onPointerLeave={() => light()}
    dangerouslySetInnerHTML={{ __html: html ?? '' }} />;
}