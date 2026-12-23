import { ArrowRight } from 'lucide-react';
import heroCncImg from '../assets/hero_cnc.jpg';

export default function Hero() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[560px] w-full items-center overflow-hidden bg-[#101C2C] sm:min-h-[640px] lg:min-h-[700px]"
    >
      {/* Background Industrial CNC Photography */}
      <img
        src={heroCncImg}
        alt="CNC machining center illuminated in a precision engineering workshop"
        className="absolute inset-0 h-full w-full object-cover object-[72%_center] opacity-75"
      />

      {/* Deep Navy Directional Overlay for crisp legibility while preserving machine glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(16,28,44,0.96) 0%, rgba(16,28,44,0.84) 40%, rgba(16,28,44,0.45) 75%, rgba(16,28,44,0.68) 100%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(16,28,44,0.5) 0%, transparent 25%, transparent 72%, rgba(16,28,44,0.88) 100%)',
        }}
      />

      {/* Subtle blueprint grid overlay matching Stitch design */}
      <div className="hero-grid-overlay pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="max-w-[780px] animate-fade-up">
          {/* Eyebrow Tag */}
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-[2px] border border-white/15 bg-[#101C2C]/75 px-3.5 py-2 backdrop-blur-[2px]">
            <span className="h-2 w-2 rounded-full bg-[#F28C28]" aria-hidden="true" />
            <span className="text-[11px] font-semibold tracking-[0.14em] text-[#D8E1EC] uppercase">
              CNC Machining &amp; Precision Job-Work &bull; Bhiwadi
            </span>
          </div>

          {/* Main Display Heading */}
          <h1 className="font-display text-[34px] font-bold leading-[1.08] tracking-[-0.025em] text-white sm:text-[48px] lg:text-[58px]">
            <span className="lg:whitespace-nowrap">Precision Engineering.</span>
            <br />
            <span className="lg:whitespace-nowrap">Reliable Manufacturing.</span>
          </h1>

          {/* Supporting Copy */}
          <p className="mt-6 max-w-[540px] text-[15px] leading-[1.68] text-[#B8C4D4] sm:text-[17px]">
            Delivering professional CNC machining and engineering job-work solutions
            with a focus on quality, precision and reliability.
          </p>

          {/* Action Buttons */}
          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
            <button
              id="hero-explore-services"
              type="button"
              onClick={() => scrollToSection('services')}
              className="inline-flex items-center justify-center gap-2.5 rounded-[3px] bg-[#F28C28] px-6 py-3.5 text-[14px] font-semibold text-[#101C2C] transition-all duration-200 hover:bg-[#DC7B1B] hover:shadow-lg hover:shadow-[#F28C28]/15 active:translate-y-px cursor-pointer"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
            </button>
            <button
              id="hero-contact-us"
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center justify-center rounded-[3px] border border-white/30 bg-[#101C2C]/35 px-7 py-3.5 text-[14px] font-semibold text-white transition-all duration-200 hover:border-white/70 hover:bg-white/10 active:translate-y-px cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
