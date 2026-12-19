import React, { useState, useMemo } from 'react';
import { FadeIn } from './FadeIn';
import { DOCUMENTARY_PHOTOS, type DocumentaryPhoto } from '../data/archiveData';
import { ArchiveLabel, EditorialImageFrame, HeritageDivider } from './archive';

const CATEGORIES: Array<'All' | DocumentaryPhoto['category']> = [
  'All',
  'Preparation',
  'Rehearsal',
  'Stage and Set',
  'Costume and Makeup',
  'Decoration',
  'Technical Production',
  'Team Moments',
];

export const BehindCurtainSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | DocumentaryPhoto['category']>('All');
  const [activePhoto, setActivePhoto] = useState<DocumentaryPhoto | null>(null);

  const filteredPhotos = useMemo(() => {
    if (selectedCategory === 'All') return DOCUMENTARY_PHOTOS;
    return DOCUMENTARY_PHOTOS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="curtain"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#026f7a] text-[#EDE8E2] overflow-hidden"
    >
      <div className="absolute inset-0 archive-paper-grain opacity-45 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <FadeIn className="text-center max-w-3xl mx-auto mb-12">
          <ArchiveLabel folio="BAGIAN 06" text="BEHIND THE CURTAIN" tone="bone" />
          <h2 className="font-mileast text-4xl sm:text-6xl font-bold text-[#EDE8E2] mt-4 leading-tight">
            Di Balik Layar <span className="italic text-[#F3E3C2]">Perjuangan</span>
          </h2>
          <HeritageDivider tone="dark" />
          <p className="font-alverata text-sm sm:text-base text-[#EDE8E2]/85 leading-relaxed">
            Arsip dokumenter proses produksi — dari penyusunan konsep, latihan, pengerjaan properti &amp; dekorasi, hingga kesiapan teknis panggung.
          </p>
        </FadeIn>

        {/* Documentary Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg font-cormorant-sc text-xs tracking-[0.16em] uppercase font-bold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#EDE8E2] text-[#053765] border-[#B58A3C]'
                    : 'bg-[#014F57]/70 text-[#EDE8E2]/85 border-[#EDE8E2]/20 hover:border-[#B58A3C]'
                }`}
              >
                {cat === 'All' ? 'Semua Dokumentasi' : cat}
              </button>
            );
          })}
        </div>

        {/* Documentary Archive Grid */}
        {filteredPhotos.length === 0 ? (
          <div className="max-w-xl mx-auto rounded-xl bg-[#014F57]/80 border border-[#B58A3C]/40 p-8 text-center">
            <h3 className="font-mileast text-2xl font-bold text-[#EDE8E2]">
              Arsip Kategori “{selectedCategory}” Sedang Dihimpun
            </h3>
            <p className="font-alverata text-sm text-[#EDE8E2]/80 mt-2">
              Belum ada foto terverifikasi untuk kategori ini. Tambahkan entri baru pada <code className="text-[#F3E3C2]">DOCUMENTARY_PHOTOS</code> di <code className="text-[#F3E3C2]">src/data/archiveData.ts</code> setelah dokumentasi lapangan tersedia.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPhotos.map((doc, idx) => (
              <FadeIn key={doc.id} delay={(idx % 6) * 0.05}>
                <EditorialImageFrame
                  src={doc.src}
                  alt={doc.title}
                  caption={`${doc.title} — ${doc.sourceLabel}`}
                  archiveCode={doc.category}
                  onClick={() => setActivePhoto(doc)}
                />
              </FadeIn>
            ))}
          </div>
        )}
      </div>

      {/* Documentary Detail Lightbox */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#02182E]/88 backdrop-blur-sm"
          onClick={() => setActivePhoto(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
          <div
            className="max-w-3xl w-full bg-[#FAF8F5] text-[#053765] rounded-xl border-2 border-[#B58A3C] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/10] bg-[#053765]/10">
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="w-full h-full object-contain bg-[#053765]"
              />
            </div>
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="font-cormorant-sc text-xs tracking-[0.22em] uppercase text-[#026f7a] font-bold">
                  {activePhoto.category} · {activePhoto.sourceLabel}
                </span>
                <h3 className="font-mileast text-2xl font-bold text-[#053765] mt-1">
                  {activePhoto.title}
                </h3>
                <p className="font-alverata text-sm text-[#053765]/80 mt-1">
                  {activePhoto.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                className="px-5 py-2.5 rounded-lg bg-[#053765] text-[#EDE8E2] font-cormorant-sc text-xs tracking-[0.2em] uppercase font-bold self-start sm:self-center cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
export default BehindCurtainSection;
