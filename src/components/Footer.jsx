import { Factory } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'infrastructure', label: 'Infrastructure' },
  { id: 'contact', label: 'Contact' },
];

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const handleScroll = (event, id) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="w-full bg-[#101C2C] text-white">
      <div className="mx-auto max-w-[1280px] px-5 pt-16 pb-10 sm:px-8 lg:px-10">
        {/* Top 3-Column Row */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => handleScroll(e, 'home')}
              className="inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28] rounded-[3px]"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] bg-[#F28C28] text-[#101C2C]">
                <Factory className="h-5 w-5" strokeWidth={2.2} />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-[14px] font-bold tracking-[0.06em] text-white">
                  {SITE_CONFIG.companyName}
                </span>
                <span className="mt-1 text-[10px] font-medium tracking-[0.14em] text-[#94A3B8]">
                  {SITE_CONFIG.locationShort}
                </span>
              </span>
            </a>

            <p className="mt-5 max-w-[340px] text-[13.5px] leading-[1.68] text-[#94A3B8]">
              {SITE_CONFIG.tagline}
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-bold tracking-[0.12em] text-white uppercase">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleScroll(e, link.id)}
                    className="text-[13.5px] text-[#94A3B8] transition-colors duration-200 hover:text-[#F28C28]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information Column */}
          <div className="md:col-span-4">
            <h3 className="text-[11px] font-bold tracking-[0.12em] text-white uppercase">
              Contact Information
            </h3>
            <div className="mt-5 space-y-3 text-[13.5px] leading-[1.6] text-[#94A3B8]">
              <p>{SITE_CONFIG.addressShort}</p>
              <p>
                Phone: <span className="text-[#CBD5E1]">{SITE_CONFIG.phoneFooter}</span>
              </p>
              <p>
                Email:{' '}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-[#CBD5E1] transition-colors hover:text-[#F28C28] break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Divider */}
        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12.5px] text-[#7D8B9E]">
            &copy; {CURRENT_YEAR} B.S.R. Engineering Works. All rights
            reserved.
          </p>
          <p className="text-[11px] font-semibold tracking-[0.12em] text-[#7D8B9E] uppercase">
            Precision CNC &amp; Industrial Job-Work
          </p>
        </div>
      </div>
    </footer>
  );
}
