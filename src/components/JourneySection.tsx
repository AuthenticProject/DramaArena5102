import React, { useState } from 'react';
import { FadeIn } from './FadeIn';
import { JOURNEY_TIMELINE, type TimelineEntry } from '../data/archiveData';
import { ArchiveLabel, ArchivalCard, HeritageDivider, StampFrame } from './archive';
import { Calendar, CheckCircle2, Clock } from 'lucide-react';

export const JourneySection: React.FC = () => {
  const [selectedEntry, setSelectedEntry] = useState<TimelineEntry>(JOURNEY_TIMELINE[0]);

  const statusConfig = {
    selesai: { label: 'Arsip Tercatat', icon: CheckCircle2, cls: 'bg-[#026f7a]/15 text-[#026f7a] border-[#026f7a]/35' },
    berlangsung: { label: 'Tahap Berjalan', icon: Clock, cls: 'bg-[#B58A3C]/15 text-[#8C6828] border-[#B58A3C]/45' },
    terjadwal: { label: 'Agenda Mendatang', icon: Calendar, cls: 'bg-[#053765]/10 text-[#053765] border-[#053765]/25' },
  };

  return (
    <section
      id="journey"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#EDE8E2] text-[#053765] editorial-grid-lines overflow-hidden"
    >
      <div className="absolute inset-0 archive-paper-grain pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <FadeIn className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <ArchiveLabel folio="BAGIAN 04" text="THE JOURNEY & TIMELINE" tone="navy" />
          <h2 className="font-mileast text-4xl sm:text-6xl font-bold text-[#053765] mt-4 leading-tight">
            Jejak Perjalanan <span className="italic text-[#026f7a]">5102</span>
          </h2>
          <HeritageDivider />
          <p className="font-alverata text-sm sm:text-base text-[#053765]/80 leading-relaxed">
            Kronik persiapan dan tahapan perjuangan dari musyawarah awal hingga malam puncak perhelatan seni akbar.
          </p>
        </FadeIn>

        {/* Interactive Timeline + Featured Journal Entry */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Vertical Archive Timeline (7 cols) */}
          <div className="lg:col-span-7 relative pl-6 sm:pl-8 border-l-2 border-dashed border-[#B58A3C]/55 space-y-6">
            {JOURNEY_TIMELINE.map((entry, idx) => {
              const isSelected = selectedEntry.id === entry.id;
              const StatusIcon = statusConfig[entry.status].icon;

              return (
                <FadeIn key={entry.id} delay={idx * 0.06}>
                  <div className="relative">
                    {/* Timeline Node */}
                    <span
                      className={`absolute -left-[33px] sm:-left-[41px] top-6 w-4 h-4 rounded-full border-2 transition-colors ${
                        isSelected
                          ? 'bg-[#B58A3C] border-[#053765] scale-110'
                          : 'bg-[#EDE8E2] border-[#B58A3C]'
                      }`}
                    />

                    <ArchivalCard
                      onClick={() => setSelectedEntry(entry)}
                      folioNumber={String(idx + 1).padStart(2, '0')}
                      tone={isSelected ? 'navy' : 'bone'}
                      className="p-5 sm:p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="font-cormorant-sc text-xs tracking-[0.22em] uppercase font-bold text-[#B58A3C]">
                          {entry.folio} · {entry.date}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded border text-[10px] font-cormorant-sc tracking-widest uppercase font-bold ${
                            isSelected
                              ? 'bg-[#EDE8E2]/15 text-[#F3E3C2] border-[#B58A3C]/50'
                              : statusConfig[entry.status].cls
                          }`}
                        >
                          <StatusIcon className="w-3 h-3" />
                          {statusConfig[entry.status].label}
                        </span>
                      </div>

                      <h3
                        className={`font-mileast text-xl sm:text-2xl font-bold mb-2 ${
                          isSelected ? 'text-[#EDE8E2]' : 'text-[#053765]'
                        }`}
                      >
                        {entry.title}
                      </h3>

                      <p
                        className={`font-alverata text-xs sm:text-sm leading-relaxed ${
                          isSelected ? 'text-[#EDE8E2]/85' : 'text-[#053765]/75'
                        }`}
                      >
                        {entry.desc}
                      </p>
                    </ArchivalCard>
                  </div>
                </FadeIn>
              );
            })}
          </div>

          {/* Right: Sticky Stamp Frame Journal Detail (5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <StampFrame postmarkText={selectedEntry.stampCode} stampBg="#EDE8E2">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-[10px] font-cormorant-sc tracking-[0.22em] uppercase font-bold text-[#026f7a]">
                  <span>CATATAN JURNAL TERPILIH</span>
                  <span className="text-[#B58A3C]">{selectedEntry.folio}</span>
                </div>

                {selectedEntry.image && (
                  <div className="aspect-[16/10] w-full rounded overflow-hidden bg-[#053765]/5 border border-[#053765]/15">
                    <img
                      src={selectedEntry.image}
                      alt={selectedEntry.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div>
                  <div className="font-cormorant-sc text-xs tracking-[0.2em] uppercase text-[#B58A3C] font-bold">
                    {selectedEntry.date}
                  </div>
                  <h3 className="font-mileast text-2xl font-bold text-[#053765] mt-1">
                    {selectedEntry.title}
                  </h3>
                  <p className="font-alverata text-sm text-[#053765]/80 leading-relaxed mt-2">
                    {selectedEntry.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-dashed border-[#053765]/20 flex items-center justify-between text-[11px] font-cormorant-sc tracking-wider uppercase text-[#053765]/60">
                  <span>Kode Stempel: {selectedEntry.stampCode}</span>
                  <span>Arsip Terverifikasi</span>
                </div>
              </div>
            </StampFrame>
          </div>
        </div>
      </div>
    </section>
  );
};
export default JourneySection;
