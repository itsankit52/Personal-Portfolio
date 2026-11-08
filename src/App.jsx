import { Suspense, lazy } from 'react';

import Navbar     from './components/Navbar';
import Footer     from './components/Footer';
import BackToTop  from './components/BackToTop';

/* Hero loads eagerly — below-the-fold sections are code-split */
import Hero from './sections/Hero';

/* SceneBackground uses a plain canvas — no R3F, no Suspense required */
import SceneBackground from './components/three/SceneBackground';

const About      = lazy(() => import('./sections/About'));
const Skills     = lazy(() => import('./sections/Skills'));
const Projects   = lazy(() => import('./sections/Projects'));
const Experience = lazy(() => import('./sections/Experience'));
const Contact    = lazy(() => import('./sections/Contact'));

/* Reserve height while lazy sections are loading */
function LazyFallback({ minHeight = '60vh' }) {
  return <div aria-hidden="true" style={{ minHeight }} />;
}

export default function App() {
  return (
    <>
      {/* Global Three.js starfield background */}
      <SceneBackground />

      {/* Atmospheric glow blobs */}
      <div aria-hidden="true" className="ambient-blob ambient-blob-1" />
      <div aria-hidden="true" className="ambient-blob ambient-blob-2" />

      <Navbar />

      <main id="main-content">
        <Hero />
        <Suspense fallback={<LazyFallback />}><About /></Suspense>
        <Suspense fallback={<LazyFallback />}><Skills /></Suspense>
        <Suspense fallback={<LazyFallback />}><Projects /></Suspense>
        <Suspense fallback={<LazyFallback />}><Experience /></Suspense>
        <Suspense fallback={<LazyFallback />}><Contact /></Suspense>
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
