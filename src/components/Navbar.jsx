import { useEffect, useState } from 'react';
import { ArrowRight, Factory, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'infrastructure', label: 'Infrastructure' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = (event, id) => {
    event.preventDefault();
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-[#101C2C] transition-shadow duration-300 ${
        scrolled ? 'border-b border-white/10 shadow-lg shadow-black/25' : 'border-b border-white/5'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28] rounded-[3px]"
          aria-label="B.S.R. Engineering Works Home"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] bg-[#F28C28] text-[#101C2C] transition-transform duration-200 group-hover:scale-105">
            <Factory className="h-5 w-5" strokeWidth={2.2} />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[13px] font-bold tracking-[0.06em] text-white sm:text-[14px]">
              {SITE_CONFIG.companyName}
            </span>
            <span className="mt-1 text-[10px] font-medium tracking-[0.14em] text-[#94A3B8]">
              {SITE_CONFIG.locationShort}
            </span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`relative text-[13px] font-medium tracking-[0.01em] transition-colors duration-200 ${
                  isActive ? 'text-white' : 'text-[#A6B3C2] hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute -bottom-1.5 left-0 h-[2px] w-full bg-[#F28C28] rounded-full" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, 'contact')}
            className="inline-flex items-center gap-2 rounded-[3px] bg-[#F28C28] px-4 py-2.5 text-[13px] font-semibold text-[#101C2C] transition-all duration-200 hover:bg-[#DC7B1B] active:translate-y-px"
          >
            Get a Quote
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.4} />
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          id="mobile-menu-toggle"
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-white/15 text-white transition-colors hover:border-[#F28C28] hover:text-[#F28C28] md:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <div
        id="mobile-nav-menu"
        className={`overflow-hidden border-t border-white/10 bg-[#0D1724] transition-all duration-300 ease-in-out md:hidden ${
          menuOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0 border-t-0'
        }`}
      >
        <nav className="flex flex-col space-y-1 px-5 py-4" aria-label="Mobile Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`rounded-[3px] px-3 py-2.5 text-[14px] font-medium transition-colors ${
                  isActive
                    ? 'bg-white/10 text-white border-l-2 border-[#F28C28]'
                    : 'text-[#B2BECD] hover:bg-white/5 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="pt-3">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className="flex w-full items-center justify-center gap-2 rounded-[3px] bg-[#F28C28] px-4 py-3 text-[14px] font-semibold text-[#101C2C] transition-colors hover:bg-[#DC7B1B]"
            >
              Get a Quote
              <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
