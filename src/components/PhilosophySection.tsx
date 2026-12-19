import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FadeIn } from './FadeIn';
import { importImage } from '../utils/assetHelpers';
import { Check } from 'lucide-react';
import {
  ARCHIVE_META,
  PHILOSOPHY_PILLARS,
  OFFICIAL_MOTTO,
  OFFICIAL_PALETTE,
} from '../data/archiveData';
import {
  ArchiveLabel,
  ArchivalCard,
  HeritageDivider,
  ParchmentPanel,
  TicketStub,
  WaxSeal,
} from './archive';

export const PhilosophySection: React.FC = () => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const watermarkX = useTransform(scrollYProgress, [0, 1], ['-6%', '8%']);

  const handleCopyHex = (hex: string) => {
    navigator.clipboard.writeText(hex).catch(() => {});
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1600);
  };

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#053765] text-[#EDE8E2] overflow-hidden"
    >
      <div className="absolute inset-0 archive-paper-grain opacity-50 pointer-events-none" />
      <motion.div
        aria-hidden="true"
        style={{ x: watermarkX }}
        className="pointer-events-none select-none absolute top-28 left-0 right-0 font-mileast italic font-bold text-[18vw] leading-none text-[#EDE8E2]/[0.03] whitespace-nowrap"
      >
        SADAR · KEINSYAFAN · UKHUWAH
      </motion.div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <FadeIn className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <ArchiveLabel folio="BAGIAN 03" text="PHILOSOPHY & THE MEANING" tone="gold" />
          <h2 className="font-mileast text-4xl sm:text-6xl font-bold text-[#EDE8E2] mt-4 leading-tight">
            Falsafah <span className="italic gold-text">Sadar</span> &amp; Keinsyafan
          </h2>
          <HeritageDivider tone="dark" />
          <p className="font-alverata text-sm sm:text-base text-[#EDE8E2]/80 leading-relaxed">
            Landasan pemikiran yang melampaui panggung pertunjukan — membentuk kesadaran, keteguhan pengorbanan, dan keutuhan kebersamaan santri kelas 5 KMI.
          </p>
        </FadeIn>

        {/* Ide Pokok & Mahfudzot Parchment Broadsheet */}
        <FadeIn delay={0.08} className="mb-14">
          <ParchmentPanel showBinderClip className="max-w-5xl mx-auto">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-[#053765]/15">
              <span className="font-cormorant-sc text-xs tracking-[0.22em] uppercase font-bold text-[#026f7a]">
                IDE POKOK &amp; MAHFUDZOT RESMI
              </span>
              <span className="font-cormorant-sc text-xs tracking-[0.2em] uppercase font-bold text-[#8C6828]">
                TEMA: {ARCHIVE_META.themeWord}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <h3 className="font-mileast text-2xl sm:text-4xl font-bold text-[#053765] leading-snug">
                  “{ARCHIVE_META.idePokok}”
                </h3>

                {/* 3 Introspection Theme Questions */}
                <div className="space-y-2 border-l-2 border-[#B58A3C] pl-4 sm:pl-5 py-1">
                  {ARCHIVE_META.themeQuestions.map((q, i) => (
                    <p key={i} className="font-alverata italic text-sm sm:text-base text-[#026f7a] font-medium">
                      {q}
                    </p>
                  ))}
                </div>

                {/* Falsafah Jer Basuki Mawa Beya */}
                <div className="p-4 rounded-lg bg-[#EDE8E2] border border-[#B58A3C]/40">
                  <div className="font-cormorant-sc text-[11px] tracking-[0.22em] uppercase text-[#8C6828] font-bold">
                    FALSAFAH PERJUANGAN
                  </div>
                  <div className="font-mileast text-xl sm:text-2xl font-bold text-[#053765] mt-1">
                    “{ARCHIVE_META.falsafah}”
                  </div>
                  <p className="font-alverata text-xs sm:text-sm text-[#053765]/75 mt-1">
                    {ARCHIVE_META.falsafahMeaning}
                  </p>
                </div>
              </div>

              {/* Arabic Mahfudzot RTL Block */}
              <div className="lg:col-span-5 relative bg-[#053765] text-[#EDE8E2] rounded-xl p-6 sm:p-8 text-center border border-[#B58A3C]/60 shadow-lg">
                <div className="absolute -top-4 -right-3">
                  <WaxSeal variant="teal" size="md" />
                </div>
                <span className="font-cormorant-sc text-[10px] tracking-[0.26em] uppercase text-[#B58A3C] font-bold block mb-4">
                  MAHFUDZOT DRAMA ARENA 5102
                </span>
                <p
                  dir="rtl"
                  lang="ar"
                  className="font-arabic text-3xl sm:text-4xl font-bold text-[#F3E3C2] leading-relaxed mb-4"
                >
                  {ARCHIVE_META.mahfudzotArabic}
                </p>
                <div className="h-px w-20 mx-auto bg-[#B58A3C]/50 mb-3" />
                <p className="font-alverata italic text-sm sm:text-base text-[#EDE8E2]/90">
                  {ARCHIVE_META.mahfudzotLatin}
                </p>
              </div>
            </div>
          </ParchmentPanel>
        </FadeIn>

        {/* Five Pillars of Meaning */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-16">
          {PHILOSOPHY_PILLARS.map((pillar, idx) => (
            <FadeIn key={pillar.num} delay={idx * 0.06}>
              <ArchivalCard folioNumber={pillar.num} tone="bone" className="h-full p-5 sm:p-6">
                <span className="font-cormorant-sc text-[10px] tracking-[0.22em] uppercase text-[#026f7a] font-bold block mb-2">
                  PILAR {pillar.num}
                </span>
                <h4 className="font-mileast text-lg font-bold text-[#053765] leading-snug mb-2.5">
                  {pillar.title}
                </h4>
                <p className="font-alverata text-xs sm:text-sm text-[#053765]/80 leading-relaxed">
                  {pillar.body}
                </p>
              </ArchivalCard>
            </FadeIn>
          ))}
        </div>

        {/* Official Motto as Vintage Perforated Ticket Stub */}
        <FadeIn className="mb-20">
          <div className="text-center mb-8">
            <span className="font-cormorant-sc text-xs tracking-[0.26em] uppercase text-[#B58A3C] font-bold">
              MOTTO RESMI · DRAMA ARENA 5102
            </span>
          </div>
          <div className="max-w-2xl mx-auto">
            <TicketStub
              number={OFFICIAL_MOTTO.num}
              title={OFFICIAL_MOTTO.title}
              description={OFFICIAL_MOTTO.desc}
              code={OFFICIAL_MOTTO.code}
              notchBg="#053765"
            />
          </div>
        </FadeIn>

        {/* Official Brand Identity Archive: Logos & Color System */}
        <FadeIn>
          <div className="rounded-2xl bg-[#032342] border border-[#B58A3C]/40 p-6 sm:p-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-8 border-b border-[#EDE8E2]/15">
              <div>
                <span className="font-cormorant-sc text-xs tracking-[0.24em] uppercase text-[#B58A3C] font-bold">
                  IDENTITAS VISUAL RESMI
                </span>
                <h3 className="font-mileast text-2xl sm:text-3xl font-bold text-[#EDE8E2] mt-1">
                  Lambang, Palet Warna &amp; Tipografi
                </h3>
              </div>
              <p className="font-alverata text-xs sm:text-sm text-[#EDE8E2]/70 max-w-md">
                Seluruh aset logo, stempel, dan komposisi warna mengacu pada dokumen Final Main Concept Drama Arena 5102.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Single Official Logo */}
              <div className="lg:col-span-5">
                <div className="rounded-xl bg-[#053765] border border-[#B58A3C]/45 p-6 flex flex-col items-center text-center">
                  <img
                    src={importImage('003.Logo_DA_Putih.png')}
                    alt="Logo Resmi Drama Arena 5102"
                    className="h-28 w-auto object-contain mb-4"
                  />
                  <div className="font-mileast text-lg font-bold text-[#EDE8E2]">
                    Logo Resmi Drama Arena 5102
                  </div>
                  <div className="font-cormorant-sc text-[11px] tracking-[0.2em] uppercase text-[#B58A3C] font-bold mt-1">
                    Monogram DA · Frame Prangko
                  </div>
                  <p className="font-alverata text-xs text-[#EDE8E2]/80 mt-2.5 leading-relaxed max-w-sm">
                    Monogram huruf D &amp; A sebagai implementasi Pagelaran Seni Akbar Drama Arena kelas 5 KMI, berbingkai prangko yang melambangkan sarana menyampaikan pesan.
                  </p>
                </div>
              </div>

              {/* Four Official Palette Swatches (interactive copy HEX) */}
              <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                {OFFICIAL_PALETTE.map((swatch) => {
                  const isCopied = copiedHex === swatch.hex;
                  return (
                    <motion.button
                      key={swatch.name}
                      type="button"
                      onClick={() => handleCopyHex(swatch.hex)}
                      whileHover={{ y: -6, scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                      title={`Klik untuk menyalin kode ${swatch.hex}`}
                      className="card-sheen text-left rounded-xl bg-[#FAF8F5] text-[#053765] p-3.5 border border-[#B58A3C]/35 hover:border-[#B58A3C] flex flex-col justify-between cursor-pointer shadow-md"
                    >
                      <div>
                        <div
                          className="h-14 w-full rounded-lg border border-[#053765]/15 mb-3 flex items-center justify-end p-2"
                          style={{ backgroundColor: swatch.hex }}
                        >
                          <img src={swatch.seal} alt={swatch.name} className="w-8 h-8 object-contain" />
                        </div>
                        <div className="font-mileast text-sm font-bold text-[#053765]">{swatch.name}</div>
                        <div className="font-cormorant-sc text-[11px] tracking-wider text-[#8C6828] font-bold inline-flex items-center gap-1">
                          {isCopied ? (
                            <>
                              <Check className="w-3 h-3 text-[#026f7a]" />
                              <span className="text-[#026f7a]">Tersalin!</span>
                            </>
                          ) : (
                            <span>{swatch.hex}</span>
                          )}
                        </div>
                      </div>
                      <p className="font-alverata text-[11px] text-[#053765]/75 mt-2 leading-snug">
                        {swatch.meaning}
                      </p>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
export default PhilosophySection;
