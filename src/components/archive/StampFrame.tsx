import React from 'react';

interface StampFrameProps {
  children: React.ReactNode;
  postmarkText?: string;
  stampBg?: string;
  className?: string;
}

export const StampFrame: React.FC<StampFrameProps> = ({
  children,
  postmarkText = 'DRAMA ARENA · 5102',
  stampBg = '#EDE8E2',
  className = '',
}) => {
  return (
    <div
      className={`stamp-frame-edge relative bg-[#FAF8F5] border-2 border-[#053765]/25 p-3 sm:p-4 ${className}`}
      style={{ '--stamp-bg': stampBg } as React.CSSProperties}
    >
      <div className="relative border border-[#B58A3C]/45 p-3 sm:p-4 bg-[#FAF8F5]">
        {children}

        {/* Optional cancellation postmark */}
        {postmarkText && (
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-2 -right-2 w-16 h-16 rounded-full border border-dashed border-[#053765]/35 flex items-center justify-center rotate-[-14deg] bg-[#EDE8E2]/80 backdrop-blur-[1px]"
          >
            <span className="font-cormorant-sc text-[7px] tracking-[0.18em] text-[#053765]/75 text-center leading-tight font-bold px-1 uppercase">
              {postmarkText}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
export default StampFrame;
