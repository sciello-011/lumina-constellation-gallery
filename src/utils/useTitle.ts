import { useEffect } from 'react';
export const useTitle = (t: string, d = 'Discover and explore the 88 constellations.') => useEffect(() => {
  document.title = `${t} – LUMINA`;
  document.querySelector('meta[name=description]')?.setAttribute('content', d);
}, [t, d]);
