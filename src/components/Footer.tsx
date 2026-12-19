import React from 'react';
import { ARCHIVE_META } from '../data/archiveData';
import { importImage } from '../utils/assetHelpers';
import { ArchiveLabel, HeritageDivider, ParchmentPanel, WaxSeal } from './archive';

interface FooterProps {
  onOpenSponsorshipModal: () => void;
  onNavigate: (sectionId: string) => void;
  onReplayOpening: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenSponsorshipModal,
  onNavigate,
  onReplayOpening,
}) => {
  return (
    <footer
      id="closing"
      className="relative bg-[#053765] text-[#EDE8E2] pt-20 pb-12 px-4 sm:px-6 lg:px-12 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-3 bg-repeat-x opacity-45 pointer-events-none"
        style={{ background: 'repeating-linear-gradient(90deg, #B58A3C 0 18px, transparent 18px 26px, #026f7a 26px 38px, transparent 38px 46px)' }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* SECTION 10 — CLOSING / THE STORY CONTINUES */}
        <div className="text-center mb-12">
          <ArchiveLabel folio="BAGIAN 10" text="THE STORY CONTINUES" tone="gold" />
        </div>

        <ParchmentPanel showBinderClip className="max-w-4xl mx-auto mb-16 text-center">
          <div className="flex justify-center mb-4">
            <WaxSeal variant="gold" size="md" />
          </div>

          <p
            dir="rtl"
            lang="ar"
            className="font-arabic text-2xl sm:text-4xl font-bold text-[#053765] mb-3 leading-relaxed"
          >
            {ARCHIVE_META.mahfudzotArabic}
          </p>

          <h2 className="font-mileast italic text-2xl sm:text-4xl font-bold text-[#026f7a] leading-snug mb-4">
            “Pagelaran ini adalah muara dari sebuah perjalanan, bukan sekadar satu malam pertunjukan.”
          </h2>

          <p className="font-alverata text-sm sm:text-base text-[#053765]/80 max-w-2xl mx-auto leading-relaxed mb-6">
            Setiap lembar naskah, latihan panjang, pengorbanan waktu, serta kebersamaan 5102 akan terus tinggal sebagai saksi perjuangan siswa Kelas 5 KMI Pondok Modern Darussalam Gontor.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onOpenSponsorshipModal}
              className="px-6 py-3 rounded-lg bg-[#053765] text-[#EDE8E2] border border-[#B58A3C] font-cormorant-sc text-xs tracking-[0.2em] uppercase font-bold hover:bg-[#026f7a] transition-colors cursor-pointer"
            >
              Ajukan Kemitraan
            </button>
            <button
              type="button"
              onClick={onReplayOpening}
              className="px-6 py-3 rounded-lg bg-[#EDE8E2] text-[#053765] border border-[#053765]/25 hover:border-[#B58A3C] font-cormorant-sc text-xs tracking-[0.2em] uppercase font-bold transition-colors cursor-pointer"
            >
              Buka Ulang Sampul Arsip
            </button>
          </div>
        </ParchmentPanel>

        <HeritageDivider tone="dark" />

        {/* Footer Credits & Quick Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8 text-sm">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <img
                src={importImage('003.Logo_DA_Putih.png')}
                alt="Logo Resmi Drama Arena 5102"
                className="h-10 w-auto object-contain"
              />
              <div>
                <div className="font-mileast text-xl font-bold text-[#EDE8E2]">Drama Arena 5102</div>
                <div className="font-cormorant-sc text-[10px] tracking-[0.22em] uppercase text-[#B58A3C] font-bold">
                  {ARCHIVE_META.academicYear}
                </div>
              </div>
            </div>
            <p className="font-alverata text-xs text-[#EDE8E2]/75 leading-relaxed">
              {ARCHIVE_META.institution}
            </p>
          </div>

          <div>
            <div className="font-cormorant-sc text-xs tracking-[0.22em] uppercase text-[#B58A3C] font-bold mb-3">
              Navigasi Arsip
            </div>
            <div className="grid grid-cols-2 gap-2 font-cormorant-sc text-xs tracking-wider uppercase">
              {[
                ['hero', '02. Identitas'],
                ['philosophy', '03. Falsafah'],
                ['journey', '04. Perjalanan'],
                ['people', '05. Panitia'],
                ['curtain', '06. Produksi'],
                ['performance', '07. Pagelaran'],
                ['gallery', '08. Galeri'],
                ['sponsorship', '09. Kemitraan'],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => onNavigate(id)}
                  className="text-left text-[#EDE8E2]/75 hover:text-[#B58A3C] transition-colors cursor-pointer"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="font-cormorant-sc text-xs tracking-[0.22em] uppercase text-[#B58A3C] font-bold mb-3">
              Sekretariat
            </div>
            <p className="font-alverata text-xs text-[#EDE8E2]/75 leading-relaxed">
              {ARCHIVE_META.secretariat.location}
            </p>
            <p className="font-alverata text-xs text-[#EDE8E2]/85 mt-2">
              {ARCHIVE_META.secretariat.contactPerson} · {ARCHIVE_META.secretariat.phone}
            </p>
            <p className="font-alverata text-xs text-[#EDE8E2]/85 mt-0.5">
              {ARCHIVE_META.secretariat.secondaryContactPerson} · {ARCHIVE_META.secretariat.secondaryPhone}
            </p>
            <p className="font-alverata text-xs text-[#B58A3C] mt-1">
              {ARCHIVE_META.secretariat.email}
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-[#EDE8E2]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-cormorant-sc tracking-[0.2em] uppercase text-[#EDE8E2]/55">
          <span>© Drama Arena 5102 · The Archive of Struggle</span>
          <span>KMI Pondok Modern Darussalam Gontor</span>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
