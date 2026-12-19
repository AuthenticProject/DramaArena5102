import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { importImage } from '../utils/assetHelpers';
import { WaxSeal, HeritageDivider } from './archive';
import { ArrowRight } from 'lucide-react';

interface OpeningArchiveProps {
  onEnter: () => void;
}

export const OpeningArchive: React.FC<OpeningArchiveProps> = ({ onEnter }) => {
  const [isOpening, setIsOpening] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        handleOpenArchive();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleOpenArchive = () => {
    if (isOpening) return;
    setIsOpening(true);
    setTimeout(() => {
      document.body.style.overflow = '';
      onEnter();
    }, 650);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: isOpening ? 0 : 1, scale: isOpening ? 1.03 : 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-[#053765] text-[#EDE8E2] px-4 py-8 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-label="Pembuka Arsip Resmi Drama Arena 5102"
      >
        {/* Subtle Paper Grain & Radial Vignette */}
        <div className="absolute inset-0 archive-paper-grain pointer-events-none opacity-60" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 50% 42%, rgba(2, 111, 122, 0.32) 0%, rgba(5, 55, 101, 0.92) 68%, #02182E 100%)',
          }}
        />

        {/* Top & Bottom Subtle Arabesque Strip */}
        <div
          className="absolute top-0 left-0 right-0 h-2 opacity-65 pointer-events-none"
          style={{ background: 'repeating-linear-gradient(90deg, #B58A3C 0 18px, transparent 18px 26px, #026f7a 26px 38px, transparent 38px 46px)' }}
        />

        {/* Archival Envelope Presentation */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-xl"
        >
          <div className="relative bg-[#EDE8E2] text-[#053765] rounded-xl border-2 border-[#B58A3C]/70 p-7 sm:p-11 shadow-[0_32px_70px_-15px_rgba(2,24,46,0.75)] text-center archive-paper-grain">
            <span className="reg-mark reg-tl" />
            <span className="reg-mark reg-tr" />
            <span className="reg-mark reg-bl" />
            <span className="reg-mark reg-br" />

            {/* Postmark Header */}
            <div className="flex items-center justify-between text-[10px] font-cormorant-sc tracking-[0.25em] uppercase text-[#026f7a] font-bold pb-4 border-b border-[#053765]/15 mb-6">
              <span>ARSIP RESMI · NO. 5102</span>
              <span>KMI PMDG · 1448–1449 H</span>
            </div>

            {/* Official Logo & Wax Seal Focal Point */}
            <div className="relative flex items-center justify-center gap-4 mb-6">
              <img
                src={importImage('002.Logo_Biru.png')}
                alt="Logo Resmi Drama Arena 5102"
                className="h-20 sm:h-24 w-auto object-contain"
              />
              <motion.button
                type="button"
                onClick={handleOpenArchive}
                whileHover={{ scale: 1.06, rotate: -3 }}
                whileTap={{ scale: 0.96 }}
                className="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B58A3C] rounded-full"
                aria-label="Buka segel lilin untuk masuk ke arsip"
              >
                <WaxSeal variant="gold" size="lg" />
              </motion.button>
            </div>

            {/* Title */}
            <p className="font-cormorant-sc text-xs tracking-[0.3em] uppercase text-[#B58A3C] font-bold mb-2">
              THE ARCHIVE OF STRUGGLE
            </p>
            <h1 className="font-mileast text-4xl sm:text-5xl font-bold text-[#053765] leading-tight">
              Drama Arena 5102
            </h1>

            <HeritageDivider label="TEMA SADAR" />

            <p className="font-alverata text-sm sm:text-base text-[#053765]/80 max-w-md mx-auto leading-relaxed mb-7">
              Pagelaran Seni Akbar Siswa Kelas 5 Kulliyatu-l-Mu'allimin Al-Islamiyah (KMI) Pondok Modern Darussalam Gontor.
            </p>

            {/* Enter CTA */}
            <div className="flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={handleOpenArchive}
                className="group inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-lg bg-[#053765] text-[#EDE8E2] border border-[#B58A3C] font-cormorant-sc text-xs sm:text-sm tracking-[0.22em] uppercase font-bold shadow-lg hover:bg-[#026f7a] transition-colors duration-300 cursor-pointer"
              >
                <span>ENTER THE ARCHIVE</span>
                <ArrowRight className="w-4 h-4 text-[#B58A3C] transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={handleOpenArchive}
                className="font-cormorant-sc text-[11px] tracking-[0.2em] uppercase text-[#053765]/55 hover:text-[#053765] transition-colors cursor-pointer py-1"
              >
                Lewati Pembuka →
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
export default OpeningArchive;
