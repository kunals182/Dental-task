import React, { useEffect, Suspense, lazy } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';

const Services = lazy(() => import('./components/Services'));
const About = lazy(() => import('./components/About'));
const Testimonials = lazy(() => import('./components/Testimonials'));
const Footer = lazy(() => import('./components/Footer'));
const ScrollToTop = lazy(() => import('./components/ScrollToTop'));

function App() {
  useEffect(() => {
    AOS.init({
      duration: 900,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
      mirror: false,
    });
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <Suspense fallback={
        <div style={{ minHeight: '60px', background: 'var(--bg-main)' }} />
      }>
        <Services />
        <About />
        <Testimonials />
        <ScrollToTop />
        <Footer />
      </Suspense>
    </>
  );
}

export default App;
