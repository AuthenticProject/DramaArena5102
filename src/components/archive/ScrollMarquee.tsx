import React from 'react';
import { ARCHIVE_META } from '../../data/archiveData';

const ITEMS = [
  'DRAMA ARENA 5102',
  ARCHIVE_META.motto.toUpperCase(),
  `TEMA: ${ARCHIVE_META.themeWord}`,
  `${ARCHIVE_META.participantsCount} SISWA KELAS 5 KMI`,
  `${ARCHIVE_META.audienceEstimate} PENONTON`,
  ARCHIVE_META.estLabel.toUpperCase(),
  'PONDOK MODERN DARUSSALAM GONTOR',
];

export const ScrollMarquee: React.FC = () => {
  const repeated = [...ITEMS, ...ITEMS];
  return (
    <div
      aria-label="Informasi ringkas Drama Arena 5102"
      className="da-marquee-wrap relative overflow-hidden bg-[#032342] text-[#F3E3C2] border-y border-[#B58A3C]/45 py-3.5 select-none"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#032342] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#032342] to-transparent z-10" />
      <div className="da-marquee-track items-center gap-8">
        {repeated.map((text, idx) => (
          <span
            key={`${text}-${idx}`}
            className="inline-flex items-center gap-8 font-cormorant-sc text-xs sm:text-sm tracking-[0.26em] font-bold whitespace-nowrap"
          >
            <span className="transition-colors hover:text-[#B58A3C]">{text}</span>
            <span className="text-[#B58A3C] text-[10px]">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};
export default ScrollMarquee;
