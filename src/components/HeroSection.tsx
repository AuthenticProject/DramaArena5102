import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen } from 'lucide-react';
import { importImage } from '../utils/assetHelpers';
import { ARCHIVE_META } from '../data/archiveData';
import { ArchiveLabel, HeritageDivider, StampFrame, WaxSeal } from './archive';

export const FleuronDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <HeritageDivider className={className} />
);

export const SectionLabel: React.FC<{ text: string }> = ({ text }) => (
  <ArchiveLabel text={text} tone="navy" />
);

export const GoldButton: React.FC<{ onClick?: () => void; label: string; outline?: boolean }> = ({
  onClick,
  label,
  outline = false,
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`px-6 py-3 rounded-lg font-cormorant-sc text-xs tracking-[0.2em] uppercase font-bold transition-colors cursor-pointer ${
      outline
        ? 'bg-transparent text-[#053765] border border-[#053765]/35 hover:border-[#B58A3C]'
        : 'bg-[#053765] text-[#EDE8E2] border border-[#B58A3C] hover:bg-[#026f7a]'
    }`}
  >
    {label}
  </button>
);

interface HeroSectionProps {
  onOpenSponsorshipModal: () => void;
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenSponsorshipModal,
  onNavigate,
}) => {
  return (
    <section
      id="hero"
      className="relative pt-28 sm:pt-36 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-12 bg-[#EDE8E2] text-[#053765] editorial-grid-lines overflow-hidden"
    >
      {/* Subtle Paper Grain */}
      <div className="absolute inset-0 archive-paper-grain pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Top Archival Metadata Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 sm:mb-14 border-b border-[#053765]/15"
        >
          <ArchiveLabel folio="ARSIP 01" text={ARCHIVE_META.subtitle} tone="navy" />
          <div className="flex items-center gap-3 font-cormorant-sc text-xs tracking-[0.22em] uppercase text-[#026f7a] font-bold">
            <span>{ARCHIVE_META.academicYear}</span>
            <span className="text-[#B58A3C]">✦</span>
            <span>{ARCHIVE_META.estLabel}</span>
          </div>
        </motion.div>

        {/* Asymmetric Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="lg:col-span-7 text-left"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded bg-[#026f7a]/10 border border-[#026f7a]/30 text-[#026f7a] font-cormorant-sc text-xs tracking-[0.24em] uppercase font-bold mb-5">
              <span>THE ARCHIVE OF STRUGGLE</span>
              <span className="text-[#B58A3C]">·</span>
              <span>TEMA {ARCHIVE_META.themeWord}</span>
            </div>

            <h1 className="font-mileast text-5xl sm:text-7xl xl:text-[84px] font-bold text-[#053765] leading-[0.95] tracking-tight">
              Drama Arena{' '}
              <span className="block sm:inline gold-text italic">5102</span>
            </h1>

            <p className="mt-5 font-mileast italic text-2xl sm:text-3xl text-[#026f7a] leading-snug max-w-2xl">
              “{ARCHIVE_META.idePokok}”
            </p>

            <p className="mt-5 font-alverata text-base sm:text-lg text-[#053765]/80 leading-relaxed max-w-xl">
              {ARCHIVE_META.institution}. Sebuah catatan arsip sejarah tentang kesadaran, pengorbanan, keutuhan ukhuwah, dan persembahan seni bermutu tinggi.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('philosophy')}
                className="group inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-lg bg-[#053765] text-[#EDE8E2] border border-[#B58A3C] font-cormorant-sc text-xs sm:text-sm tracking-[0.2em] uppercase font-bold hover:bg-[#026f7a] transition-colors cursor-pointer shadow-md"
              >
                <BookOpen className="w-4 h-4 text-[#B58A3C]" />
                <span>Telusuri Arsip Falsafah</span>
                <ArrowRight className="w-4 h-4 text-[#B58A3C] transition-transform group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onOpenSponsorshipModal}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#FAF8F5] text-[#053765] border border-[#053765]/30 hover:border-[#B58A3C] font-cormorant-sc text-xs sm:text-sm tracking-[0.2em] uppercase font-bold transition-colors cursor-pointer"
              >
                <span>Kemitraan & Apresiasi</span>
              </button>
            </div>

            {/* Proposal Figures Row (from Draf Proposal DA 5102) */}
            <div className="mt-10 pt-6 border-t border-[#053765]/15 grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <div className="font-mileast text-2xl sm:text-3xl font-bold text-[#053765]">{ARCHIVE_META.participantsCount}</div>
                <div className="font-cormorant-sc text-[10px] tracking-[0.2em] uppercase text-[#026f7a] font-bold mt-0.5">
                  Siswa Kelas 5 KMI
                </div>
              </div>
              <div>
                <div className="font-mileast text-2xl sm:text-3xl font-bold text-[#053765]">{ARCHIVE_META.audienceEstimate}</div>
                <div className="font-cormorant-sc text-[10px] tracking-[0.2em] uppercase text-[#026f7a] font-bold mt-0.5">
                  Estimasi Penonton
                </div>
              </div>
              <div>
                <div className="font-mileast text-2xl sm:text-3xl font-bold text-[#053765]">Est. 2027</div>
                <div className="font-cormorant-sc text-[10px] tracking-[0.2em] uppercase text-[#026f7a] font-bold mt-0.5">
                  Tahun Perhelatan
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Layered Archival Exhibition (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16 }}
            className="lg:col-span-5 relative"
          >
            {/* Primary Key Visual Envelope Stamp */}
            <StampFrame postmarkText="KMI PMDG · 5102" stampBg="#EDE8E2" className="max-w-md mx-auto">
              <div className="relative bg-[#053765] rounded p-5 sm:p-6 text-[#EDE8E2] overflow-hidden">
                <div className="flex items-center justify-between text-[10px] font-cormorant-sc tracking-[0.22em] uppercase text-[#B58A3C] font-bold mb-3">
                  <span>OFFICIAL KEY VISUAL</span>
                  <span>DA · 5102</span>
                </div>

                <div className="relative aspect-[4/3] rounded overflow-hidden bg-[#032342] border border-[#B58A3C]/35 flex items-center justify-center p-2">
                  <img
                    src={importImage('Amplop.png')}
                    alt="Key Visual Amplop dan Segel Emas Drama Arena 5102"
                    className="w-full h-full object-contain"
                  />
                </div>

                <HeritageDivider tone="dark" className="my-4" />

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={importImage('003.Logo_DA_Putih.png')}
                      alt="Logo Resmi Drama Arena 5102"
                      className="h-12 w-auto object-contain"
                    />
                    <div className="text-left">
                      <div className="font-cormorant-sc text-[10px] tracking-[0.22em] uppercase text-[#B58A3C] font-bold">
                        LAMBANG RESMI
                      </div>
                      <div className="font-alverata text-xs text-[#EDE8E2]/80">
                        Monogram DA · Frame Prangko
                      </div>
                    </div>
                  </div>
                  <WaxSeal variant="gold" size="sm" />
                </div>
              </div>
            </StampFrame>
          </motion.div>
        </div>
      </div>

      {/* Bottom Arabesque Border Accent */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-3 bg-repeat-x opacity-45 pointer-events-none"
        style={{ background: 'repeating-linear-gradient(90deg, #B58A3C 0 18px, transparent 18px 26px, #026f7a 26px 38px, transparent 38px 46px)' }}
      />
    </section>
  );
};
export default HeroSection;
