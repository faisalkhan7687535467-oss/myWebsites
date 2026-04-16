import { useEffect, useRef } from 'react';
import { 
  Cloud, 
  Shield, 
  Eye, 
  Target, 
  FileCheck, 
  Siren,
  ArrowRight
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Cloud,
    title: 'Cloud Security Posture',
    description: 'Continuous misconfiguration detection + remediation playbooks.',
    features: ['Auto-remediation', 'Compliance checks', 'Risk scoring'],
  },
  {
    icon: Shield,
    title: 'Identity & Access',
    description: 'Least-privilege enforcement and anomaly detection.',
    features: ['IAM audit', 'Privilege review', 'Access analytics'],
  },
  {
    icon: Eye,
    title: 'Threat Detection',
    description: 'Behavioral analytics with low false-positive rates.',
    features: ['ML-powered', 'Real-time alerts', 'Threat intel'],
  },
  {
    icon: Target,
    title: 'Penetration Testing',
    description: 'Adversary simulation with actionable reports.',
    features: ['Red team ops', 'Vulnerability scan', 'Remediation plan'],
  },
  {
    icon: FileCheck,
    title: 'Compliance Automation',
    description: 'Evidence collection mapped to SOC2 / ISO 27001.',
    features: ['SOC 2', 'ISO 27001', 'GDPR ready'],
  },
  {
    icon: Siren,
    title: 'Incident Response',
    description: '24/7 escalation, containment, and recovery.',
    features: ['24/7 SOC', 'Forensics', 'Recovery'],
  },
];

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const cards = cardsRef.current;

    if (!section || !heading || !cards) return;

    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        heading.children,
        { y: 40, opacity: 0 },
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

      // Cards animation
      const cardElements = cards.querySelectorAll('.service-card');
      gsap.fromTo(
        cardElements,
        { y: 60, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: cards,
            start: 'top 85%',
            end: 'top 40%',
            scrub: 1,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-cyber-dark overflow-hidden"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 cyber-grid opacity-30" />
      
      {/* Decorative Glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyber-cyan/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyber-cyan/5 rounded-full blur-3xl" />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-16">
          <span className="font-mono text-xs tracking-[0.3em] text-cyber-cyan/70 uppercase mb-4 block">
            Services
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-cyber-white mb-6">
            A defense stack built for{' '}
            <span className="text-gradient-cyan">speed.</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-cyber-gray">
            From architecture review to incident response, we operate as an extension 
            of your team.
          </p>
        </div>

        {/* Services Grid */}
        <div
          ref={cardsRef}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card glass-card glass-card-hover p-6 lg:p-8 group cursor-pointer opacity-0"
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/30 flex items-center justify-center mb-6 group-hover:bg-cyber-cyan/20 group-hover:border-cyber-cyan/50 transition-all duration-300">
                <service.icon className="w-6 h-6 text-cyber-cyan" />
              </div>

              {/* Title */}
              <h3 className="font-heading text-xl font-bold text-cyber-white mb-3 group-hover:text-cyber-cyan transition-colors">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-cyber-gray text-sm mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-2 mb-6">
                {service.features.map((feature, fIndex) => (
                  <span
                    key={fIndex}
                    className="px-2 py-1 text-xs font-mono text-cyber-cyan/70 bg-cyber-cyan/10 rounded"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              {/* Learn More Link */}
              <div className="flex items-center gap-2 text-cyber-cyan text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                Learn more
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>

        {/* Connector Line (decorative) */}
        <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-cyan/20 to-transparent -z-10" />
      </div>
    </section>
  );
}
