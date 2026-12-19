import React from 'react';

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
    <div
      onClick={onClick}
      className={`relative rounded-xl border p-6 sm:p-8 shadow-[0_12px_34px_-12px_rgba(5,55,101,0.14)] transition-all duration-300 ${toneClasses} ${
        onClick ? 'cursor-pointer hover:-translate-y-1 hover:shadow-[0_20px_42px_-12px_rgba(5,55,101,0.22)]' : ''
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
    </div>
  );
};
export default ArchivalCard;
