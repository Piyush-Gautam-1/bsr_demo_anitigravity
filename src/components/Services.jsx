import { ArrowRight } from 'lucide-react';
import cncMillingImg from '../assets/cnc_milling.jpg';
import precisionPartsImg from '../assets/precision_parts_table.jpg';
import engineeringSolutionsImg from '../assets/engineering_solutions.jpg';
import customComponentsImg from '../assets/custom_components.jpg';

const SERVICES_DATA = [
  {
    title: 'CNC Machining',
    description:
      'Controlled milling and turning operations for industrial metals, delivering repeatable accuracy across single prototypes and batch runs.',
    image: cncMillingImg,
    alt: 'CNC vertical milling operation cutting aluminum block with coolant spray',
  },
  {
    title: 'Precision Job Work',
    description:
      'Dedicated contract machining and secondary finishing executed strictly to client blueprints and dimensional tolerances.',
    image: precisionPartsImg,
    alt: 'Precision-machined stainless shafts and brass bushings arranged on granite table',
  },
  {
    title: 'Engineering Solutions',
    description:
      'Practical manufacturability support, process planning, and fixture design to optimize component consistency.',
    image: engineeringSolutionsImg,
    alt: 'Engineer inspecting machined aluminum housing alongside technical drawings',
  },
  {
    title: 'Custom Components',
    description:
      'Custom-fabricated flanges, manifolds, shafts, and mechanical sub-assemblies built for demanding industrial environments.',
    image: customComponentsImg,
    alt: 'Custom CNC-machined flanges, manifolds, brackets, and mechanical housings',
  },
];

export default function Services({ onSelectService }) {
  const handleRequestService = (serviceTitle) => {
    if (onSelectService) {
      onSelectService(serviceTitle);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="services" className="w-full bg-[#F4F6F9] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="section-eyebrow text-[#64748B]">Our Services</span>
            <h2 className="mt-3.5 font-display text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#101C2C] sm:text-[38px] lg:text-[42px]">
              Core Machining &amp;
              <br className="hidden sm:inline" /> Engineering Capabilities
            </h2>
          </div>

          <p className="max-w-[340px] text-[13.5px] leading-[1.6] text-[#5A6778] md:text-right">
            Proposed service categories tailored to industrial drawings, material
            specifications, and batch requirements.
          </p>
        </div>

        {/* 4-Column Services Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {SERVICES_DATA.map((service) => (
            <article
              key={service.title}
              className="group flex flex-col overflow-hidden rounded-[5px] border border-[#DDE3EC] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#C5D0DF] hover:shadow-[0_14px_30px_-14px_rgba(16,28,44,0.18)]"
            >
              {/* Photo */}
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#E6ECF3]">
                <img
                  src={service.image}
                  alt={service.alt}
                  className="gallery-img h-full w-full object-cover"
                />
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-[18px] font-bold tracking-[-0.01em] text-[#101C2C]">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-[13.5px] leading-[1.65] text-[#5A6778]">
                  {service.description}
                </p>

                {/* Action Footer */}
                <button
                  type="button"
                  onClick={() => handleRequestService(service.title)}
                  className="mt-6 flex w-full items-center justify-between border-t border-[#E6ECF2] pt-4 text-[13px] font-semibold text-[#101C2C] transition-colors duration-200 hover:text-[#F28C28] cursor-pointer"
                >
                  <span>Request Service</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
