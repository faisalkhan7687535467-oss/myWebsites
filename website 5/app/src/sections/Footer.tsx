import { Shield, Github, Twitter, Linkedin, Youtube } from 'lucide-react';

const footerLinks = {
  platform: [
    { name: 'Features', href: '#shield' },
    { name: 'Pricing', href: '#' },
    { name: 'Documentation', href: '#' },
    { name: 'API', href: '#' },
  ],
  company: [
    { name: 'About', href: '#' },
    { name: 'Blog', href: '#' },
    { name: 'Careers', href: '#' },
    { name: 'Contact', href: '#contact' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Security', href: '#' },
  ],
};

const socialLinks = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export function Footer() {
  const scrollToSection = (href: string) => {
    if (href === '#') return;
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative w-full bg-cyber-black border-t border-cyber-cyan/10">
      {/* Background Grid */}
      <div className="absolute inset-0 cyber-grid opacity-20" />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Shield className="w-8 h-8 text-cyber-cyan" />
              <div>
                <span className="font-heading font-bold text-xl text-cyber-white">
                  Markhor ICT
                </span>
                <span className="block text-[10px] text-cyber-cyan/70 tracking-widest uppercase font-mono">
                  Cybersecurity
                </span>
              </div>
            </div>
            <p className="text-cyber-gray text-sm mb-6 max-w-sm">
              Autonomous cloud protection—monitoring, hardening, and incident 
              response in one unified platform.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/20 flex items-center justify-center text-cyber-cyan hover:bg-cyber-cyan/20 hover:border-cyber-cyan/40 transition-all"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="font-heading font-bold text-cyber-white mb-4">
              Platform
            </h4>
            <ul className="space-y-3">
              {footerLinks.platform.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-sm text-cyber-gray hover:text-cyber-cyan transition-colors"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-heading font-bold text-cyber-white mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-sm text-cyber-gray hover:text-cyber-cyan transition-colors"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-heading font-bold text-cyber-white mb-4">
              Legal
            </h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-sm text-cyber-gray hover:text-cyber-cyan transition-colors"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-cyber-cyan/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-cyber-gray">
            &copy; {new Date().getFullYear()} Markhor ICT. All rights reserved.
          </p>
          <p className="text-sm text-cyber-gray flex items-center gap-2">
            <span className="w-2 h-2 bg-cyber-cyan rounded-full animate-pulse" />
            All systems operational
          </p>
        </div>
      </div>
    </footer>
  );
}
