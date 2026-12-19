import React, { useState } from 'react';
import { FadeIn } from './FadeIn';
import { ARCHIVE_META, SPONSOR_TIERS } from '../data/archiveData';
import { ArchiveLabel, ArchivalCard, HeritageDivider } from './archive';
import { Check, Copy, CheckCheck, MessageCircle, Award } from 'lucide-react';

interface SponsorshipSectionProps {
  onOpenSponsorshipModal: () => void;
}

export const SponsorshipSection: React.FC<SponsorshipSectionProps> = ({
  onOpenSponsorshipModal,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(ARCHIVE_META.secretariat.bankAccount.replace(/-/g, ''));
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="sponsorship"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#EDE8E2] text-[#053765] editorial-grid-lines overflow-hidden"
    >
      <div className="absolute inset-0 archive-paper-grain pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <FadeIn className="text-center max-w-3xl mx-auto mb-14">
          <ArchiveLabel folio="BAGIAN 09" text="SPONSORSHIP & APPRECIATION" tone="teal" />
          <h2 className="font-mileast text-4xl sm:text-6xl font-bold text-[#053765] mt-4 leading-tight">
            Kemitraan &amp; <span className="italic text-[#026f7a]">Apresiasi</span>
          </h2>
          <HeritageDivider />
          <p className="font-alverata text-sm sm:text-base text-[#053765]/80 leading-relaxed">
            Peluang kerja sama dan kontribusi mulia dalam menyukseskan Pagelaran Seni Akbar Drama Arena 5102 Siswa Kelas 5 KMI Pondok Modern Darussalam Gontor.
          </p>
        </FadeIn>

        {/* Sponsorship Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {SPONSOR_TIERS.map((tier, idx) => (
            <FadeIn key={tier.tier} delay={idx * 0.06}>
              <ArchivalCard
                tone={tier.popular ? 'navy' : 'bone'}
                className="h-full flex flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-current/15">
                    <span className={`font-cormorant-sc text-xs tracking-[0.22em] uppercase font-bold ${tier.popular ? 'text-[#F3E3C2]' : 'text-[#8C6828]'}`}>
                      {tier.tier}
                    </span>
                    <span className={`font-cormorant-sc text-xs font-bold px-2 py-0.5 rounded ${tier.popular ? 'bg-[#B58A3C]/25 text-[#F3E3C2]' : 'bg-[#053765]/10 text-[#053765]'}`}>
                      {tier.pct}
                    </span>
                  </div>

                  <div
                    className={`font-mileast text-2xl font-bold mb-4 ${
                      tier.popular ? 'text-[#EDE8E2]' : 'text-[#053765]'
                    }`}
                  >
                    {tier.amount}
                  </div>

                  <ul className="space-y-2">
                    {(tier.perks ?? []).map((perk) => (
                      <li
                        key={perk}
                        className={`flex items-start gap-2 font-alverata text-xs leading-relaxed ${
                          tier.popular ? 'text-[#EDE8E2]/85' : 'text-[#053765]/80'
                        }`}
                      >
                        <Check className={`w-3.5 h-3.5 flex-shrink-0 mt-0.5 ${tier.popular ? 'text-[#F3E3C2]' : 'text-[#8C6828]'}`} />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={onOpenSponsorshipModal}
                  className={`mt-6 w-full py-2.5 rounded-lg font-cormorant-sc text-xs tracking-[0.18em] uppercase font-bold border transition-colors cursor-pointer ${
                    tier.popular
                      ? 'bg-[#B58A3C] text-[#053765] border-[#B58A3C] hover:bg-[#D4AC5E]'
                      : 'bg-[#053765] text-[#EDE8E2] border-[#B58A3C]/60 hover:bg-[#026f7a]'
                  }`}
                >
                  Ajukan Paket
                </button>
              </ArchivalCard>
            </FadeIn>
          ))}
        </div>

        {/* Secretariat & Official Partners Empty State */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Secretariat & Bank Transfer */}
          <FadeIn className="lg:col-span-7">
            <ArchivalCard className="h-full p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="font-cormorant-sc text-xs tracking-[0.22em] uppercase text-[#026f7a] font-bold">
                  SEKRETARIAT RESMI &amp; KONTRIBUSI
                </span>
                <h3 className="font-mileast text-2xl sm:text-3xl font-bold text-[#053765] mt-1 mb-4">
                  Narahubung &amp; Rekening Panitia
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-alverata text-sm text-[#053765]/85">
                  <div>
                    <div className="font-cormorant-sc text-[11px] tracking-wider uppercase text-[#8C6828] font-bold">
                      Narahubung Panitia
                    </div>
                    <div className="font-semibold mt-0.5">{ARCHIVE_META.secretariat.contactPerson}</div>
                    <div>{ARCHIVE_META.secretariat.phone}</div>
                    <div className="font-semibold mt-2">{ARCHIVE_META.secretariat.secondaryContactPerson}</div>
                    <div>{ARCHIVE_META.secretariat.secondaryPhone}</div>
                  </div>
                  <div>
                    <div className="font-cormorant-sc text-[11px] tracking-wider uppercase text-[#8C6828] font-bold">
                      Pos-el Resmi
                    </div>
                    <div className="mt-0.5 break-all">{ARCHIVE_META.secretariat.email}</div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-dashed border-[#053765]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="font-cormorant-sc text-xs tracking-wider uppercase text-[#026f7a] font-bold">
                    {ARCHIVE_META.secretariat.bankName}: {ARCHIVE_META.secretariat.bankAccount}
                  </div>
                  <div className="font-alverata text-xs text-[#053765]/70">
                    a.n. {ARCHIVE_META.secretariat.bankHolder}
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#EDE8E2] border border-[#053765]/25 text-[#053765] font-cormorant-sc text-xs tracking-wider uppercase font-bold hover:border-[#B58A3C] cursor-pointer"
                  >
                    {copied ? <CheckCheck className="w-4 h-4 text-[#026f7a]" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'Tersalin' : 'Salin Rekening'}</span>
                  </button>

                  <a
                    href={`https://wa.me/${ARCHIVE_META.secretariat.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#053765] text-[#EDE8E2] border border-[#B58A3C] font-cormorant-sc text-xs tracking-wider uppercase font-bold hover:bg-[#026f7a]"
                  >
                    <MessageCircle className="w-4 h-4 text-[#B58A3C]" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </ArchivalCard>
          </FadeIn>

          {/* Honest Empty State for Official Partner Logos */}
          <FadeIn delay={0.08} className="lg:col-span-5">
            <ArchivalCard tone="teal" className="h-full p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-cormorant-sc text-xs tracking-[0.22em] uppercase text-[#F3E3C2] font-bold">
                    MITRA &amp; SPONSOR RESMI
                  </span>
                  <Award className="w-5 h-5 text-[#F3E3C2]" />
                </div>
                <h3 className="font-mileast text-2xl font-bold text-[#EDE8E2] mb-2">
                  Ruang Apresiasi Mitra 5102
                </h3>
                <p className="font-alverata text-sm text-[#EDE8E2]/85 leading-relaxed">
                  Daftar logo sponsor dan mitra resmi akan ditampilkan pada bagian ini setelah nota kesepahaman dan konfirmasi kemitraan disahkan oleh panitia.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#EDE8E2]/20 font-cormorant-sc text-[11px] tracking-[0.18em] uppercase text-[#F3E3C2] font-bold">
                STATUS DATA: MENUNGGU KONFIRMASI MITRA RESMI
              </div>
            </ArchivalCard>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};
export default SponsorshipSection;
