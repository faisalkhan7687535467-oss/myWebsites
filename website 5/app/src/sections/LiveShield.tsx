import { useEffect, useRef } from 'react';
import { Check, ArrowRight, Download } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    title: 'Real-time inventory',
    description: 'Every asset, every change.',
  },
  {
    title: 'Policy-as-code',
    description: 'Enforce guardrails automatically.',
  },
  {
    title: 'Alert triage',
    description: 'Prioritize by business impact.',
  },
];

export function LiveShield() {
  const sectionRef = useRef<HTMLElement>(null);
  const shieldRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const leftContentRef = useRef<HTMLDivElement>(null);
  const rightContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const shield = shieldRef.current;
    const headline = headlineRef.current;
    const leftContent = leftContentRef.current;
    const rightContent = rightContentRef.current;

    if (!section || !shield || !headline || !leftContent || !rightContent) return;

    const ctx = gsap.context(() => {
      // Shield animation
      gsap.fromTo(
        shield,
        { scale: 0.6, opacity: 0, rotate: -8 },
        {
          scale: 1,
          opacity: 1,
          rotate: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 30%',
            scrub: 1,
          },
        }
      );

      // Headline animation
      gsap.fromTo(
        headline,
        { y: -50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'top 40%',
            scrub: 1,
          },
        }
      );

      // Left content
      gsap.fromTo(
        leftContent,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            end: 'top 30%',
            scrub: 1,
          },
        }
      );

      // Right content
      gsap.fromTo(
        rightContent,
        { x: 50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            end: 'top 30%',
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
      id="shield"
      ref={sectionRef}
      className="relative w-full min-h-screen flex items-center py-20 lg:py-0 bg-cyber-black overflow-hidden"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 cyber-grid opacity-50" />
      
      {/* Radial Vignette */}
      <div className="absolute inset-0 bg-radial-vignette pointer-events-none" />

      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyber-cyan/5 rounded-full blur-3xl" />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Headline */}
        <h2
          ref={headlineRef}
          className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-center text-cyber-white mb-12 lg:mb-16 opacity-0"
        >
          Live Shield.{' '}
          <span className="text-gradient-cyan">Zero blind spots.</span>
        </h2>

        <div className="grid lg:grid-cols-3 gap-12 lg:gap-8 items-center">
          {/* Left - Features */}
          <div ref={leftContentRef} className="order-2 lg:order-1 opacity-0">
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-lg border border-cyber-cyan/10 bg-cyber-dark/50 hover:border-cyber-cyan/30 transition-colors"
                >
                  <div className="w-6 h-6 rounded-full bg-cyber-cyan/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-cyber-cyan" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-cyber-white mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-cyber-gray">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Center - Shield Orb */}
          <div
            ref={shieldRef}
            className="order-1 lg:order-2 flex justify-center opacity-0"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              {/* Outer Ring */}
              <div className="absolute inset-0 rounded-full border border-cyber-cyan/20" />
              
              {/* Dashed Ring (rotating) */}
              <div className="absolute inset-2 rounded-full border-2 border-dashed border-cyber-cyan/15 animate-dash-rotate" />
              
              {/* Inner Ring */}
              <div className="absolute inset-4 rounded-full border border-cyber-cyan/10" />
              
              {/* Center Image */}
              <div className="absolute inset-6 rounded-full overflow-hidden border-2 border-cyber-cyan/30">
                <img
                  src="/images/data-center-corridor.jpg"
                  alt="Data Center"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-cyber-cyan/10" />
              </div>

              {/* Pulse Effect */}
              <div className="absolute inset-0 rounded-full border border-cyber-cyan/30 animate-ping opacity-20" style={{ animationDuration: '3s' }} />
              
              {/* Corner Markers */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 border-t-2 border-l-2 border-cyber-cyan/50 -translate-y-1" />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 border-b-2 border-r-2 border-cyber-cyan/50 translate-y-1" />
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-3 border-l-2 border-b-2 border-cyber-cyan/50 -translate-x-1" />
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 border-r-2 border-t-2 border-cyber-cyan/50 translate-x-1" />
            </div>
          </div>

          {/* Right - CTA */}
          <div ref={rightContentRef} className="order-3 opacity-0">
            <div className="glass-card p-6 lg:p-8">
              <h3 className="font-heading text-xl font-bold text-cyber-white mb-4">
                Ready to secure your infrastructure?
              </h3>
              <p className="text-cyber-gray text-sm mb-6">
                Get a personalized demo of the Markhor platform and see how we can 
                protect your cloud environment.
              </p>
              
              <div className="space-y-3">
                <button
                  onClick={() => scrollToSection('#contact')}
                  className="w-full cyber-button-primary cyber-button flex items-center justify-center gap-2 group"
                >
                  Talk to an Engineer
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
                
                <button className="w-full cyber-button flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" />
                  Download Data Sheet
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
