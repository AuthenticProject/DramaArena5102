import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeIn } from './FadeIn';
import { COMMITTEE_DATA, BUDGET_ITEMS, ARCHIVE_META } from '../data/archiveData';
import type { CommitteeGroup } from '../types';
import { ArchiveLabel, ArchivalCard, HeritageDivider } from './archive';
import { Search, Users, X, ShieldCheck } from 'lucide-react';

interface CommitteeSectionProps {
  onNavigate?: (id: string) => void;
}

export const CommitteeSection: React.FC<CommitteeSectionProps> = () => {
  const [activeTab, setActiveTab] = useState<'panitia' | 'anggaran'>('panitia');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState<string>('Semua');
  const [detailGroup, setDetailGroup] = useState<CommitteeGroup | null>(null);

  const departments = useMemo(
    () => ['Semua', ...COMMITTEE_DATA.map((g) => g.role)],
    []
  );

  const filteredCommittee = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COMMITTEE_DATA.filter((group) => {
      const matchesDept = selectedDept === 'Semua' || group.role === selectedDept;
      const matchesQuery =
        !q ||
        group.role.toLowerCase().includes(q) ||
        group.names.some((name) => name.toLowerCase().includes(q));
      return matchesDept && matchesQuery;
    });
  }, [searchQuery, selectedDept]);

  const totalMembers = useMemo(
    () => COMMITTEE_DATA.reduce((sum, g) => sum + g.names.length, 0),
    []
  );

  return (
    <section
      id="people"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-[#FAF8F5] text-[#053765] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <FadeIn className="text-center max-w-3xl mx-auto mb-12">
          <ArchiveLabel folio="BAGIAN 05" text="THE PEOPLE BEHIND THE STAGE" tone="teal" />
          <h2 className="font-mileast text-4xl sm:text-6xl font-bold text-[#053765] mt-4 leading-tight">
            Direktori <span className="italic text-[#026f7a]">Kepanitiaan</span>
          </h2>
          <HeritageDivider />
          <p className="font-alverata text-sm sm:text-base text-[#053765]/80 leading-relaxed">
            {COMMITTEE_DATA.length} bagian kepanitiaan dan {totalMembers} nama amanah siswa Kelas 5 KMI yang tercatat dalam struktur resmi Drama Arena 5102.
          </p>
        </FadeIn>

        {/* Mode Switcher: Panitia vs RAB (with sliding layoutId indicator) */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <button
            type="button"
            onClick={() => setActiveTab('panitia')}
            className={`relative inline-flex items-center gap-2 px-6 py-2.5 rounded-lg font-cormorant-sc text-xs tracking-[0.2em] uppercase font-bold border transition-colors cursor-pointer overflow-hidden ${
              activeTab === 'panitia'
                ? 'bg-[#053765] text-[#EDE8E2] border-[#B58A3C]'
                : 'bg-[#EDE8E2] text-[#053765] border-[#053765]/25 hover:border-[#B58A3C]'
            }`}
          >
            {activeTab === 'panitia' && (
              <motion.span
                layoutId="committee-tab-pill"
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                className="absolute inset-0 bg-[#053765]"
              />
            )}
            <Users className="relative z-10 w-4 h-4 text-[#B58A3C]" />
            <span className="relative z-10">Direktori Panitia</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('anggaran')}
            className={`relative inline-flex items-center gap-2 px-6 py-2.5 rounded-lg font-cormorant-sc text-xs tracking-[0.2em] uppercase font-bold border transition-colors cursor-pointer overflow-hidden ${
              activeTab === 'anggaran'
                ? 'bg-[#053765] text-[#EDE8E2] border-[#B58A3C]'
                : 'bg-[#EDE8E2] text-[#053765] border-[#053765]/25 hover:border-[#B58A3C]'
            }`}
          >
            {activeTab === 'anggaran' && (
              <motion.span
                layoutId="committee-tab-pill"
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                className="absolute inset-0 bg-[#053765]"
              />
            )}
            <ShieldCheck className="relative z-10 w-4 h-4 text-[#B58A3C]" />
            <span className="relative z-10">Rencana Anggaran Biaya</span>
          </button>
        </div>

        <AnimatePresence mode="wait">
        {activeTab === 'panitia' ? (
          <motion.div
            key="tab-panitia"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28 }}
          >
            {/* Search & Department Filter */}
            <div className="max-w-4xl mx-auto mb-10 space-y-4">
              <div className="relative max-w-md mx-auto">
                <Search className="w-4 h-4 text-[#026f7a] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari nama anggota atau departemen..."
                  aria-label="Cari anggota panitia atau departemen"
                  className="w-full pl-11 pr-4 py-3 rounded-lg bg-[#EDE8E2] border border-[#053765]/25 focus:border-[#B58A3C] focus:outline-none font-alverata text-sm text-[#053765] placeholder-[#053765]/50"
                />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {departments.map((dept) => {
                  const active = selectedDept === dept;
                  return (
                    <button
                      key={dept}
                      type="button"
                      onClick={() => setSelectedDept(dept)}
                      className={`px-3 py-1 rounded text-[11px] font-cormorant-sc tracking-[0.14em] uppercase font-bold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#026f7a] text-[#EDE8E2] border-[#026f7a]'
                          : 'bg-[#EDE8E2]/60 text-[#053765]/80 border-[#053765]/15 hover:border-[#B58A3C]'
                      }`}
                    >
                      {dept}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Department Cards Grid */}
            {filteredCommittee.length === 0 ? (
              <div className="text-center py-12 px-4 rounded-xl border border-dashed border-[#053765]/25 bg-[#EDE8E2]/50 max-w-xl mx-auto">
                <p className="font-mileast text-xl text-[#053765]">Tidak ditemukan hasil yang cocok</p>
                <p className="font-alverata text-sm text-[#053765]/70 mt-1">
                  Coba ubah kata kunci pencarian atau pilih departemen “Semua”.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredCommittee.map((group, idx) => (
                  <FadeIn key={group.role} delay={(idx % 6) * 0.04}>
                    <ArchivalCard
                      onClick={() => setDetailGroup(group)}
                      folioNumber={String(idx + 1).padStart(2, '0')}
                      className="h-full flex flex-col justify-between p-6"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#053765]/15">
                          <h3 className="font-mileast text-xl font-bold text-[#053765]">
                            {group.role}
                          </h3>
                          <span className="px-2.5 py-0.5 rounded bg-[#026f7a]/10 text-[#026f7a] font-cormorant-sc text-[10px] tracking-[0.18em] uppercase font-bold">
                            {group.names.length} Anggota
                          </span>
                        </div>

                        <ul className="space-y-1.5">
                          {group.names.slice(0, 6).map((name) => (
                            <li
                              key={name}
                              className="font-alverata text-xs sm:text-sm text-[#053765]/85 flex items-start gap-2"
                            >
                              <span className="text-[#B58A3C] font-bold">·</span>
                              <span>{name}</span>
                            </li>
                          ))}
                          {group.names.length > 6 && (
                            <li className="font-cormorant-sc text-xs tracking-wider uppercase text-[#026f7a] font-bold pt-1">
                              + {group.names.length - 6} anggota lainnya...
                            </li>
                          )}
                        </ul>
                      </div>

                      <div className="mt-5 pt-3 border-t border-dashed border-[#053765]/20 flex items-center justify-between text-[10px] font-cormorant-sc tracking-[0.2em] uppercase text-[#8C6828] font-bold">
                        <span>BAGIAN KEPANITIAAN</span>
                        <span>Buka Dossier →</span>
                      </div>
                    </ArchivalCard>
                  </FadeIn>
                ))}
              </div>
            )}
          </motion.div>
        ) : (
          /* Budget Table (RAB) */
          <motion.div
            key="tab-anggaran"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28 }}
          >
            <div className="max-w-3xl mx-auto bg-[#EDE8E2] border border-[#B58A3C]/50 rounded-xl p-6 sm:p-8 shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#053765]/15">
                <div>
                  <span className="font-cormorant-sc text-[11px] tracking-[0.22em] uppercase text-[#026f7a] font-bold">
                    AKUNTABILITAS ANGGARAN 5102
                  </span>
                  <h3 className="font-mileast text-2xl font-bold text-[#053765]">
                    Rencana Anggaran Biaya Per Bagian
                  </h3>
                </div>
                <ShieldCheck className="w-6 h-6 text-[#B58A3C]" />
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b-2 border-[#053765]/20 font-cormorant-sc text-xs tracking-[0.18em] uppercase text-[#026f7a]">
                      <th className="py-3 pr-4">No</th>
                      <th className="py-3 pr-4">Bagian / Departemen</th>
                      <th className="py-3 text-right">Estimasi Anggaran</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#053765]/10 font-alverata text-sm">
                    {BUDGET_ITEMS.map((item) => (
                      <tr key={item.no} className="hover:bg-[#FAF8F5]/70 transition-colors">
                        <td className="py-3 pr-4 font-cormorant-sc font-bold text-[#B58A3C]">
                          {String(item.no).padStart(2, '0')}
                        </td>
                        <td className="py-3 pr-4 font-semibold text-[#053765]">{item.section}</td>
                        <td className="py-3 text-right font-semibold text-[#053765] tabular-nums">
                          {item.amount}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-[#B58A3C]/70 bg-[#FAF8F5]/80 font-cormorant-sc">
                      <td className="py-3.5 pr-4 font-bold text-[#026f7a]" colSpan={2}>
                        Total Anggaran (Draf Proposal 5102)
                      </td>
                      <td className="py-3.5 text-right font-mileast text-lg font-bold text-[#053765] tabular-nums">
                        {ARCHIVE_META.budgetTotal}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
              <p className="font-alverata text-xs text-[#053765]/65 mt-4">
                Catatan: {ARCHIVE_META.proposalNote}
              </p>
            </div>
          </motion.div>
        )}
        </AnimatePresence>
      </div>

      {/* Department / Member Dossier Modal */}
      <AnimatePresence>
      {detailGroup && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#02182E]/80 backdrop-blur-sm"
          onClick={() => setDetailGroup(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Detail Bagian ${detailGroup.role}`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto bg-[#FAF8F5] text-[#053765] border-2 border-[#B58A3C] rounded-xl p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setDetailGroup(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-[#EDE8E2] text-[#053765] hover:bg-[#053765] hover:text-[#EDE8E2] transition-colors cursor-pointer"
              aria-label="Tutup dossier"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="font-cormorant-sc text-xs tracking-[0.22em] uppercase text-[#026f7a] font-bold">
              DOSSIER KEPANITIAAN DA 5102
            </span>
            <h3 className="font-mileast text-3xl font-bold text-[#053765] mt-1">
              Bagian {detailGroup.role}
            </h3>
            <p className="font-alverata text-xs text-[#053765]/70 mt-1 mb-5">
              Daftar lengkap anggota tercatat ({detailGroup.names.length} santri kelas 5 KMI). Foto profil individu belum tersedia dalam arsip digital saat ini.
            </p>

            <div className="border-t border-[#053765]/15 pt-4 space-y-2">
              {detailGroup.names.map((name, i) => (
                <div
                  key={name}
                  className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-[#EDE8E2]/70 border border-[#053765]/10"
                >
                  <span className="font-alverata text-sm font-medium text-[#053765]">
                    {name}
                  </span>
                  <span className="font-cormorant-sc text-[10px] tracking-[0.2em] uppercase text-[#B58A3C] font-bold">
                    #{String(i + 1).padStart(2, '0')}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
    </section>
  );
};
export default CommitteeSection;
