import React from 'react';
import { FadeIn } from './FadeIn';
import { PERFORMANCE_PILLARS, SHOWS_DATA } from '../data/archiveData';
import type { ShowCategoryData } from '../types';
import { ArchiveLabel, ArchivalCard, HeritageDivider, EditorialImageFrame } from './archive';

interface PerformanceSectionProps {
  onOpenShowDetail: (show: ShowCategoryData) => void;
}

export const PerformanceSection: React.FC<PerformanceSectionProps> = ({ onOpenShowDetail }) => {
  return (
    <section
      id="performance"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#EDE8E2] text-[#053765] editorial-grid-lines overflow-hidden"
    >
      <div className="absolute inset-0 archive-paper-grain pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <FadeIn className="text-center max-w-3xl mx-auto mb-14">
          <ArchiveLabel folio="BAGIAN 07" text="THE PERFORMANCE" tone="navy" />
          <h2 className="font-mileast text-4xl sm:text-6xl font-bold text-[#053765] mt-4 leading-tight">
            Ragam <span className="italic text-[#026f7a]">Pagelaran Seni</span>
          </h2>
          <HeritageDivider />
          <p className="font-alverata text-sm sm:text-base text-[#053765]/80 leading-relaxed">
            Empat unsur utama pertunjukan dan kategori seni yang disiapkan oleh siswa Kelas 5 KMI Pondok Modern Darussalam Gontor. Susunan jadwal terperinci akan diperbarui setelah penetapan resmi acara.
          </p>
        </FadeIn>

        {/* 4 Unsur Utama Pertunjukan */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {PERFORMANCE_PILLARS.map((pillar, idx) => (
            <FadeIn key={pillar.number} delay={idx * 0.06}>
              <ArchivalCard folioNumber={pillar.number} className="h-full p-6">
                <span className="font-cormorant-sc text-[10px] tracking-[0.24em] uppercase text-[#8C6828] font-bold">
                  UNSUR {pillar.number}
                </span>
                <h3 className="font-mileast text-2xl font-bold text-[#053765] mt-1">
                  {pillar.title}
                </h3>
                <div className="font-cormorant-sc text-xs tracking-wider uppercase text-[#026f7a] font-bold mt-0.5 mb-3">
                  {pillar.subtitle}
                </div>
                <p className="font-alverata text-xs sm:text-sm text-[#053765]/80 leading-relaxed">
                  {pillar.desc}
                </p>
              </ArchivalCard>
            </FadeIn>
          ))}
        </div>

        {/* 4 Show Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {SHOWS_DATA.map((show, idx) => (
            <FadeIn key={show.id} delay={idx * 0.08}>
              <ArchivalCard
                onClick={() => onOpenShowDetail(show)}
                folioNumber={show.number}
                className="h-full flex flex-col justify-between p-5 sm:p-6"
              >
                <div>
                  <EditorialImageFrame
                    src={show.img}
                    alt={show.title}
                    archiveCode={show.category}
                    aspectClass="aspect-[16/9]"
                    className="mb-5 !p-1.5"
                  />

                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-cormorant-sc text-xs tracking-[0.22em] uppercase text-[#026f7a] font-bold">
                      {show.category}
                    </span>
                    <span className="font-cormorant-sc text-xs tracking-[0.2em] uppercase text-[#8C6828] font-bold">
                      BABAK {show.number}
                    </span>
                  </div>

                  <h3 className="font-mileast text-2xl sm:text-3xl font-bold text-[#053765] mb-3">
                    {show.title}
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {show.items.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1 rounded bg-[#EDE8E2] border border-[#053765]/15 font-cormorant-sc text-xs tracking-wider uppercase font-bold text-[#053765]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-3.5 border-t border-dashed border-[#053765]/20 flex items-center justify-between font-cormorant-sc text-xs tracking-[0.2em] uppercase font-bold text-[#8C6828]">
                  <span>DOKUMENTASI &amp; RINCIAN</span>
                  <span>Lihat Detail →</span>
                </div>
              </ArchivalCard>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
export default PerformanceSection;
