"use client";

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Fingerprint,
  Sparkles,
  Plus,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Code2,
  CircleDot,
  Search
} from 'lucide-react';

type VennOp = 'union' | 'intersection' | 'diffAB' | 'symDiff';

const INITIAL_DUPLICATE_LIST = ['Andi', 'Budi', 'Andi', 'Citra', 'Budi', 'Dina', 'Andi'];
const SET_A = ['Andi', 'Budi', 'Citra', 'Dina'];
const SET_B = ['Citra', 'Dina', 'Eka', 'Farah'];

export default function SetVennDeduplicatorLab() {
  const [activeTab, setActiveTab] = useState<'dedup' | 'venn'>('dedup');
  const [langTab, setLangTab] = useState<'python' | 'javascript'>('python');

  // Tab 1: Deduplicator & O(1) Membership
  const [rawList, setRawList] = useState<string[]>(INITIAL_DUPLICATE_LIST);
  const [newName, setNewName] = useState<string>('Budi');
  const [isDeduplicated, setIsDeduplicated] = useState<boolean>(false);
  const [checkQuery, setCheckQuery] = useState<string>('Citra');

  // Tab 2: Venn Diagram Operations
  const [vennOp, setVennOp] = useState<VennOp>('intersection');

  const uniqueList = useMemo(() => Array.from(new Set(rawList)), [rawList]);
  const isMember = uniqueList.some((item) => item.toLowerCase() === checkQuery.trim().toLowerCase());

  const handleAddItem = () => {
    const clean = newName.trim();
    if (!clean || rawList.length >= 10) return;
    setRawList((prev) => [...prev, clean]);
    setIsDeduplicated(false);
  };

  const handleResetDedup = () => {
    setRawList(INITIAL_DUPLICATE_LIST);
    setNewName('Budi');
    setIsDeduplicated(false);
    setCheckQuery('Citra');
  };

  const vennResult = useMemo(() => {
    const setB = new Set(SET_B);
    const setA = new Set(SET_A);
    if (vennOp === 'union') return Array.from(new Set([...SET_A, ...SET_B]));
    if (vennOp === 'intersection') return SET_A.filter((x) => setB.has(x));
    if (vennOp === 'diffAB') return SET_A.filter((x) => !setB.has(x));
    return [...SET_A.filter((x) => !setB.has(x)), ...SET_B.filter((x) => !setA.has(x))];
  }, [vennOp]);

  const vennMeta: Record<
    VennOp,
    { label: string; symbol: string; py: string; js: string; desc: string }
  > = {
    union: {
      label: 'Gabungan (Union)',
      symbol: 'A | B',
      py: `gabungan = kelas_a | kelas_b  # atau kelas_a.union(kelas_b)`,
      js: `const gabungan = new Set([...kelasA, ...kelasB]);`,
      desc: 'Seluruh anggota unik yang hadir di Kelas A, Kelas B, ataupun keduanya.',
    },
    intersection: {
      label: 'Irisan (Intersection)',
      symbol: 'A & B',
      py: `irisan = kelas_a & kelas_b    # atau kelas_a.intersection(kelas_b)`,
      js: `const irisan = new Set([...kelasA].filter(x => kelasB.has(x)));`,
      desc: 'Hanya anggota yang mengikuti KEDUA kelas sekaligus (di bagian tengah Venn).',
    },
    diffAB: {
      label: 'Selisih (A - B)',
      symbol: 'A - B',
      py: `hanya_a = kelas_a - kelas_b   # atau kelas_a.difference(kelas_b)`,
      js: `const hanyaA = new Set([...kelasA].filter(x => !kelasB.has(x)));`,
      desc: 'Anggota yang terdaftar di Kelas A saja dan TIDAK ada di Kelas B.',
    },
    symDiff: {
      label: 'Beda Simetris (A ^ B)',
      symbol: 'A ^ B',
      py: `eksklusif = kelas_a ^ kelas_b  # Anggota yang hanya ikut 1 kelas`,
      js: `const eksklusif = new Set([\n  ...[...kelasA].filter(x => !kelasB.has(x)),\n  ...[...kelasB].filter(x => !kelasA.has(x))\n]);`,
      desc: 'Anggota yang hanya berada di salah satu kelas (membuang bagian irisan tengah).',
    },
  };

  const activeVenn = vennMeta[vennOp];

  return (
    <div className="w-full rounded-3xl border-2 border-emerald-500/30 dark:border-emerald-500/20 bg-card dark:bg-slate-950 p-5 md:p-8 shadow-xl dark:shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-6">
      {/* Header Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-border/70">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-mono text-xs font-bold border border-emerald-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Laboratorium 1: Himpunan Unik Set (25% Materi)</span>
          </div>
          <h3 className="text-xl md:text-2xl font-black text-slate-900 dark:text-slate-100">
            Deduplikator Instan &amp; Diagram Venn Interaktif
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold">
            <button
              type="button"
              onClick={() => setActiveTab('dedup')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer transition-all ${
                activeTab === 'dedup' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <Fingerprint className="w-3.5 h-3.5" />
              <span>Deduplikasi Instan</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('venn')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer transition-all ${
                activeTab === 'venn' ? 'bg-teal-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <CircleDot className="w-3.5 h-3.5" />
              <span>Diagram Venn</span>
            </button>
          </div>

          <div className="flex p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold">
            <button
              type="button"
              onClick={() => setLangTab('python')}
              className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                langTab === 'python' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Python
            </button>
            <button
              type="button"
              onClick={() => setLangTab('javascript')}
              className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                langTab === 'javascript' ? 'bg-amber-600 text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              JavaScript
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'dedup' ? (
        <div className="space-y-5">
          {/* Input Tambah & Saring */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
            <div className="md:col-span-4 space-y-1">
              <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block">
                Tambah Data Nama ke List Mentah (Maks 10):
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  maxLength={12}
                  className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs font-mono font-bold text-slate-900 dark:text-slate-100"
                />
                <button
                  type="button"
                  onClick={handleAddItem}
                  className="px-3 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah</span>
                </button>
              </div>
            </div>

            <div className="md:col-span-4 space-y-1">
              <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block">
                Cek Keanggotaan Cepat O(1):
              </label>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={checkQuery}
                  onChange={(e) => setCheckQuery(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs font-mono font-bold text-slate-900 dark:text-slate-100"
                />
              </div>
            </div>

            <div className="md:col-span-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setIsDeduplicated(true)}
                className="flex-1 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
              >
                <Fingerprint className="w-3.5 h-3.5" />
                <span>{langTab === 'python' ? 'Konversi list(set(...))' : 'Konversi [...new Set()]'}</span>
              </button>
              <button
                type="button"
                onClick={handleResetDedup}
                className="p-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 cursor-pointer"
                title="Reset"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Perbandingan List Mentah vs Set Unik */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-sky-800 dark:text-sky-300">1. List Mentah (Ada Duplikat)</span>
                <span className="font-mono px-2 py-0.5 rounded bg-sky-500/15 text-sky-800 dark:text-sky-300">
                  {rawList.length} item
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {rawList.map((item, idx) => {
                  const firstIdx = rawList.findIndex((v) => v === item);
                  const isDup = idx !== firstIdx;
                  return (
                    <span
                      key={`${item}-${idx}`}
                      className={`px-2.5 py-1 rounded-lg border font-mono text-xs font-bold transition-all ${
                        isDeduplicated && isDup
                          ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/40 line-through opacity-60'
                          : 'bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border-border'
                      }`}
                    >
                      [{idx}] &quot;{item}&quot;
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/20 border-2 border-emerald-500/40 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-emerald-800 dark:text-emerald-300">2. Himpunan Set (100% Unik)</span>
                <span className="font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-800 dark:text-emerald-300">
                  {uniqueList.length} unik ({rawList.length - uniqueList.length} duplikat terbuang)
                </span>
              </div>
              <div className="flex flex-wrap gap-2 min-h-[42px] items-center">
                <AnimatePresence mode="popLayout">
                  {uniqueList.map((item) => (
                    <motion.span
                      key={item}
                      layout
                      initial={{ scale: 0.75, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="px-3 py-1 rounded-full bg-emerald-600 text-white font-mono text-xs font-black shadow-xs"
                    >
                      &quot;{item}&quot;
                    </motion.span>
                  ))}
                </AnimatePresence>
              </div>
              <div className="flex items-center gap-2 pt-1 text-xs font-mono font-bold">
                {isMember ? (
                  <span className="inline-flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300">
                    <CheckCircle2 className="w-4 h-4" />
                    {langTab === 'python'
                      ? `"${checkQuery.trim()}" in unik_set == True (Cek Hash O(1))`
                      : `unikSet.has("${checkQuery.trim()}") === true (Cek Hash O(1))`}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-rose-700 dark:text-rose-300">
                    <XCircle className="w-4 h-4" />
                    {langTab === 'python'
                      ? `"${checkQuery.trim()}" in unik_set == False`
                      : `unikSet.has("${checkQuery.trim()}") === false`}
                  </span>
                )}
              </div>
            </div>
          </div>

          <pre className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-border font-mono text-xs text-slate-900 dark:text-slate-100 overflow-x-auto flex items-center gap-2">
            <Code2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              {langTab === 'python'
                ? `data_unik = list(set(${JSON.stringify(rawList)}))  # -> ${JSON.stringify(uniqueList)}`
                : `const dataUnik = [...new Set(${JSON.stringify(rawList)})]; // -> ${JSON.stringify(uniqueList)}`}
            </span>
          </pre>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Pemilih Operasi Himpunan Venn */}
          <div className="flex flex-wrap gap-2">
            {(Object.keys(vennMeta) as VennOp[]).map((opKey) => {
              const op = vennMeta[opKey];
              const active = vennOp === opKey;
              return (
                <button
                  type="button"
                  key={opKey}
                  onClick={() => setVennOp(opKey)}
                  className={`px-3.5 py-2 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
                    active
                      ? 'bg-teal-600 text-white border-teal-500 shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-border hover:border-teal-500/50'
                  }`}
                >
                  {op.label} ({op.symbol})
                </button>
              );
            })}
          </div>

          {/* Diagram Venn Visual SVG + Output Himpunan */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-6 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-border flex flex-col items-center">
              <svg viewBox="0 0 420 220" className="w-full max-w-[400px] h-auto">
                {/* Lingkaran A (Hanya A) */}
                <circle
                  cx="155"
                  cy="110"
                  r="80"
                  fill={vennOp === 'union' || vennOp === 'diffAB' || vennOp === 'symDiff' ? '#0d9488' : '#64748b'}
                  fillOpacity={vennOp === 'union' || vennOp === 'diffAB' || vennOp === 'symDiff' ? 0.28 : 0.1}
                  stroke="#0284c7"
                  strokeWidth="2.5"
                />
                {/* Lingkaran B (Hanya B) */}
                <circle
                  cx="265"
                  cy="110"
                  r="80"
                  fill={vennOp === 'union' || vennOp === 'symDiff' ? '#0d9488' : '#64748b'}
                  fillOpacity={vennOp === 'union' || vennOp === 'symDiff' ? 0.28 : 0.1}
                  stroke="#7c3aed"
                  strokeWidth="2.5"
                />
                {/* Penekanan Area Irisan Tengah jika intersection */}
                {vennOp === 'intersection' && (
                  <ellipse cx="210" cy="110" rx="28" ry="56" fill="#059669" fillOpacity="0.45" stroke="#059669" strokeWidth="2" />
                )}

                <text x="105" y="25" className="fill-sky-700 dark:fill-sky-300 text-[12px] font-black" textAnchor="middle">
                  Kelas A
                </text>
                <text x="315" y="25" className="fill-purple-700 dark:fill-purple-300 text-[12px] font-black" textAnchor="middle">
                  Kelas B
                </text>

                {/* Hanya A: Andi, Budi */}
                <text x="115" y="102" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold font-mono" textAnchor="middle">
                  Andi
                </text>
                <text x="115" y="125" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold font-mono" textAnchor="middle">
                  Budi
                </text>

                {/* Irisan A & B: Citra, Dina */}
                <text x="210" y="102" className="fill-emerald-800 dark:fill-emerald-200 text-[12px] font-black font-mono" textAnchor="middle">
                  Citra
                </text>
                <text x="210" y="125" className="fill-emerald-800 dark:fill-emerald-200 text-[12px] font-black font-mono" textAnchor="middle">
                  Dina
                </text>

                {/* Hanya B: Eka, Farah */}
                <text x="305" y="102" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold font-mono" textAnchor="middle">
                  Eka
                </text>
                <text x="305" y="125" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold font-mono" textAnchor="middle">
                  Farah
                </text>
              </svg>
            </div>

            <div className="lg:col-span-6 space-y-3">
              <div className="p-4 rounded-2xl bg-teal-500/10 border border-teal-500/30 space-y-2">
                <div className="text-xs font-black text-teal-800 dark:text-teal-300 uppercase">
                  Hasil Operasi {activeVenn.label}:
                </div>
                <div className="flex flex-wrap gap-2">
                  {vennResult.map((name) => (
                    <span key={name} className="px-3 py-1 rounded-full bg-teal-600 text-white font-mono text-xs font-black">
                      &quot;{name}&quot;
                    </span>
                  ))}
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 font-medium pt-1">
                  {activeVenn.desc}
                </p>
              </div>

              <pre className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-border font-mono text-xs text-slate-900 dark:text-slate-100 overflow-x-auto">
                {langTab === 'python' ? activeVenn.py : activeVenn.js}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
