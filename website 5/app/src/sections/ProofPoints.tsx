import { useEffect, useRef, useState } from 'react';
import { Quote } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 99.99, suffix: '%', label: 'Uptime SLA' },
  { value: 2, suffix: ' min', label: 'Mean time to detect' },
  { value: 24, suffix: '/7', label: 'SOC coverage' },
  { value: 40, suffix: '%+', label: 'MTTR reduction' },
];

const testimonials = [
  {
    quote: 'Markhor became our security team overnight. Their response time and expertise are unmatched.',
    author: 'Sarah Chen',
    role: 'CISO, Fintech Corp',
  },
  {
    quote: 'The clearest cloud visibility we\'ve ever had. We can finally see everything in real-time.',
    author: 'Michael Torres',
    role: 'Head of Engineering, SaaS Inc',
  },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const counter = counterRef.current;
    if (!counter) return;

    const trigger = ScrollTrigger.create({
      trigger: counter,
      start: 'top 85%',
      onEnter: () => {
        gsap.to(
          { val: 0 },
          {
            val: value,
            duration: 2,
            ease: 'power2.out',
            onUpdate: function () {
              setCount(Number(this.targets()[0].val.toFixed(2)));
            },
          }
        );
      },
      once: true,
    });

    return () => trigger.kill();
  }, [value]);

  return (
    <span ref={counterRef} className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-cyber-cyan">
      {value % 1 === 0 ? Math.floor(count) : count.toFixed(2)}
      {suffix}
    </span>
  );
}

export function ProofPoints() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const statsEl = statsRef.current;
    const testimonialsEl = testimonialsRef.current;

    if (!section || !heading || !statsEl || !testimonialsEl) return;

    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        heading.children,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 50%',
            scrub: 1,
          },
        }
      );

      // Stats animation
      const statElements = statsEl.querySelectorAll('.stat-item');
      gsap.fromTo(
        statElements,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: statsEl,
            start: 'top 85%',
            end: 'top 50%',
            scrub: 1,
          },
        }
      );

      // Testimonials animation
      const testimonialElements = testimonialsEl.querySelectorAll('.testimonial-card');
      gsap.fromTo(
        testimonialElements,
        { y: 50, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: testimonialsEl,
            start: 'top 85%',
            end: 'top 50%',
            scrub: 1,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="proof"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-cyber-black overflow-hidden"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 cyber-grid opacity-50" />
      
      {/* Decorative Glow */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-cyber-cyan/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-cyber-cyan/5 rounded-full blur-3xl" />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-16">
          <span className="font-mono text-xs tracking-[0.3em] text-cyber-cyan/70 uppercase mb-4 block">
            Proof Points
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-cyber-white">
            Built for teams that can&apos;t afford{' '}
            <span className="text-gradient-cyan">downtime.</span>
          </h2>
        </div>

        {/* Stats Grid */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className="stat-item glass-card p-6 text-center opacity-0"
            >
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              <span className="block text-sm text-cyber-gray mt-2">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div
          ref={testimonialsRef}
          className="grid md:grid-cols-2 gap-6 lg:gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="testimonial-card glass-card p-8 relative opacity-0"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-cyber-cyan/20" />
              
              <p className="text-lg text-cyber-white mb-6 leading-relaxed italic">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-cyber-cyan/20 flex items-center justify-center">
                  <span className="font-heading font-bold text-cyber-cyan">
                    {testimonial.author.charAt(0)}
                  </span>
                </div>
                <div>
                  <span className="block font-medium text-cyber-white">
                    {testimonial.author}
                  </span>
                  <span className="block text-sm text-cyber-gray">
                    {testimonial.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
