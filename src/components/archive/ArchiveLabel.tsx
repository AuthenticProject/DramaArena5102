import React from 'react';

interface ArchiveLabelProps {
  folio?: string;
  text: string;
  tone?: 'bone' | 'navy' | 'teal' | 'gold';
  className?: string;
}

export const ArchiveLabel: React.FC<ArchiveLabelProps> = ({
  folio,
  text,
  tone = 'bone',
  className = '',
}) => {
  const styles = {
    bone: 'bg-[#FAF8F5] text-[#053765] border-[#B58A3C]/50',
    navy: 'bg-[#053765] text-[#EDE8E2] border-[#B58A3C]/60',
    teal: 'bg-[#026f7a] text-[#EDE8E2] border-[#B58A3C]/60',
    gold: 'bg-[#B58A3C] text-[#053765] border-[#053765]/30',
  }[tone];

  return (
    <div
      className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 border ${styles} shadow-sm ${className}`}
      style={{ clipPath: 'polygon(8px 0, 100% 0, 100% 100%, 8px 100%, 0 50%)' }}
    >
      <span className="w-2 h-2 rounded-full border border-current opacity-65 ml-1 flex-shrink-0" />
      {folio && (
        <span className="font-cormorant-sc text-[10px] tracking-[0.22em] font-bold text-[#B58A3C] uppercase">
          {folio}
        </span>
      )}
      {folio && <span className="opacity-35 text-xs">·</span>}
      <span className="font-cormorant-sc text-[11px] tracking-[0.24em] uppercase font-bold">
        {text}
      </span>
    </div>
  );
};
export default ArchiveLabel;
