import { useState } from 'react';
import Preloader from './components/Preloader';
import CursorEffect from './components/CursorEffect';
import CanvasParticles from './components/CanvasParticles';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import CodingProfiles from './components/CodingProfiles';
import Achievements from './components/Achievements';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <Preloader onComplete={() => setLoading(false)} />
      
      {!loading && (
        <div className="relative min-h-screen overflow-x-hidden">
          {/* Custom interactive effects */}
          <CursorEffect />
          <CanvasParticles />
          
          {/* Main sticky navigation */}
          <Navbar />
          
          {/* Content sections wrapper */}
          <main className="relative z-10">
            <Hero />
            <About />
            <Experience />
            <Skills />
            <Projects />
            <CodingProfiles />
            <Achievements />
            <Certifications />
            <Contact />
          </main>
          
          {/* Footer with branding and scroll to top */}
          <Footer />
        </div>
      )}
    </>
  );
}
