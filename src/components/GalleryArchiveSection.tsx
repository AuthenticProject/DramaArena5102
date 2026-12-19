import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeIn } from './FadeIn';
import { ARCHIVE_GALLERY, type ArchiveGalleryItem } from '../data/archiveData';
import { ArchiveLabel, EditorialImageFrame, HeritageDivider } from './archive';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

const GALLERY_CATEGORIES: Array<'Semua' | ArchiveGalleryItem['category']> = [
  'Semua',
  'Dokumenter',
  'Identitas Visual',
  'Guideline',
  'Atribut',
];

export const GalleryArchiveSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | ArchiveGalleryItem['category']>('Semua');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'Semua') return ARCHIVE_GALLERY;
    return ARCHIVE_GALLERY.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, handlePrev, handleNext]);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#FAF8F5] text-[#053765] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <FadeIn className="text-center max-w-3xl mx-auto mb-12">
          <ArchiveLabel folio="BAGIAN 08" text="FRAGMENTS OF MEMORY" tone="navy" />
          <h2 className="font-mileast text-4xl sm:text-6xl font-bold text-[#053765] mt-4 leading-tight">
            Galeri <span className="italic text-[#026f7a]">Fragmen Kenangan</span>
          </h2>
          <HeritageDivider />
          <p className="font-alverata text-sm sm:text-base text-[#053765]/80 leading-relaxed">
            Kumpulan arsip visual resmi, dokumen panduan identitas, dan rekaman momen kebersamaan Drama Arena 5102.
          </p>
        </FadeIn>

        {/* Category Filter (with sliding layoutId highlight) */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {GALLERY_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`relative px-4 py-2 rounded-lg font-cormorant-sc text-xs tracking-[0.18em] uppercase font-bold border transition-colors cursor-pointer overflow-hidden ${
                  active
                    ? 'bg-[#053765] text-[#EDE8E2] border-[#B58A3C]'
                    : 'bg-[#EDE8E2] text-[#053765] border-[#053765]/20 hover:border-[#B58A3C]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="gallery-cat-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 bg-[#053765]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Editorial Grid with animated layout filtering */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ type: 'spring', stiffness: 260, damping: 24, delay: (idx % 6) * 0.03 }}
                whileHover={{ y: -6 }}
                className="card-sheen rounded-xl"
              >
                <EditorialImageFrame
                  src={item.src}
                  alt={item.title}
                  caption={item.title}
                  archiveCode={item.archiveCode}
                  onClick={() => setLightboxIndex(idx)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox with Previous / Next Navigation */}
      <AnimatePresence>
      {activeItem && lightboxIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#02182E]/90 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className="relative max-w-4xl w-full bg-[#FAF8F5] text-[#053765] rounded-xl border-2 border-[#B58A3C] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#053765] text-[#EDE8E2] border-b border-[#B58A3C]/40">
              <div className="font-cormorant-sc text-xs tracking-[0.22em] uppercase font-bold text-[#B58A3C]">
                {activeItem.archiveCode} · {activeItem.category} ({lightboxIndex + 1}/{filteredItems.length})
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="p-1.5 rounded-full hover:bg-[#EDE8E2]/15 text-[#EDE8E2] transition-colors cursor-pointer"
                aria-label="Tutup lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Image Display with smooth transition */}
            <div className="relative bg-[#032342] aspect-[16/10] flex items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeItem.id}
                  src={activeItem.src}
                  alt={activeItem.title}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.25 }}
                  className="max-h-full max-w-full object-contain"
                />
              </AnimatePresence>

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#053765]/85 text-[#EDE8E2] border border-[#B58A3C]/60 hover:bg-[#B58A3C] hover:text-[#053765] transition-colors cursor-pointer"
                    aria-label="Foto sebelumnya"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#053765]/85 text-[#EDE8E2] border border-[#B58A3C]/60 hover:bg-[#B58A3C] hover:text-[#053765] transition-colors cursor-pointer"
                    aria-label="Foto berikutnya"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption */}
            <div className="p-5 sm:p-6">
              <h3 className="font-mileast text-2xl font-bold text-[#053765]">
                {activeItem.title}
              </h3>
              <p className="font-cormorant-sc text-xs tracking-[0.18em] uppercase text-[#026f7a] font-bold mt-0.5">
                {activeItem.subtitle}
              </p>
              <p className="font-alverata text-sm text-[#053765]/80 mt-2">
                {activeItem.caption}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
    </section>
  );
};
export default GalleryArchiveSection;
