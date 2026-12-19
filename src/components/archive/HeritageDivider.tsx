import React from 'react';

interface HeritageDividerProps {
  label?: string;
  tone?: 'light' | 'dark';
  className?: string;
}

export const HeritageDivider: React.FC<HeritageDividerProps> = ({
  label,
  tone = 'light',
  className = '',
}) => {
  const lineColor = tone === 'dark' ? 'from-transparent via-[#B58A3C]/50 to-transparent' : 'from-transparent via-[#B58A3C]/60 to-transparent';
  const textColor = tone === 'dark' ? 'text-[#EDE8E2]/70' : 'text-[#053765]/75';

  return (
    <div className={`flex items-center gap-4 my-4 w-full max-w-md mx-auto ${className}`}>
      <div className={`flex-1 h-px bg-gradient-to-r ${lineColor}`} />
      <div className="flex items-center gap-2 text-[#B58A3C]">
        <span className="text-[10px]">◆</span>
        {label ? (
          <span className={`font-cormorant-sc text-[10px] tracking-[0.28em] uppercase font-bold ${textColor}`}>
            {label}
          </span>
        ) : (
          <span className="text-xs font-mileast">✦</span>
        )}
        <span className="text-[10px]">◆</span>
      </div>
      <div className={`flex-1 h-px bg-gradient-to-l ${lineColor}`} />
    </div>
  );
};
export default HeritageDivider;
