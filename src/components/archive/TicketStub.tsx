import React from 'react';
import { motion } from 'framer-motion';

interface TicketStubProps {
  number: string;
  title: string;
  description: string;
  code: string;
  subtitle?: string;
  notchBg?: string;
  className?: string;
}

export const TicketStub: React.FC<TicketStubProps> = ({
  number,
  title,
  description,
  code,
  subtitle = 'Pagelaran Seni Akbar Kelas 5 KMI',
  notchBg = '#EDE8E2',
  className = '',
}) => {
  return (
    <motion.article
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 280, damping: 20 }}
      className={`ticket-stub-notches relative bg-[#FAF8F5] text-[#053765] border border-[#B58A3C]/50 rounded-lg p-6 sm:p-7 shadow-[0_10px_28px_-10px_rgba(5,55,101,0.18)] hover:shadow-[0_22px_42px_-12px_rgba(5,55,101,0.28)] flex flex-col justify-between transition-shadow duration-300 ${className}`}
      style={{ '--notch-bg': notchBg } as React.CSSProperties}
    >
      <div>
        {/* Ticket Header */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-dashed border-[#053765]/25">
          <span className="font-cormorant-sc text-[11px] tracking-[0.24em] font-bold text-[#026f7a] uppercase">
            MOTTO RESMI · {number}
          </span>
          <span className="font-cormorant-sc text-[10px] tracking-[0.2em] font-bold text-[#8C6828] uppercase">
            Est. 2027
          </span>
        </div>

        {/* Title */}
        <h3 className="font-mileast text-xl sm:text-2xl font-bold text-[#053765] leading-snug mb-3">
          “{title}”
        </h3>

        {/* Description */}
        <p className="font-alverata text-sm leading-relaxed text-[#053765]/80">
          {description}
        </p>
      </div>

      {/* Perforated Footer Stub & Barcode */}
      <div className="mt-6 pt-4 border-t border-dashed border-[#053765]/25 flex items-center justify-between gap-3">
        <div className="text-[10px] font-cormorant-sc tracking-[0.18em] text-[#053765]/65 uppercase font-semibold">
          {subtitle}
        </div>
        <div className="flex flex-col items-end">
          {/* Decorative CSS Barcode */}
          <div className="flex items-stretch gap-[2px] h-5" aria-hidden="true">
            {[2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1].map((w, idx) => (
              <span
                key={idx}
                className="bg-[#053765]/80 inline-block"
                style={{ width: `${w}px` }}
              />
            ))}
          </div>
          <span className="font-cormorant-sc text-[9px] tracking-[0.2em] text-[#8C6828] font-bold mt-1">
            {code}
          </span>
        </div>
      </div>
    </motion.article>
  );
};
export default TicketStub;
