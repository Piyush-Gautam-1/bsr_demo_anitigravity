import { ArrowRight } from 'lucide-react';
import workshopInteriorImg from '../assets/workshop_interior.jpg';

export default function About() {
  const handleDiscoverMore = () => {
    const el = document.getElementById('infrastructure');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="about" className="w-full bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Workshop Photo with signature orange bottom accent */}
          <div className="lg:col-span-6">
            <div className="group overflow-hidden rounded-[6px] border-b-[4px] border-[#F28C28] bg-[#F4F6F9] shadow-[0_14px_38px_-14px_rgba(16,28,44,0.22)]">
              <img
                src={workshopInteriorImg}
                alt="B.S.R. Engineering Works CNC machine shop interior corridor in Bhiwadi"
                className="gallery-img aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          {/* Right Copy Block */}
          <div className="lg:col-span-6">
            <span className="section-eyebrow text-[#64748B]">About Us</span>

            <h2 className="mt-4 font-display text-[30px] font-bold leading-[1.16] tracking-[-0.02em] text-[#101C2C] sm:text-[38px] lg:text-[42px]">
              Engineering Excellence
              <br />
              You Can Rely On
            </h2>

            <div className="mt-5 h-[3px] w-14 bg-[#F28C28]" aria-hidden="true" />

            <p className="mt-7 text-[15.5px] leading-[1.72] text-[#334155]">
              Based in Bhiwadi, India, B.S.R. Engineering Works provides CNC
              machining, precision engineering, and industrial job-work services
              for manufacturing businesses and industrial clients.
            </p>

            <p className="mt-4 text-[15px] leading-[1.72] text-[#5A6778]">
              Our workshop is structured around disciplined machining practices,
              clean dimensional control, and dependable turnaround—supporting both
              recurring production batches and specialized engineering requirements.
            </p>

            <div className="mt-9">
              <button
                id="about-discover-more"
                type="button"
                onClick={handleDiscoverMore}
                className="inline-flex items-center gap-2.5 rounded-[3px] bg-[#101C2C] px-6 py-3.5 text-[13.5px] font-semibold text-white transition-all duration-200 hover:bg-[#1A2B42] hover:shadow-md active:translate-y-px cursor-pointer"
              >
                Discover More
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
