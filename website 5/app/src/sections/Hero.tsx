import { useEffect, useRef } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import gsap from 'gsap';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Entrance animation
    const tl = gsap.timeline({ delay: 0.3 });

    // Grid fade in
    tl.fromTo(
      '.cyber-grid-bg',
      { opacity: 0 },
      { opacity: 1, duration: 0.8, ease: 'power2.out' }
    );

    // Orb entrance
    tl.fromTo(
      orbRef.current,
      { scale: 0.7, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1, ease: 'power2.out' },
      '-=0.4'
    );

    // Headline
    tl.fromTo(
      headlineRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
      '-=0.6'
    );

    // Subheadline
    tl.fromTo(
      subheadlineRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out' },
      '-=0.5'
    );

    // CTA
    tl.fromTo(
      ctaRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
      '-=0.4'
    );
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-cyber-black"
    >
      {/* Animated Cyber Grid Background */}
      <div className="cyber-grid-bg absolute inset-0 cyber-grid opacity-0" />
      
      {/* Radial Vignette */}
      <div className="absolute inset-0 bg-radial-vignette pointer-events-none" />
      
      {/* Floating Particles */}
      <div className="particles-container">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${6 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* Scan Line Effect */}
      <div className="scan-line" />

      {/* Main Content */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12 pt-20">
        <div className="flex flex-col items-center text-center">
          {/* Eyebrow */}
          <div className="mb-6 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.5s', animationFillMode: 'forwards' }}>
            <span className="font-mono text-xs tracking-[0.3em] text-cyber-cyan/70 uppercase">
              Enterprise Cybersecurity Platform
            </span>
          </div>

          {/* Headline */}
          <h1
            ref={headlineRef}
            className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-cyber-white mb-6 opacity-0"
          >
            <span className="text-gradient-cyan">Secure.</span>{' '}
            <span className="text-cyber-white">Detect.</span>{' '}
            <span className="text-cyber-cyan">Respond.</span>
          </h1>

          {/* Orb Element */}
          <div
            ref={orbRef}
            className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[450px] lg:h-[450px] mx-auto my-8 opacity-0"
          >
            {/* Outer Ring */}
            <div className="orb-ring inset-0 border-cyber-cyan/20" />
            
            {/* Middle Dashed Ring */}
            <div className="orb-ring orb-ring-dashed inset-4 border-cyber-cyan/15" />
            
            {/* Inner Ring */}
            <div className="orb-ring inset-8 border-cyber-cyan/10" />
            
            {/* Center Image */}
            <div className="absolute inset-12 rounded-full overflow-hidden border border-cyber-cyan/30">
              <img
                src="/images/hero-orb-city.jpg"
                alt="Cyber City"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-cyber-cyan/10" />
            </div>

            {/* Corner Ticks */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 border-t-2 border-cyber-cyan/50" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-4 border-b-2 border-cyber-cyan/50" />
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 border-l-2 border-cyber-cyan/50" />
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 border-r-2 border-cyber-cyan/50" />

            {/* Rotating Scan Arc */}
            <div className="absolute inset-0 animate-spin-slow">
              <div className="absolute top-0 left-1/2 w-px h-1/2 bg-gradient-to-b from-cyber-cyan/60 to-transparent origin-bottom" />
            </div>
          </div>

          {/* Subheadline */}
          <p
            ref={subheadlineRef}
            className="max-w-2xl text-lg sm:text-xl text-cyber-gray mb-8 opacity-0"
          >
            Markhor ICT delivers autonomous cloud protection—monitoring, hardening, 
            and incident response in one unified platform.
          </p>

          {/* CTA Buttons */}
          <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 opacity-0">
            <button
              onClick={() => scrollToSection('#contact')}
              className="cyber-button-primary cyber-button flex items-center justify-center gap-2 group"
            >
              Request a Demo
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => scrollToSection('#services')}
              className="cyber-button flex items-center justify-center gap-2"
            >
              View Services
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cyber-gray/50">
        <span className="text-xs font-mono uppercase tracking-wider">Scroll</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </div>
    </section>
  );
}
