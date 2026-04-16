import { useEffect, useRef } from 'react';
import { ArrowRight, Radar, Lock, Search, RefreshCw } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { icon: Radar, label: 'Detect', description: 'Anomaly triggers' },
  { icon: Lock, label: 'Contain', description: 'Isolate resources' },
  { icon: Search, label: 'Analyze', description: 'Root cause + timeline' },
  { icon: RefreshCw, label: 'Recover', description: 'Restore + harden' },
];

export function ResponseFlow() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const content = contentRef.current;
    const stepsEl = stepsRef.current;

    if (!section || !image || !content || !stepsEl) return;

    const ctx = gsap.context(() => {
      // Image animation
      gsap.fromTo(
        image,
        { x: '60vw', opacity: 0, scale: 0.95 },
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
        { x: '-40vw', opacity: 0 },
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

      // Steps animation
      const stepElements = stepsEl.querySelectorAll('.step-item');
      gsap.fromTo(
        stepElements,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: stepsEl,
            start: 'top 85%',
            end: 'top 60%',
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
      id="process"
      ref={sectionRef}
      className="relative w-full min-h-screen flex items-center py-20 lg:py-0 bg-cyber-dark overflow-hidden"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 cyber-grid opacity-30" />
      
      {/* Radial Vignette */}
      <div className="absolute inset-0 bg-radial-vignette pointer-events-none" />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Content */}
          <div ref={contentRef} className="opacity-0">
            {/* Eyebrow */}
            <span className="font-mono text-xs tracking-[0.3em] text-cyber-cyan/70 uppercase mb-4 block">
              Incident Response
            </span>

            {/* Headline */}
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-cyber-white mb-6 leading-tight">
              When seconds matter,{' '}
              <span className="text-gradient-cyan">we&apos;re already moving.</span>
            </h2>

            {/* Body */}
            <p className="text-lg text-cyber-gray mb-8 leading-relaxed">
              Markhor&apos;s runbooks automate containment while our analysts investigate 
              root cause—so you recover faster with full forensics.
            </p>

            {/* Process Steps */}
            <div ref={stepsRef} className="mb-8">
              <div className="flex flex-wrap gap-3">
                {steps.map((step, index) => (
                  <div
                    key={index}
                    className="step-item flex items-center gap-3 px-4 py-3 rounded-lg bg-cyber-black/50 border border-cyber-cyan/20 hover:border-cyber-cyan/40 transition-colors opacity-0"
                  >
                    <div className="w-8 h-8 rounded-full bg-cyber-cyan/10 flex items-center justify-center">
                      <step.icon className="w-4 h-4 text-cyber-cyan" />
                    </div>
                    <div>
                      <span className="block text-sm font-bold text-cyber-white">
                        {step.label}
                      </span>
                      <span className="block text-xs text-cyber-gray">
                        {step.description}
                      </span>
                    </div>
                    {index < steps.length - 1 && (
                      <ArrowRight className="w-4 h-4 text-cyber-cyan/50 hidden sm:block" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={() => scrollToSection('#contact')}
              className="cyber-button flex items-center gap-2 group"
            >
              Meet the Team
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Right - Image */}
          <div ref={imageRef} className="relative opacity-0">
            <div className="relative rounded-2xl overflow-hidden border border-cyber-cyan/20 neon-border-hover">
              <img
                src="/images/security-analyst.jpg"
                alt="Security Analyst"
                className="w-full aspect-video object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cyber-black/60 to-transparent" />
              
              {/* Overlay Stats */}
              <div className="absolute bottom-4 left-4 right-4 flex justify-between">
                <div className="glass-card px-4 py-2">
                  <span className="block text-xs text-cyber-gray">Response Time</span>
                  <span className="block text-lg font-bold text-cyber-cyan">&lt; 2 min</span>
                </div>
                <div className="glass-card px-4 py-2">
                  <span className="block text-xs text-cyber-gray">Uptime</span>
                  <span className="block text-lg font-bold text-cyber-cyan">99.99%</span>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border border-cyber-cyan/20 rounded-lg -z-10" />
            <div className="absolute -top-4 -right-4 w-16 h-16 border border-cyber-cyan/10 rounded-lg -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
