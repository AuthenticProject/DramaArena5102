import React, { useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { importImage } from '../utils/assetHelpers';

interface HeaderProps {
  onOpenSponsorshipModal: () => void;
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'hero', label: 'Identitas' },
  { id: 'philosophy', label: 'Falsafah' },
  { id: 'people', label: 'Panitia' },
  { id: 'performance', label: 'Pagelaran' },
  { id: 'gallery', label: 'Galeri' },
  { id: 'sponsorship', label: 'Kemitraan' },
];

export const Header: React.FC<HeaderProps> = ({
  onOpenSponsorshipModal,
  onNavigate,
  activeSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const handleNav = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#EDE8E2]/96 backdrop-blur-md border-b border-[#053765]/15 transition-colors shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        {/* Brand Identity (Unmodified Original Logo) */}
        <button
          type="button"
          onClick={() => handleNav('hero')}
          className="flex items-center gap-3 text-left group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B58A3C] rounded"
        >
          <img
            src={importImage('002.Logo_Biru.png')}
            alt="Logo Resmi Drama Arena 5102"
            className="h-9 sm:h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col">
            <span className="font-mileast text-lg sm:text-xl font-bold leading-none text-[#053765]">
              Drama Arena <span className="text-[#8C6828]">5102</span>
            </span>
            <span className="font-cormorant-sc text-[9px] sm:text-[10px] tracking-[0.22em] uppercase text-[#026f7a] font-bold mt-0.5">
              The Archive of Struggle
            </span>
          </div>
        </button>

        {/* Desktop Archive Navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Navigasi Arsip Utama">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative px-3 py-2 font-cormorant-sc text-xs tracking-[0.16em] uppercase font-bold transition-colors cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B58A3C] ${
                  isActive ? 'text-[#053765]' : 'text-[#053765]/80 hover:text-[#053765]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute left-3 right-3 bottom-0.5 h-[2px] bg-[#B58A3C]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Sponsorship CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenSponsorshipModal}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#053765] text-[#EDE8E2] border border-[#B58A3C]/70 hover:bg-[#026f7a] font-cormorant-sc text-[11px] tracking-[0.18em] uppercase font-bold transition-colors cursor-pointer shadow-sm"
          >
            <span>Proposal</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#B58A3C]" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-[#053765] hover:bg-[#053765]/10 transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Animated Scroll Reading Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
        className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#026f7a] via-[#B58A3C] to-[#053765]"
      />

      {/* Lightweight Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-[#EDE8E2] border-t border-[#053765]/15 px-5 py-4 shadow-xl"
          >
            <nav className="grid grid-cols-2 gap-2" aria-label="Navigasi Mobile">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`px-3 py-2.5 rounded-lg text-left font-cormorant-sc text-xs tracking-[0.16em] uppercase font-bold border transition-colors ${
                      isActive
                        ? 'bg-[#053765] text-[#EDE8E2] border-[#B58A3C]'
                        : 'bg-[#FAF8F5] text-[#053765] border-[#053765]/15'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSponsorshipModal();
              }}
              className="mt-3 w-full py-2.5 rounded-lg bg-[#053765] text-[#EDE8E2] border border-[#B58A3C] font-cormorant-sc text-xs tracking-[0.2em] uppercase font-bold"
            >
              Ajukan Proposal Kemitraan
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
export default Header;
