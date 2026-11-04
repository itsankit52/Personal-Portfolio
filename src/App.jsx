import { useEffect } from 'react';

import Navbar     from './components/Navbar';
import Footer     from './components/Footer';
import BackToTop  from './components/BackToTop';
import NeuralBg   from './components/NeuralBg';

import Hero       from './sections/Hero';
import About      from './sections/About';
import Skills     from './sections/Skills';
import Projects   from './sections/Projects';
import Experience from './sections/Experience';
import Contact    from './sections/Contact';

/* ── Global scroll reveal ─────────────────────────────────── */
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

/* ── Back-to-top visibility ───────────────────────────────── */
function useBackToTop() {
  useEffect(() => {
    const btn = document.getElementById('backToTopBtn');
    if (!btn) return;
    const onScroll = () => btn.classList.toggle('visible', window.scrollY > 500);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
}

export default function App() {
  useScrollReveal();
  useBackToTop();

  return (
    <>
      {/* Ambient neural network background */}
      <NeuralBg />

      {/* Subtle atmospheric glow blobs */}
      <div aria-hidden="true" className="ambient-blob ambient-blob-1" />
      <div aria-hidden="true" className="ambient-blob ambient-blob-2" />

      {/* App shell */}
      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
