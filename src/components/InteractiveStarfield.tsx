import { memo, useEffect, useState } from 'react';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';

const ready = initParticlesEngine(async e => { await loadSlim(e); });

export default memo(function InteractiveStarfield({ intensity, mobile, still }: { intensity: number; mobile: boolean; still: boolean }) {
  const [ok, setOk] = useState(false);
  useEffect(() => { ready.then(() => setOk(true)); }, []);
  if (!ok) return null;
  return <Particles id="stars" options={{
    fullScreen: false, fpsLimit: mobile ? 30 : 60, detectRetina: true, pauseOnBlur: true,
    particles: {
      number: { value: Math.round((mobile ? 45 : 130) * intensity), density: { enable: true } },
      color: { value: ['#ffffff', '#ffffff', '#e4d2ff', '#C69AFF'] },
      size: { value: { min: 0.4, max: 2.2 } },
      opacity: { value: { min: 0.15, max: 0.8 }, animation: { enable: !still, speed: 0.6, sync: false } },
      move: { enable: !still, speed: { min: 0.05, max: 0.3 } },
      shadow: { enable: !mobile, color: '#C69AFF', blur: 6 },
    },
    interactivity: {
      detectsOn: 'window',
      events: { onHover: { enable: !mobile && !still, mode: ['bubble', 'connect', 'slow'] } },
      modes: {
        bubble: { distance: 150, size: 3.5, opacity: 1, duration: 0.4 },
        slow: { radius: 120, factor: 3 },
      },
    },
  }} />;
});
