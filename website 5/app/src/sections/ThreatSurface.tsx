import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function ThreatSurface() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const bracketsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const content = contentRef.current;
    const brackets = bracketsRef.current;

    if (!section || !image || !content || !brackets) return;

    const ctx = gsap.context(() => {
      // Image animation
      gsap.fromTo(
        image,
        { x: '-60vw', opacity: 0, scale: 0.95 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 30%',
            scrub: 1,
          },
        }
      );

      // Content animation
      gsap.fromTo(
        content,
        { x: '40vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'top 30%',
            scrub: 1,
          },
        }
      );

      // Brackets animation
      const bracketElements = brackets.querySelectorAll('.target-bracket');
      gsap.fromTo(
        bracketElements,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          stagger: 0.1,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            end: 'top 40%',
            scrub: 1,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="platform"
      ref={sectionRef}
      className="relative w-full min-h-screen flex items-center py-20 lg:py-0 bg-cyber-black overflow-hidden"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 cyber-grid opacity-50" />
      
      {/* Radial Vignette */}
      <div className="absolute inset-0 bg-radial-vignette pointer-events-none" />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Image Card */}
          <div ref={imageRef} className="relative opacity-0">
            <div className="relative rounded-2xl overflow-hidden border border-cyber-cyan/20 neon-border-hover">
              <img
                src="/images/server-room.jpg"
                alt="Server Room"
                className="w-full aspect-video object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cyber-black/60 to-transparent" />
              
              {/* Target Brackets */}
              <div ref={bracketsRef} className="absolute inset-0 pointer-events-none">
                <div className="target-bracket target-bracket-tl" />
                <div className="target-bracket target-bracket-tr" />
                <div className="target-bracket target-bracket-bl" />
                <div className="target-bracket target-bracket-br" />
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border border-cyber-cyan/20 rounded-lg -z-10" />
            <div className="absolute -top-4 -left-4 w-16 h-16 border border-cyber-cyan/10 rounded-lg -z-10" />
          </div>

          {/* Right - Content */}
          <div ref={contentRef} className="opacity-0">
            {/* Eyebrow */}
            <span className="font-mono text-xs tracking-[0.3em] text-cyber-cyan/70 uppercase mb-4 block">
              Visibility First
            </span>

            {/* Headline */}
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-cyber-white mb-6 leading-tight">
              You can&apos;t protect{' '}
              <span className="text-gradient-cyan">what you can&apos;t see.</span>
            </h2>

            {/* Body */}
            <p className="text-lg text-cyber-gray mb-8 leading-relaxed">
              Markhor maps your entire cloud estate—assets, identities, APIs, and data 
              flows—into a live topology that updates as you scale. Real-time visibility 
              means real-time protection.
            </p>

            {/* Features List */}
            <ul className="space-y-3 mb-8">
              {[
                'Complete asset discovery and inventory',
                'Identity and access mapping',
                'API endpoint monitoring',
                'Data flow visualization',
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3 text-cyber-gray">
                  <div className="w-1.5 h-1.5 bg-cyber-cyan rounded-full" />
                  {item}
                </li>
              ))}
            </ul>

            {/* CTA */}
            <button
              onClick={() => scrollToSection('#shield')}
              className="cyber-button flex items-center gap-2 group"
            >
              See the Platform
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
