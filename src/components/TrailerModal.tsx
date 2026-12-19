import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { ShowCategoryData } from '../types';

interface TrailerModalProps {
  show: ShowCategoryData | null;
  onClose: () => void;
}

export const TrailerModal: React.FC<TrailerModalProps> = ({ show, onClose }) => {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={show.title}
        >
          <div
            className="fixed inset-0 bg-[#02182E]/85 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className="relative w-full max-w-lg rounded-xl overflow-hidden z-10 bg-[#FAF8F5] border-2 border-[#B58A3C] shadow-2xl text-[#053765]"
          >
            <div className="relative h-56 bg-[#053765] overflow-hidden">
              <motion.img
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6 }}
                src={show.img}
                alt={show.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#053765] via-[#053765]/50 to-transparent" />
              <button
                type="button"
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-full cursor-pointer transition-colors bg-[#EDE8E2] text-[#053765] hover:bg-[#B58A3C] hover:text-[#EDE8E2] shadow"
                aria-label="Tutup rincian pertunjukan"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-5 right-5">
                <div className="font-cormorant-sc text-xs tracking-[0.22em] text-[#B58A3C] font-bold uppercase mb-1">
                  {show.category}
                </div>
                <h3 className="font-mileast font-bold text-2xl text-[#EDE8E2]">
                  {show.title}
                </h3>
              </div>
            </div>

            <div className="p-6 bg-[#FAF8F5]">
              <div className="font-cormorant-sc text-xs tracking-[0.22em] uppercase mb-3 text-[#026f7a] font-bold">
                ✦ Rangkaian Sajian Pentas
              </div>
              <div className="flex flex-wrap gap-2">
                {show.items.map((item, idx) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + idx * 0.04 }}
                    className="font-cormorant-sc text-xs px-3.5 py-1.5 rounded bg-[#EDE8E2] border border-[#B58A3C]/45 text-[#053765] font-bold uppercase tracking-wider"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
export default TrailerModal;
