import React from 'react';
import { motion } from 'framer-motion';

interface ArchivalCardProps {
  children: React.ReactNode;
  folioNumber?: string;
  tone?: 'bone' | 'navy' | 'teal';
  className?: string;
  onClick?: () => void;
}

export const ArchivalCard: React.FC<ArchivalCardProps> = ({
  children,
  folioNumber,
  tone = 'bone',
  className = '',
  onClick,
}) => {
  const toneClasses = {
    bone: 'bg-[#FAF8F5] text-[#053765] border-[#053765]/15 hover:border-[#B58A3C]/70',
    navy: 'bg-[#053765] text-[#EDE8E2] border-[#B58A3C]/40 hover:border-[#B58A3C]',
    teal: 'bg-[#026f7a] text-[#EDE8E2] border-[#B58A3C]/40 hover:border-[#B58A3C]',
  }[tone];

  return (
    <motion.div
      onClick={onClick}
      whileHover={{ y: -5, transition: { type: 'spring', stiffness: 320, damping: 22 } }}
      whileTap={onClick ? { scale: 0.985 } : undefined}
      className={`card-sheen relative rounded-xl border p-6 sm:p-8 shadow-[0_12px_34px_-12px_rgba(5,55,101,0.14)] transition-[border-color,box-shadow] duration-300 hover:shadow-[0_22px_46px_-14px_rgba(5,55,101,0.24)] ${toneClasses} ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
    >
      <span className="reg-mark reg-tl" />
      <span className="reg-mark reg-tr" />
      <span className="reg-mark reg-bl" />
      <span className="reg-mark reg-br" />

      {folioNumber && (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-3 right-5 font-mileast italic text-4xl sm:text-5xl opacity-[0.07] font-bold"
        >
          {folioNumber}
        </div>
      )}

      {children}
    </motion.div>
  );
};
export default ArchivalCard;
