import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import CosmicBackground from './components/CosmicBackground';
const Welcome = lazy(() => import('./pages/Welcome'));
const Home = lazy(() => import('./pages/Home'));
const Explore = lazy(() => import('./pages/Explore'));
const Details = lazy(() => import('./pages/Details'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => { scrollTo(0, 0); }, [pathname]);
  return <><CosmicBackground intensity={pathname.startsWith('/constellation') ? 0.6 : 1} />
    <Suspense fallback={<main className="center">Loading…</main>}><Routes>
      <Route path="/" element={<Welcome />} /><Route path="/home" element={<Home />} />
      <Route path="/explore" element={<Explore />} /><Route path="/constellation/:id" element={<Details />} />
      <Route path="*" element={<NotFound />} />
    </Routes></Suspense>
    <footer>LUMINA – Constellation Discovery</footer></>;
}
