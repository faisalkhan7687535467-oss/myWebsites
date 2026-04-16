import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navigation } from './sections/Navigation';
import { Hero } from './sections/Hero';
import { ThreatSurface } from './sections/ThreatSurface';
import { Services } from './sections/Services';
import { LiveShield } from './sections/LiveShield';
import { ResponseFlow } from './sections/ResponseFlow';
import { ProofPoints } from './sections/ProofPoints';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Initialize ScrollTrigger
    ScrollTrigger.refresh();

    // Cleanup on unmount
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-cyber-black text-cyber-white overflow-x-hidden">
      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <Hero />

        {/* Threat Surface Section */}
        <ThreatSurface />

        {/* Services Section */}
        <Services />

        {/* Live Shield Section */}
        <LiveShield />

        {/* Response Flow Section */}
        <ResponseFlow />

        {/* Proof Points Section */}
        <ProofPoints />

        {/* Contact Section */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
