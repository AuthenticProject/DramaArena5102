import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Copy, CheckCheck, MessageCircle } from 'lucide-react';
import { ARCHIVE_META, SPONSOR_TIERS } from '../data/archiveData';
import { HeritageDivider } from './archive';

interface TicketModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TicketModal: React.FC<TicketModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(ARCHIVE_META.secretariat.bankAccount.replace(/-/g, ''));
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleWhatsApp = (tierName = 'Sponsorship') => {
    const text = encodeURIComponent(
      `Assalamu'alaikum Panitia Drama Arena 5102, saya berminat menjalin kemitraan paket ${tierName}. Mohon informasi tindak lanjut kerja sama.`
    );
    window.open(`https://wa.me/${ARCHIVE_META.secretariat.whatsapp}?text=${text}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Proposal Kemitraan Drama Arena 5102"
        >
          <div
            className="fixed inset-0 bg-[#02182E]/85 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className="relative w-full max-w-4xl my-auto rounded-xl overflow-hidden z-10 bg-[#FAF8F5] text-[#053765] border-2 border-[#B58A3C] shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
          >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-[#EDE8E2] text-[#053765] hover:bg-[#053765] hover:text-[#EDE8E2] transition-colors cursor-pointer"
          aria-label="Tutup modal kemitraan"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center mb-6">
          <span className="font-cormorant-sc text-xs tracking-[0.24em] uppercase text-[#026f7a] font-bold">
            KEMITRAAN &amp; SPONSORSHIP RESMI
          </span>
          <h2 className="font-mileast text-3xl sm:text-4xl font-bold text-[#053765] mt-1">
            Paket Kontribusi Drama Arena 5102
          </h2>
          <HeritageDivider />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {SPONSOR_TIERS.map((tier) => (
            <div
              key={tier.tier}
              className={`rounded-xl p-5 border flex flex-col justify-between ${
                tier.popular
                  ? 'bg-[#053765] text-[#EDE8E2] border-[#B58A3C]'
                  : 'bg-[#EDE8E2]/65 text-[#053765] border-[#053765]/20'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className={`font-cormorant-sc text-xs tracking-[0.2em] uppercase font-bold ${tier.popular ? 'text-[#F3E3C2]' : 'text-[#8C6828]'}`}>
                    {tier.tier}
                  </span>
                  <span className="font-cormorant-sc text-xs font-bold">{tier.pct}</span>
                </div>
                <div className="font-mileast text-xl font-bold mb-3">{tier.amount}</div>
                <ul className="space-y-1.5 mb-4">
                  {(tier.perks ?? []).map((p) => (
                    <li key={p} className="flex items-start gap-2 font-alverata text-xs opacity-90">
                      <Check className={`w-3.5 h-3.5 flex-shrink-0 mt-0.5 ${tier.popular ? 'text-[#F3E3C2]' : 'text-[#8C6828]'}`} />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => handleWhatsApp(tier.tier)}
                className="w-full py-2 rounded-lg bg-[#B58A3C] text-[#053765] font-cormorant-sc text-xs tracking-[0.18em] uppercase font-bold hover:bg-[#D4AC5E] transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Hubungi via WhatsApp</span>
              </button>
            </div>
          ))}
        </div>

        <div className="p-4 rounded-xl bg-[#EDE8E2] border border-[#B58A3C]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="font-cormorant-sc text-xs tracking-wider uppercase font-bold text-[#053765]">
              {ARCHIVE_META.secretariat.bankName}: {ARCHIVE_META.secretariat.bankAccount}
            </div>
            <div className="font-alverata text-xs text-[#053765]/75">
              a.n. {ARCHIVE_META.secretariat.bankHolder} · {ARCHIVE_META.secretariat.contactPerson}
            </div>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#053765] text-[#EDE8E2] font-cormorant-sc text-xs tracking-wider uppercase font-bold cursor-pointer self-start sm:self-center"
          >
            {copied ? <CheckCheck className="w-4 h-4 text-[#B58A3C]" /> : <Copy className="w-4 h-4 text-[#B58A3C]" />}
            <span>{copied ? 'Nomor Tersalin' : 'Salin Rekening'}</span>
          </button>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
export default TicketModal;
