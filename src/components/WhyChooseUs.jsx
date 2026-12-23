import { Clock, Crosshair, ShieldCheck, Users } from 'lucide-react';

const REASONS = [
  {
    title: 'Quality Focus',
    description:
      'Systematic in-process checks and final dimensional verification to ensure every part meets drawing requirements.',
    Icon: ShieldCheck,
  },
  {
    title: 'Precision Work',
    description:
      'Clean surface finishes, accurate toolpath execution, and consistent repeatability across complex geometries.',
    Icon: Crosshair,
  },
  {
    title: 'Reliable Service',
    description:
      'Clear production scheduling and dependable delivery commitments designed to keep your supply chain moving.',
    Icon: Clock,
  },
  {
    title: 'Customer Commitment',
    description:
      'Direct technical communication and responsive support from initial quotation through final dispatch.',
    Icon: Users,
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="w-full bg-[#141B24] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <span className="section-eyebrow text-[#F28C28]/90">Why Choose Us</span>
        <h2 className="mt-3.5 font-display text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[38px] lg:text-[42px]">
          Built on Precision. Driven by Quality.
        </h2>

        {/* 4 Dark Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {REASONS.map(({ title, description, Icon }) => (
            <div
              key={title}
              className="group flex flex-col rounded-[6px] border border-white/[0.08] bg-[#1A2433] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#F28C28]/35 hover:bg-[#1E2A3B]"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-white/10 bg-[#101C2C] text-[#F28C28] transition-colors duration-300 group-hover:border-[#F28C28]/40">
                  <Icon className="h-5 w-5" strokeWidth={1.85} />
                </div>
                <div
                  className="h-px w-8 bg-white/10 transition-colors duration-300 group-hover:bg-[#F28C28]/50"
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-8 font-display text-[19px] font-bold tracking-[-0.01em] text-white">
                {title}
              </h3>

              <p className="mt-3.5 text-[14px] leading-[1.68] text-[#94A3B8]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
