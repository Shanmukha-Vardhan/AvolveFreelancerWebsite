import React from 'react';
import Hero from './components/Hero';
import TechStack from './components/TechStack';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import Pricing from './components/Pricing';
import Booking from './components/Booking';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import BeforeAfter from './components/BeforeAfter';
import Stats from './components/Stats';
import { Reveal } from './components/Reveal';
function App() {
  return (
    <>
      <FloatingCTA />
      <div className="noise-overlay"></div>
      <main className="container">
        <Hero />


        <Reveal width="100%">
          <TechStack />
        </Reveal>

        <Reveal width="100%">
          <Stats />
        </Reveal>

        <Reveal width="100%">
          <Portfolio />
        </Reveal>

        <Reveal width="100%">
          <BeforeAfter />
        </Reveal>

        <Reveal width="100%">
          <Process />
        </Reveal>

        <Testimonials />

        <FAQ />

        <Reveal width="100%">
          <Pricing />
        </Reveal>

        <Reveal width="100%">
          <Booking />
        </Reveal>

        <Footer />
      </main>
    </>
  );
}

export default App;
