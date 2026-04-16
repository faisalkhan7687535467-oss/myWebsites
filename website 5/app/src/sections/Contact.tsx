import { useState, useEffect, useRef } from 'react';
import { Send, CheckCircle, MapPin, Mail, Phone, Clock } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const left = leftRef.current;
    const right = rightRef.current;

    if (!section || !left || !right) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        left,
        { x: -40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 40%',
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        right,
        { x: 40, opacity: 0, scale: 0.98 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'top 40%',
            scrub: 1,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', company: '', message: '' });
      setIsSubmitted(false);
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-cyber-dark overflow-hidden"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 cyber-grid opacity-30" />
      
      {/* Shield Watermark */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] opacity-5 pointer-events-none">
        <img
          src="/images/shield-abstract.jpg"
          alt=""
          className="w-full h-full object-contain"
        />
      </div>

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left - Info */}
          <div ref={leftRef} className="opacity-0">
            <span className="font-mono text-xs tracking-[0.3em] text-cyber-cyan/70 uppercase mb-4 block">
              Contact
            </span>
            
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-cyber-white mb-6">
              Ready to harden your{' '}
              <span className="text-gradient-cyan">cloud?</span>
            </h2>
            
            <p className="text-lg text-cyber-gray mb-8">
              Tell us what you&apos;re building. We&apos;ll reply with a clear plan in one 
              business day.
            </p>

            {/* Contact Info */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-cyber-cyan/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-cyber-cyan" />
                </div>
                <div>
                  <span className="block text-sm text-cyber-gray">Location</span>
                  <span className="block text-cyber-white">San Francisco, CA</span>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-cyber-cyan/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-cyber-cyan" />
                </div>
                <div>
                  <span className="block text-sm text-cyber-gray">Email</span>
                  <span className="block text-cyber-white">security@markhorict.com</span>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-cyber-cyan/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-cyber-cyan" />
                </div>
                <div>
                  <span className="block text-sm text-cyber-gray">Phone</span>
                  <span className="block text-cyber-white">+1 (555) 123-4567</span>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-cyber-cyan/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-cyber-cyan" />
                </div>
                <div>
                  <span className="block text-sm text-cyber-gray">Support</span>
                  <span className="block text-cyber-white">24/7 SOC Coverage</span>
                </div>
              </div>
            </div>

            <p className="text-sm text-cyber-gray">
              No spam. No sales pressure. Just engineering.
            </p>
          </div>

          {/* Right - Form */}
          <div ref={rightRef} className="opacity-0">
            <div className="glass-card p-8">
              {isSubmitted ? (
                <div className="text-center py-12">
                  <CheckCircle className="w-16 h-16 text-cyber-cyan mx-auto mb-4" />
                  <h3 className="font-heading text-2xl font-bold text-cyber-white mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-cyber-gray">
                    We&apos;ll get back to you within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-cyber-gray mb-2">
                        Name <span className="text-cyber-cyan">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="input-glow w-full"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-cyber-gray mb-2">
                        Email <span className="text-cyber-cyan">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="input-glow w-full"
                        placeholder="john@company.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-cyber-gray mb-2">
                      Company
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="input-glow w-full"
                      placeholder="Your Company"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-cyber-gray mb-2">
                      Message <span className="text-cyber-cyan">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      className="input-glow w-full resize-none"
                      placeholder="Tell us about your security needs..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full cyber-button-primary cyber-button flex items-center justify-center gap-2 group"
                  >
                    Request a Security Review
                    <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
