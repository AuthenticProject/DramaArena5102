import React from 'react';

interface ParchmentPanelProps {
  children: React.ReactNode;
  showBinderClip?: boolean;
  className?: string;
}

export const ParchmentPanel: React.FC<ParchmentPanelProps> = ({
  children,
  showBinderClip = false,
  className = '',
}) => {
  return (
    <div
      className={`relative bg-[#F6F3EE] text-[#053765] border border-[#B58A3C]/45 rounded-xl p-6 sm:p-10 shadow-[0_18px_45px_-14px_rgba(5,55,101,0.18)] archive-paper-grain ${className}`}
    >
      {showBinderClip && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
        >
          <div className="w-12 h-5 rounded-t-md bg-[#026f7a] border border-[#B58A3C] shadow-md flex items-center justify-center">
            <div className="w-7 h-1 rounded-full bg-[#EDE8E2]/65" />
          </div>
          <div className="w-16 h-2 bg-[#014F57] border-b border-[#B58A3C]/50 shadow" />
        </div>
      )}

      <span className="reg-mark reg-tl" />
      <span className="reg-mark reg-tr" />
      <span className="reg-mark reg-bl" />
      <span className="reg-mark reg-br" />

      {children}
    </div>
  );
};
export default ParchmentPanel;
