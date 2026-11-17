import { Suspense, lazy } from 'react';

import Navbar     from './components/Navbar';
import Footer     from './components/Footer';
import BackToTop  from './components/BackToTop';

/* Hero loads eagerly — below-the-fold sections are code-split */
import Hero from './sections/Hero';

import { useDeferredMount, useAfterFirstIdle } from './hooks/useDeferredMount';

/* Decorative Three.js starfield — split out of the entry bundle and mounted
   only after load + idle so Three.js never blocks first paint / LCP */
const loadSceneBackground = () => import('./components/three/SceneBackground');
const SceneBackground = lazy(loadSceneBackground);

const About     = lazy(() => import('./sections/About'));
const Skills     = lazy(() => import('./sections/Skills'));
const Projects   = lazy(() => import('./sections/Projects'));
const Experience = lazy(() => import('./sections/Experience'));
const Contact    = lazy(() => import('./sections/Contact'));

/* Reserve height while lazy sections are loading */
function LazyFallback({ minHeight = '60vh' }) {
  return <div aria-hidden="true" style={{ minHeight }} />;
}

export default function App() {
  /* Below-the-fold sections mount after load + first idle so their JS/CSS,
     render and layout cannot delay the hero's first paint (LCP) */
  const showSections = useAfterFirstIdle();
  const show3D = useDeferredMount({ load: loadSceneBackground });

  return (
    <>
      {/* Global Three.js starfield background */}
      {show3D && <Suspense fallback={null}><SceneBackground /></Suspense>}

      {/* Atmospheric glow blobs */}
      <div aria-hidden="true" className="ambient-blob ambient-blob-1" />
      <div aria-hidden="true" className="ambient-blob ambient-blob-2" />

      <Navbar />

      <main id="main-content">
        <Hero />
        {showSections ? (
          <>
            <Suspense fallback={<LazyFallback />}><About /></Suspense>
            <Suspense fallback={<LazyFallback />}><Skills /></Suspense>
            <Suspense fallback={<LazyFallback />}><Projects /></Suspense>
            <Suspense fallback={<LazyFallback />}><Experience /></Suspense>
            <Suspense fallback={<LazyFallback />}><Contact /></Suspense>
          </>
        ) : (
          <>
            <LazyFallback /><LazyFallback /><LazyFallback /><LazyFallback /><LazyFallback />
          </>
        )}
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
