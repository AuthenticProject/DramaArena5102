import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion';
import { ArrowRight, BookOpen } from 'lucide-react';
import { importImage } from '../utils/assetHelpers';
import { ARCHIVE_META } from '../data/archiveData';
import { ArchiveLabel, HeritageDivider, StampFrame, WaxSeal } from './archive';
import { CountUpNumber } from './archive/CountUpNumber';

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
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const textParallaxY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const logoParallaxY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const gridParallaxY = useTransform(scrollYProgress, [0, 1], [0, 72]);

  const [pulseCount, setPulseCount] = useState(0);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 180,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 180,
    damping: 20,
  });
  const spotBg = useTransform(
    [spotX, spotY],
    ([x, y]) =>
      `radial-gradient(280px circle at ${x}% ${y}%, rgba(181,138,60,0.34), rgba(2,111,122,0.14) 42%, transparent 72%)`
  );

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px - 0.5);
    mouseY.set(py - 0.5);
    spotX.set(px * 100);
    spotY.set(py * 100);
  };

  const handleCardLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    spotX.set(50);
    spotY.set(50);
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative pt-28 sm:pt-36 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-12 bg-[#EDE8E2] text-[#053765] overflow-hidden"
    >
      {/* Parallax Architectural Grid */}
      <motion.div
        aria-hidden="true"
        style={{ y: gridParallaxY }}
        className="absolute inset-0 editorial-grid-lines pointer-events-none"
      />
      {/* Subtle Paper Grain */}
      <div className="absolute inset-0 archive-paper-grain pointer-events-none" />
      {/* Soft Ambient Golden Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-[#B58A3C]/12 blur-[110px]"
      />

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
            style={{ y: textParallaxY }}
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

            {/* Proposal Figures Row with animated CountUp */}
            <div className="mt-10 pt-6 border-t border-[#053765]/15 grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <div className="font-mileast text-2xl sm:text-3xl font-bold text-[#053765]">
                  <CountUpNumber target={450} />
                </div>
                <div className="font-cormorant-sc text-[10px] tracking-[0.2em] uppercase text-[#026f7a] font-bold mt-0.5">
                  Siswa Kelas 5 KMI
                </div>
              </div>
              <div>
                <div className="font-mileast text-2xl sm:text-3xl font-bold text-[#053765]">
                  <CountUpNumber target={6000} suffix="+" />
                </div>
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

          {/* Right Interactive 3D Official Logo Showcase (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
            style={{ perspective: 1100, y: logoParallaxY }}
          >
            <motion.div
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              onClick={() => setPulseCount((c) => c + 1)}
              style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
              whileTap={{ scale: 0.985 }}
              className="cursor-pointer select-none"
              title="Arahkan kursor atau klik lambang resmi"
            >
              <StampFrame postmarkText="KMI PMDG · 5102" stampBg="#EDE8E2" className="max-w-md mx-auto">
                <div className="relative bg-gradient-to-br from-[#053765] via-[#042c52] to-[#021b33] rounded p-6 sm:p-8 text-[#EDE8E2] overflow-hidden min-h-[360px] flex flex-col items-center justify-center">
                  {/* Interactive Cursor Spotlight */}
                  <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{ background: spotBg }}
                  />

                  {/* Subtle Shimmer Sweep */}
                  <motion.div
                    aria-hidden="true"
                    animate={{ x: ['-140%', '240%'] }}
                    transition={{ duration: 5.5, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' }}
                    className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#F3E3C2]/15 to-transparent -skew-x-12"
                  />

                  {/* Ambient Orbiting Rings */}
                  <motion.div
                    aria-hidden="true"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                    className="pointer-events-none absolute w-64 h-64 sm:w-72 sm:h-72 rounded-full border border-dashed border-[#B58A3C]/35"
                  />
                  <motion.div
                    aria-hidden="true"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                    className="pointer-events-none absolute w-52 h-52 sm:w-56 sm:h-56 rounded-full border border-[#026f7a]/45"
                  />

                  {/* Click Ripple Ring */}
                  {pulseCount > 0 && (
                    <motion.span
                      key={pulseCount}
                      aria-hidden="true"
                      initial={{ scale: 0.4, opacity: 0.7 }}
                      animate={{ scale: 2.1, opacity: 0 }}
                      transition={{ duration: 0.85, ease: 'easeOut' }}
                      className="pointer-events-none absolute w-40 h-40 rounded-full border-2 border-[#B58A3C]"
                    />
                  )}

                  {/* Floating Sparkle Particles */}
                  {[
                    { top: '14%', left: '16%', dur: 3.4, delay: 0 },
                    { top: '20%', right: '14%', dur: 4.1, delay: 0.6 },
                    { bottom: '20%', left: '14%', dur: 3.8, delay: 1.1 },
                    { bottom: '16%', right: '18%', dur: 3.2, delay: 0.4 },
                  ].map((pt, i) => (
                    <motion.span
                      key={i}
                      aria-hidden="true"
                      style={{ top: pt.top, left: pt.left, right: pt.right, bottom: pt.bottom }}
                      animate={{ y: [0, -8, 0], opacity: [0.35, 1, 0.35], scale: [0.9, 1.25, 0.9] }}
                      transition={{ duration: pt.dur, delay: pt.delay, repeat: Infinity, ease: 'easeInOut' }}
                      className="pointer-events-none absolute text-[#B58A3C] text-xs"
                    >
                      ✦
                    </motion.span>
                  ))}

                  {/* Floating Official Logo Centerpiece */}
                  <motion.div
                    style={{ transform: 'translateZ(42px)' }}
                    animate={{ y: [0, -9, 0] }}
                    transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                    whileHover={{ scale: 1.07 }}
                    className="relative z-10 flex items-center justify-center my-4"
                  >
                    <motion.div
                      aria-hidden="true"
                      animate={{ scale: [1, 1.14, 1], opacity: [0.22, 0.42, 0.22] }}
                      transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute w-44 h-44 rounded-full bg-[#B58A3C] blur-3xl"
                    />
                    <img
                      src={importImage('003.Logo_DA_Putih.png')}
                      alt="Logo Resmi Drama Arena 5102"
                      className="relative h-44 sm:h-52 w-auto object-contain drop-shadow-[0_18px_36px_rgba(2,24,46,0.75)]"
                    />
                  </motion.div>

                  <motion.div
                    style={{ transform: 'translateZ(26px)' }}
                    className="relative z-10 text-center mt-2"
                  >
                    <div className="font-cormorant-sc text-[11px] tracking-[0.3em] uppercase text-[#B58A3C] font-bold">
                      DRAMA ARENA · 5102
                    </div>
                    <div className="font-mileast italic text-lg text-[#EDE8E2]/90 mt-0.5">
                      {ARCHIVE_META.motto}
                    </div>
                  </motion.div>

                  {/* Bottom Subtle Postmark & Seal */}
                  <div className="relative z-10 w-full mt-5 pt-4 border-t border-[#EDE8E2]/15 flex items-center justify-between gap-2">
                    <span className="font-cormorant-sc text-[10px] tracking-[0.22em] uppercase text-[#EDE8E2]/65 font-bold">
                      Interaktif · Gerakkan Kursor / Klik
                    </span>
                    <WaxSeal variant="gold" size="sm" />
                  </div>
                </div>
              </StampFrame>
            </motion.div>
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
