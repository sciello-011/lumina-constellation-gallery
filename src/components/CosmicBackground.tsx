import { useEffect, useState } from 'react';
import NebulaLayer from './NebulaLayer';
import SkyMap from './SkyMap';
import InteractiveStarfield from './InteractiveStarfield';
import CursorGlow from './CursorGlow';

function useMedia(q: string) {
  const [m, set] = useState(() => matchMedia(q).matches);
  useEffect(() => {
    const l = matchMedia(q), f = () => set(l.matches);
    l.addEventListener('change', f);
    return () => l.removeEventListener('change', f);
  }, [q]);
  return m;
}
export default function CosmicBackground({ intensity = 1 }: { intensity?: number }) {
  const mobile = useMedia('(pointer: coarse), (max-width: 700px)');
  const still = useMedia('(prefers-reduced-motion: reduce)');
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const f = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', f);
    return () => document.removeEventListener('visibilitychange', f);
  }, []);
  return <div aria-hidden className={`cosmos ${hidden ? 'paused' : ''}`}>
    <NebulaLayer />
    <SkyMap />
    <InteractiveStarfield intensity={intensity} mobile={mobile} still={still} />
    {!mobile && !still && <CursorGlow />}
  </div>;
}
