import { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import cncProductionBayImg from '../assets/cnc_production_bay.jpg';
import qualityInspectionImg from '../assets/quality_inspection.jpg';
import finishedComponentsImg from '../assets/finished_components.jpg';
import cncMillingImg from '../assets/cnc_milling.jpg';
import workshopInteriorImg from '../assets/workshop_interior.jpg';

const PRIMARY_BAY = {
  src: cncProductionBayImg,
  alt: 'Wide view of the CNC production bay with aligned turning and milling centers',
  title: 'CNC Production Bay',
  subtitle: 'Aligned turning and milling centers for batch production',
  tag: 'MACHINING FLOOR',
};

const RIGHT_STACK = [
  {
    src: qualityInspectionImg,
    alt: 'Precision metrology bench with digital height gauge, calipers, and micrometer',
    title: 'Quality Inspection',
    tag: 'METROLOGY',
  },
  {
    src: finishedComponentsImg,
    alt: 'Finished CNC-machined aluminum manifolds, brass fittings, and metal components',
    title: 'Finished Metal Components',
    tag: 'PRECISION PARTS',
  },
];

const BOTTOM_ROW = [
  {
    src: cncMillingImg,
    alt: 'Multi-axis CNC vertical milling process cutting aluminum with coolant',
    title: 'Multi-Axis Machining Process',
    tag: 'CNC MILLING',
  },
  {
    src: workshopInteriorImg,
    alt: 'Symmetrical view of the Bhiwadi CNC workshop interior aisle',
    title: 'Bhiwadi Workshop Interior',
    tag: 'FACILITY',
  },
];

export default function Infrastructure() {
  const [activePhoto, setActivePhoto] = useState(null);

  useEffect(() => {
    if (!activePhoto) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setActivePhoto(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePhoto]);

  return (
    <section
      id="infrastructure"
      className="w-full bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="section-eyebrow text-[#64748B]">Infrastructure</span>
            <h2 className="mt-3.5 font-display text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#101C2C] sm:text-[38px] lg:text-[42px]">
              Machining Bay &amp;
              <br className="hidden sm:inline" /> Workshop Facilities
            </h2>
          </div>

          <p className="max-w-[360px] text-[13.5px] leading-[1.6] text-[#5A6778] md:text-right">
            Inside our Bhiwadi manufacturing facility—equipped for CNC turning,
            milling, component finishing, and dimensional inspection.
          </p>
        </div>

        {/* Asymmetric Top Gallery Grid (7 / 5 split matching Stitch) */}
        <div className="mt-12 grid grid-cols-1 gap-5 lg:mt-14 lg:grid-cols-12">
          {/* Large Featured Left Card */}
          <button
            type="button"
            onClick={() => setActivePhoto(PRIMARY_BAY)}
            className="group relative flex flex-col overflow-hidden rounded-[6px] bg-[#101C2C] text-left shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28] lg:col-span-7 cursor-pointer"
          >
            <div className="relative h-[300px] w-full overflow-hidden sm:h-[400px] lg:h-full lg:min-h-[460px]">
              <img
                src={PRIMARY_BAY.src}
                alt={PRIMARY_BAY.alt}
                className="gallery-img h-full w-full object-cover"
              />
              <span
                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-[3px] bg-[#101C2C]/75 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                aria-hidden="true"
              >
                <Expand className="h-4 w-4" />
              </span>
            </div>
            <div className="flex flex-col gap-2 bg-[#101C2C] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-[17px] font-bold text-white">
                  {PRIMARY_BAY.title}
                </h3>
                <p className="mt-0.5 text-[12.5px] text-[#94A3B8]">
                  {PRIMARY_BAY.subtitle}
                </p>
              </div>
              <span className="shrink-0 text-[11px] font-bold tracking-[0.12em] text-[#F28C28] uppercase">
                {PRIMARY_BAY.tag}
              </span>
            </div>
          </button>

          {/* Right Stacked Column */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {RIGHT_STACK.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setActivePhoto(item)}
                className="group relative flex flex-col overflow-hidden rounded-[6px] bg-[#101C2C] text-left shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28] cursor-pointer"
              >
                <div className="relative h-[220px] w-full overflow-hidden lg:h-[225px]">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="gallery-img h-full w-full object-cover"
                  />
                  <span
                    className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-[3px] bg-[#101C2C]/75 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    aria-hidden="true"
                  >
                    <Expand className="h-4 w-4" />
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 bg-[#101C2C] px-5 py-3.5">
                  <h3 className="font-display text-[14.5px] font-bold text-white">
                    {item.title}
                  </h3>
                  <span className="shrink-0 text-[10.5px] font-semibold tracking-[0.12em] text-[#94A3B8] uppercase">
                    {item.tag}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom 2-Column Row with Light Caption Bars matching Stitch */}
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          {BOTTOM_ROW.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActivePhoto(item)}
              className="group relative flex flex-col overflow-hidden rounded-[6px] border border-[#DDE3EC] bg-[#F4F6F9] text-left transition-shadow duration-300 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28] cursor-pointer"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden sm:h-[270px] sm:aspect-auto">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="gallery-img h-full w-full object-cover"
                />
                <span
                  className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-[3px] bg-[#101C2C]/75 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 bg-[#F4F6F9] px-5 py-3.5">
                <h3 className="font-display text-[14.5px] font-bold text-[#101C2C]">
                  {item.title}
                </h3>
                <span className="shrink-0 text-[10.5px] font-semibold tracking-[0.12em] text-[#64748B] uppercase">
                  {item.tag}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1420]/90 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-[6px] border border-white/15 bg-[#101C2C] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-[3px] bg-[#101C2C]/80 text-white transition-colors hover:bg-[#F28C28] hover:text-[#101C2C] cursor-pointer"
              aria-label="Close image preview"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[75vh] w-full object-contain bg-[#0B1420]"
            />
            <div className="flex flex-col gap-1 border-t border-white/10 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-[17px] font-bold text-white">
                  {activePhoto.title}
                </h3>
                {activePhoto.subtitle && (
                  <p className="text-[13px] text-[#94A3B8]">{activePhoto.subtitle}</p>
                )}
              </div>
              <span className="text-[11px] font-bold tracking-[0.12em] text-[#F28C28] uppercase">
                {activePhoto.tag}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
