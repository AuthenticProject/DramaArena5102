import React from 'react';

interface EditorialImageFrameProps {
  src: string;
  alt: string;
  caption?: string;
  archiveCode?: string;
  aspectClass?: string;
  className?: string;
  onClick?: () => void;
}

export const EditorialImageFrame: React.FC<EditorialImageFrameProps> = ({
  src,
  alt,
  caption,
  archiveCode,
  aspectClass = 'aspect-[4/3]',
  className = '',
  onClick,
}) => {
  return (
    <figure
      onClick={onClick}
      className={`group bg-[#FAF8F5] border border-[#053765]/15 rounded-lg p-2.5 sm:p-3 shadow-[0_12px_30px_-10px_rgba(5,55,101,0.16)] transition-all duration-300 ${
        onClick ? 'cursor-pointer hover:-translate-y-1 hover:border-[#B58A3C]/70' : ''
      } ${className}`}
    >
      <div className={`relative w-full ${aspectClass} overflow-hidden rounded bg-[#053765]/5`}>
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        {archiveCode && (
          <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded bg-[#053765]/90 text-[#EDE8E2] border border-[#B58A3C]/50 font-cormorant-sc text-[10px] tracking-[0.2em] uppercase font-bold">
            {archiveCode}
          </span>
        )}
      </div>

      {caption && (
        <figcaption className="pt-2.5 pb-1 px-1 flex items-center justify-between gap-2 text-xs text-[#053765]/80 font-alverata">
          <span className="line-clamp-1">{caption}</span>
          <span className="text-[#B58A3C] text-[10px] font-cormorant-sc tracking-widest uppercase flex-shrink-0 font-bold">
            ARSIP
          </span>
        </figcaption>
      )}
    </figure>
  );
};
export default EditorialImageFrame;
