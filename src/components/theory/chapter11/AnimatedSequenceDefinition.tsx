"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Database,
  RotateCw,
  RotateCcw,
  Sparkles,
  Play,
  Pause,
  Code2,
  Lock,
  Unlock,
  Hash,
  Layers,
  ListOrdered,
  Copy,
  Check,
  ArrowRight,
  Cpu
} from 'lucide-react';

interface SequencePillar {
  id: number;
  number: string;
  name: string;
  subtitle: string;
  icon: React.ReactNode;
  borderColor: string;
  badgeColor: string;
  explanation: React.ReactNode;
  highlight: string;
}

const SEQUENCE_ELEMENTS = [
  { pos: 0, neg: -5, value: 78, label: 'Data ke-1' },
  { pos: 1, neg: -4, value: 85, label: 'Data ke-2' },
  { pos: 2, neg: -3, value: 92, label: 'Data ke-3' },
  { pos: 3, neg: -2, value: 64, label: 'Data ke-4' },
  { pos: 4, neg: -1, value: 88, label: 'Data ke-5' },
];

export default function AnimatedSequenceDefinition() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isRunning, setIsRunning] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [indexMode, setIndexMode] = useState<'positive' | 'negative'>('positive');
  const [flippedPillars, setFlippedPillars] = useState<Record<number, boolean>>({});
  const [copiedLang, setCopiedLang] = useState<'python' | 'javascript' | null>(null);

  useEffect(() => {
    if (!isRunning || isFlipped) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SEQUENCE_ELEMENTS.length);
    }, 1500);
    return () => clearInterval(timer);
  }, [isRunning, isFlipped]);

  const togglePillar = (id: number) => {
    setFlippedPillars((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const pythonRawCode = `# 1. LIST (75% Dominan): Dinamis & Bebas Diubah (Mutable)
daftar_nilai = [78, 85, 92, 64, 88]
daftar_nilai[1] = 90          # Update elemen indeks 1
daftar_nilai.append(95)       # Tambah di ujung belakang

# 2. TUPLE (25% Khusus): Terkunci Aman (Immutable)
koordinat_kampus = (-8.2192, 114.3691)
lat, lon = koordinat_kampus # Tuple Unpacking`;

  const jsRawCode = `// 1. ARRAY (Padanan List): Dinamis & Bebas Diubah (Mutable)
let daftarNilai = [78, 85, 92, 64, 88];
daftarNilai[1] = 90;          // Update elemen indeks 1
daftarNilai.push(95);         // Tambah di ujung belakang

// 2. IMMUTABLE ARRAY (Padanan Tuple): Object.freeze()
const koordinatKampus = Object.freeze([-8.2192, 114.3691]);
const [lat, lon] = koordinatKampus; // Array Destructuring`;

  const handleCopy = async (lang: 'python' | 'javascript') => {
    const raw = lang === 'python' ? pythonRawCode : jsRawCode;
    try {
      await navigator.clipboard.writeText(raw);
      setCopiedLang(lang);
      setTimeout(() => setCopiedLang(null), 1800);
    } catch {
      // Abaikan jika clipboard ditolak
    }
  };

  const pillars: SequencePillar[] = [
    {
      id: 1,
      number: '1',
      name: 'Ordered (Berposisi Tetap)',
      subtitle: 'Posisi Elemen Terjaga',
      icon: <ListOrdered className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
      borderColor: 'border-sky-500/80 shadow-[0_0_25px_rgba(14,165,233,0.25)]',
      badgeColor: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30',
      explanation: (
        <span>
          Urutan posisi elemen bersifat <strong className="text-sky-700 dark:text-sky-300 font-bold">konsisten dan tetap</strong> (meski nilai di dalamnya acak dan tidak di-sorting). Elemen pertama tetap di posisi terdepan kecuali dipindahkan.
        </span>
      ),
      highlight: 'Urutan Akses Dapat Diprediksi',
    },
    {
      id: 2,
      number: '2',
      name: 'Zero-Based Index',
      subtitle: 'Alamat Mulai dari Nol',
      icon: <Hash className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
      borderColor: 'border-indigo-500/80 shadow-[0_0_25px_rgba(99,102,241,0.25)]',
      badgeColor: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30',
      explanation: (
        <span>
          Indeks bukan nomor urut, melainkan <strong className="text-indigo-700 dark:text-indigo-300 font-bold">jarak geser (offset)</strong> dari titik awal RAM. Elemen pertama berjarak <strong className="text-slate-950 dark:text-white font-black underline decoration-indigo-500/60 decoration-2">0 langkah</strong>.
        </span>
      ),
      highlight: 'Indeks Sah: 0 s.d. (n - 1)',
    },
    {
      id: 3,
      number: '3',
      name: 'Mutable vs Immutable',
      subtitle: 'List Edit vs Tuple Kunci',
      icon: <Lock className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
      borderColor: 'border-amber-500/80 shadow-[0_0_25px_rgba(245,158,11,0.25)]',
      badgeColor: 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30',
      explanation: (
        <span>
          <strong className="text-sky-700 dark:text-sky-300 font-bold">List [...]</strong> bersifat <em>Mutable</em> (bebas CRUD), sedangkan <strong className="text-amber-700 dark:text-amber-300 font-bold">Tuple (...)</strong> bersifat <strong className="text-slate-950 dark:text-white font-black underline decoration-amber-500/60 decoration-2">Immutable</strong> (paten anti-ubah).
        </span>
      ),
      highlight: '75% Fleksibel vs 25% Terkunci',
    },
    {
      id: 4,
      number: '4',
      name: 'Dynamic & Grouped',
      subtitle: 'Satu Nama, Banyak Data',
      icon: <Layers className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      borderColor: 'border-emerald-500/80 shadow-[0_0_25px_rgba(16,185,129,0.25)]',
      badgeColor: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/30',
      explanation: (
        <span>
          Menggantikan ratusan variabel terpisah (<code className="font-mono font-bold">v1, v2, ...</code>) menjadi <strong className="text-emerald-700 dark:text-emerald-300 font-bold">satu wadah tunggal</strong> yang mudah ditelusuri dengan loop <code className="font-mono font-bold">for/while</code>.
        </span>
      ),
      highlight: 'Siap Diproses Skala Besar',
    },
  ];

  const activeItem = SEQUENCE_ELEMENTS[activeIndex];

  return (
    <div className="w-full my-6 space-y-8 overflow-visible">
      {/* ─── BAGIAN A: 4 KARTU PILAR KONSEP SEQUENCE (2D FLIP & STRICT 1.2X ZOOM) ─── */}
      <div className="space-y-3 overflow-visible">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>4 Karakteristik Inti Struktur Data Berurutan</span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 text-sky-700 dark:text-sky-300 font-bold text-xs border border-sky-500/20">
            Hover: Zoom 1.2x • Klik: Balik Kartu Penjelasan
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-2 overflow-visible">
          {pillars.map((card) => {
            const isCardFlipped = !!flippedPillars[card.id];
            return (
              <div
                key={card.id}
                onClick={() => togglePillar(card.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    togglePillar(card.id);
                  }
                }}
                aria-label={`Kartu konsep ${card.name}. Klik untuk membalik penjelasan.`}
                className="relative w-full min-h-[245px] h-[250px] cursor-pointer select-none z-0 hover:z-50 group"
              >
                <div className="relative w-full h-full rounded-2xl hover:scale-[1.2] hover:-translate-y-2 transition-transform duration-300 ease-out origin-center hover:shadow-2xl dark:hover:shadow-[0_25px_60px_rgba(0,0,0,0.85)]">
                  <AnimatePresence mode="wait" initial={false}>
                    {!isCardFlipped ? (
                      <motion.div
                        key="front"
                        initial={{ rotateY: -90, opacity: 0 }}
                        animate={{ rotateY: 0, opacity: 1 }}
                        exit={{ rotateY: 90, opacity: 0 }}
                        transition={{ duration: 0.18, ease: 'easeInOut' }}
                        className="w-full h-full rounded-2xl p-4.5 flex flex-col items-center justify-between border-2 border-border/80 group-hover:border-sky-500/60 bg-card dark:bg-slate-900/95 text-slate-900 dark:text-slate-100 shadow-sm"
                      >
                        <div className="p-3 rounded-full mt-1 bg-secondary text-foreground group-hover:bg-sky-500/15 transition-colors">
                          {card.icon}
                        </div>

                        <div className="text-center space-y-1.5 my-auto">
                          <div className="font-black text-sm tracking-tight text-slate-950 dark:text-white">
                            {card.number}. {card.name}
                          </div>
                          <div className="text-xs leading-snug font-semibold text-slate-700 dark:text-slate-300">
                            {card.subtitle}
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-sky-700 dark:text-sky-300 py-1 px-2.5 rounded-full bg-secondary/90 border border-border/60">
                          <RotateCcw className="w-3 h-3" />
                          <span>Klik balik kartu</span>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="back"
                        initial={{ rotateY: 90, opacity: 0 }}
                        animate={{ rotateY: 0, opacity: 1 }}
                        exit={{ rotateY: -90, opacity: 0 }}
                        transition={{ duration: 0.18, ease: 'easeInOut' }}
                        className={`w-full h-full rounded-2xl p-4 flex flex-col justify-between border-2 bg-card dark:bg-slate-950 text-slate-900 dark:text-slate-100 shadow-md ${card.borderColor}`}
                      >
                        <div className="flex items-center justify-between w-full border-b border-border/60 pb-1.5 shrink-0">
                          <span className={`text-[11px] font-black px-2 py-0.5 rounded border ${card.badgeColor}`}>
                            {card.number}. {card.name}
                          </span>
                          <span className="text-[11px] text-slate-600 dark:text-slate-400 flex items-center gap-1 font-bold">
                            <RotateCcw className="w-3 h-3" /> Balik
                          </span>
                        </div>

                        <div className="text-xs leading-relaxed text-slate-800 dark:text-slate-200 text-left font-semibold my-auto py-1">
                          {card.explanation}
                        </div>

                        <div className="pt-1.5 border-t border-border/60 text-[11px] font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5 shrink-0 leading-tight">
                          <span className="shrink-0">💡</span>
                          <span className="line-clamp-2">{card.highlight}</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ─── BAGIAN B: KARTU SIMULATOR DEFINISI INTERAKTIF (ANALOGI GERBONG RAM VS SINTAKS) ─── */}
      <div className="relative rounded-3xl border-2 border-sky-500/30 dark:border-sky-500/20 bg-card dark:bg-slate-950 p-6 md:p-8 shadow-xl dark:shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-border/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20 shadow-xs">
              <Database className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                Analogi Memori &amp; Definisi Konsep (Bab 11)
              </span>
              <h3 className="text-xl md:text-2xl font-black text-slate-900 dark:text-slate-100">
                Gerbong Kereta Data &amp; Pengalamatan Indeks RAM
              </h3>
            </div>
          </div>

          <button
            onClick={() => setIsFlipped(!isFlipped)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 text-sky-700 dark:text-sky-300 border border-sky-500/30 font-bold text-xs transition-all cursor-pointer active:scale-95 shadow-xs"
          >
            <RotateCw className="w-4 h-4" />
            <span>{isFlipped ? 'Lihat Analogi Gerbong RAM' : 'Lihat Pembedahan Sintaks (Python & JS)'}</span>
          </button>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {!isFlipped ? (
            <motion.div
              key="front-seq-sim"
              initial={{ rotateY: -90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: 90, opacity: 0 }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
              className="pt-6 space-y-6"
            >
              {/* Komparasi: Variabel Tunggal vs Wadah Sequence */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-300 dark:border-rose-800/60 space-y-2">
                  <div className="text-xs font-bold text-rose-800 dark:text-rose-300 flex items-center justify-between">
                    <span>❌ Tanpa Struktur Sequence (Variabel Terpisah)</span>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-rose-500/15">Tidak Skalabel</span>
                  </div>
                  <div className="font-mono text-xs text-rose-950 dark:text-rose-200 bg-white dark:bg-slate-900 p-3 rounded-xl border border-rose-200 dark:border-rose-900/60">
                    nilai_1 = 78 &nbsp;|&nbsp; nilai_2 = 85 &nbsp;|&nbsp; ... &nbsp;|&nbsp; nilai_1000 = 88
                  </div>
                  <p className="text-xs text-rose-900 dark:text-rose-200 font-medium leading-relaxed">
                    Membuat 1.000 nama variabel berbeda mustahil diolah dengan loop <code className="font-mono font-bold">for</code>.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-800/60 space-y-2">
                  <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300 flex items-center justify-between">
                    <span>✅ Dengan List Sequence (Satu Nama, Banyak Indeks)</span>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-emerald-500/15">Siap Loop</span>
                  </div>
                  <div className="font-mono text-xs text-emerald-950 dark:text-emerald-200 bg-white dark:bg-slate-900 p-3 rounded-xl border border-emerald-200 dark:border-emerald-900/60">
                    daftar_nilai = [78, 85, 92, 64, 88]
                  </div>
                  <p className="text-xs text-emerald-900 dark:text-emerald-200 font-medium leading-relaxed">
                    Cukup 1 nama variabel di RAM. Setiap elemen diakses instan via nomor alamat indeks <code className="font-mono font-bold">daftar_nilai[i]</code>.
                  </p>
                </div>
              </div>

              {/* Simulator Gerbong Kereta Indeks Positif vs Negatif */}
              <div className="p-5 md:p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <div className="text-xs font-mono font-bold text-sky-700 dark:text-sky-400 uppercase flex items-center gap-1.5">
                      <Cpu className="w-4 h-4" />
                      <span>Peta Loker Memori Berurutan:</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                      Klik salah satu gerbong atau jalankan pointer untuk melihat pengalamatan indeks maju dan mundur.
                    </p>
                  </div>

                  {/* Toggle Mode Indeks */}
                  <div className="flex items-center p-1 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => setIndexMode('positive')}
                      className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                        indexMode === 'positive'
                          ? 'bg-sky-600 text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-foreground'
                      }`}
                    >
                      Indeks Positif (0..4)
                    </button>
                    <button
                      type="button"
                      onClick={() => setIndexMode('negative')}
                      className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                        indexMode === 'negative'
                          ? 'bg-amber-600 text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-foreground'
                      }`}
                    >
                      Indeks Negatif (-5..-1)
                    </button>
                  </div>
                </div>

                {/* Gerbong Kereta Elemen */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {SEQUENCE_ELEMENTS.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        type="button"
                        key={item.pos}
                        onClick={() => {
                          setIsRunning(false);
                          setActiveIndex(idx);
                        }}
                        className={`relative p-3.5 rounded-2xl border-2 text-center transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                          isActive
                            ? 'bg-sky-600 text-white border-sky-400 scale-105 shadow-lg ring-4 ring-sky-500/25'
                            : 'bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border-slate-200 dark:border-slate-800 hover:border-sky-400'
                        }`}
                      >
                        {isActive && (
                          <span className="absolute -top-2.5 px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-mono text-[10px] font-black shadow">
                            POINTER
                          </span>
                        )}
                        <span
                          className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-md ${
                            isActive
                              ? 'bg-white/20 text-white'
                              : indexMode === 'positive'
                              ? 'bg-sky-500/10 text-sky-700 dark:text-sky-300'
                              : 'bg-amber-500/10 text-amber-700 dark:text-amber-300'
                          }`}
                        >
                          [{indexMode === 'positive' ? item.pos : item.neg}]
                        </span>
                        <span className="text-2xl font-black font-mono">{item.value}</span>
                        <span className={`text-[10px] font-mono ${isActive ? 'text-sky-100' : 'text-slate-500 dark:text-slate-400'}`}>
                          {indexMode === 'positive' ? `neg: [${item.neg}]` : `pos: [${item.pos}]`}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Bar Info Akses Real-Time & Kontrol */}
                <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <div className="space-y-1 font-mono text-xs">
                    <div className="text-slate-500 dark:text-slate-400 text-[11px]">EKSPRESI AKSES DATA SAAT INI:</div>
                    <div className="flex flex-wrap items-center gap-2 font-bold">
                      <span className="px-2.5 py-1 rounded-lg bg-sky-500/10 text-sky-800 dark:text-sky-300 border border-sky-500/30">
                        Python: daftar_nilai[{indexMode === 'positive' ? activeItem.pos : activeItem.neg}] → {activeItem.value}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-500/30">
                        JS: {indexMode === 'positive'
                          ? `daftarNilai[${activeItem.pos}]`
                          : `daftarNilai.at(${activeItem.neg})`} → {activeItem.value}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsRunning(!isRunning)}
                      className={`px-3.5 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                        isRunning
                          ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/40'
                          : 'bg-sky-600 text-white hover:bg-sky-700'
                      }`}
                    >
                      {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                      <span>{isRunning ? 'Jeda Pointer' : 'Jalankan Pointer'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsRunning(false);
                        setActiveIndex(0);
                      }}
                      className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                      title="Reset ke Indeks 0"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="back-seq-syntax"
              initial={{ rotateY: 90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: -90, opacity: 0 }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
              className="pt-6 space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Panel Kode Python */}
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-4 space-y-3 shadow-xs">
                  <div className="flex items-center justify-between pb-2.5 border-b border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-slate-100">
                      <Code2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                      <span>Python 3: List [...] vs Tuple (...)</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('python')}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-200 hover:border-sky-500 cursor-pointer"
                    >
                      {copiedLang === 'python' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedLang === 'python' ? 'Tersalin' : 'Salin'}</span>
                    </button>
                  </div>

                  <div className="font-mono text-xs leading-relaxed overflow-x-auto bg-white dark:bg-slate-950 rounded-xl p-3 border border-slate-200 dark:border-slate-800 space-y-1">
                    <div className="flex gap-3">
                      <span className="select-none text-slate-400 w-4 text-right">1</span>
                      <span className="text-slate-500 italic"># 1. LIST (75% Dominan): Dinamis &amp; Mutable</span>
                    </div>
                    <div className="flex gap-3">
                      <span className="select-none text-slate-400 w-4 text-right">2</span>
                      <span>
                        <span className="text-sky-800 dark:text-sky-300 font-semibold">daftar_nilai</span>{' '}
                        <span className="text-rose-600 dark:text-rose-400 font-bold">=</span>{' '}
                        <span className="text-slate-900 dark:text-slate-100">[</span>
                        <span className="text-amber-600 dark:text-amber-400">78, 85, 92, 64, 88</span>
                        <span className="text-slate-900 dark:text-slate-100">]</span>
                      </span>
                    </div>
                    <div className="flex gap-3">
                      <span className="select-none text-slate-400 w-4 text-right">3</span>
                      <span>
                        <span className="text-sky-800 dark:text-sky-300">daftar_nilai</span>[<span className="text-amber-600 dark:text-amber-400">1</span>]{' '}
                        <span className="text-rose-600 dark:text-rose-400 font-bold">=</span>{' '}
                        <span className="text-amber-600 dark:text-amber-400">90</span>
                      </span>
                    </div>
                    <div className="flex gap-3">
                      <span className="select-none text-slate-400 w-4 text-right">4</span>
                      <span>
                        <span className="text-sky-800 dark:text-sky-300">daftar_nilai</span>.<span className="text-amber-700 dark:text-amber-300 font-bold">append</span>(<span className="text-amber-600 dark:text-amber-400">95</span>)
                      </span>
                    </div>
                    <div className="flex gap-3 pt-1">
                      <span className="select-none text-slate-400 w-4 text-right">5</span>
                      <span className="text-slate-500 italic"># 2. TUPLE (25% Khusus): Terkunci (Immutable)</span>
                    </div>
                    <div className="flex gap-3">
                      <span className="select-none text-slate-400 w-4 text-right">6</span>
                      <span>
                        <span className="text-sky-800 dark:text-sky-300 font-semibold">koordinat_kampus</span>{' '}
                        <span className="text-rose-600 dark:text-rose-400 font-bold">=</span>{' '}
                        (<span className="text-amber-600 dark:text-amber-400">-8.2192, 114.3691</span>)
                      </span>
                    </div>
                    <div className="flex gap-3">
                      <span className="select-none text-slate-400 w-4 text-right">7</span>
                      <span>
                        <span className="text-sky-800 dark:text-sky-300">lat, lon</span>{' '}
                        <span className="text-rose-600 dark:text-rose-400 font-bold">=</span>{' '}
                        <span className="text-sky-800 dark:text-sky-300">koordinat_kampus</span>
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                    Python menyediakan kurung siku <code className="font-mono font-bold text-sky-700 dark:text-sky-300">[...]</code> untuk List dan kurung biasa <code className="font-mono font-bold text-amber-700 dark:text-amber-300">(...)</code> untuk Tuple secara bawaan.
                  </p>
                </div>

                {/* Panel Kode JavaScript */}
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-4 space-y-3 shadow-xs">
                  <div className="flex items-center justify-between pb-2.5 border-b border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-slate-100">
                      <Code2 className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                      <span>JavaScript: Array [...] vs Object.freeze()</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('javascript')}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-200 hover:border-sky-500 cursor-pointer"
                    >
                      {copiedLang === 'javascript' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedLang === 'javascript' ? 'Tersalin' : 'Salin'}</span>
                    </button>
                  </div>

                  <div className="font-mono text-xs leading-relaxed overflow-x-auto bg-white dark:bg-slate-950 rounded-xl p-3 border border-slate-200 dark:border-slate-800 space-y-1">
                    <div className="flex gap-3">
                      <span className="select-none text-slate-400 w-4 text-right">1</span>
                      <span className="text-slate-500 italic">{'// 1. ARRAY (Padanan List): Dinamis & Mutable'}</span>
                    </div>
                    <div className="flex gap-3">
                      <span className="select-none text-slate-400 w-4 text-right">2</span>
                      <span>
                        <span className="text-blue-700 dark:text-sky-400 font-bold">let</span>{' '}
                        <span className="text-sky-800 dark:text-sky-300 font-semibold">daftarNilai</span>{' '}
                        <span className="text-rose-600 dark:text-rose-400 font-bold">=</span>{' '}
                        [<span className="text-amber-600 dark:text-amber-400">78, 85, 92, 64, 88</span>];
                      </span>
                    </div>
                    <div className="flex gap-3">
                      <span className="select-none text-slate-400 w-4 text-right">3</span>
                      <span>
                        <span className="text-sky-800 dark:text-sky-300">daftarNilai</span>[<span className="text-amber-600 dark:text-amber-400">1</span>]{' '}
                        <span className="text-rose-600 dark:text-rose-400 font-bold">=</span>{' '}
                        <span className="text-amber-600 dark:text-amber-400">90</span>;
                      </span>
                    </div>
                    <div className="flex gap-3">
                      <span className="select-none text-slate-400 w-4 text-right">4</span>
                      <span>
                        <span className="text-sky-800 dark:text-sky-300">daftarNilai</span>.<span className="text-amber-700 dark:text-amber-300 font-bold">push</span>(<span className="text-amber-600 dark:text-amber-400">95</span>);
                      </span>
                    </div>
                    <div className="flex gap-3 pt-1">
                      <span className="select-none text-slate-400 w-4 text-right">5</span>
                      <span className="text-slate-500 italic">{'// 2. IMMUTABLE ARRAY (Padanan Tuple)'}</span>
                    </div>
                    <div className="flex gap-3">
                      <span className="select-none text-slate-400 w-4 text-right">6</span>
                      <span>
                        <span className="text-blue-700 dark:text-sky-400 font-bold">const</span>{' '}
                        <span className="text-sky-800 dark:text-sky-300 font-semibold">koordinat</span>{' '}
                        <span className="text-rose-600 dark:text-rose-400 font-bold">=</span>{' '}
                        <span className="text-purple-700 dark:text-violet-400 font-bold">Object.freeze</span>([<span className="text-amber-600 dark:text-amber-400">-8.2192, 114.3691</span>]);
                      </span>
                    </div>
                    <div className="flex gap-3">
                      <span className="select-none text-slate-400 w-4 text-right">7</span>
                      <span>
                        <span className="text-blue-700 dark:text-sky-400 font-bold">const</span> [<span className="text-sky-800 dark:text-sky-300">lat, lon</span>]{' '}
                        <span className="text-rose-600 dark:text-rose-400 font-bold">=</span>{' '}
                        <span className="text-sky-800 dark:text-sky-300">koordinat</span>;
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                    Di JavaScript, kata kunci <code className="font-mono font-bold">const</code> saja belum mengunci elemen array; wajib dibungkus <code className="font-mono font-bold text-purple-700 dark:text-violet-300">Object.freeze([...])</code> untuk sifat <em>immutable</em> setara Tuple!
                  </p>
                </div>
              </div>

              {/* Catatan Perbandingan Ringkas */}
              <div className="p-4 rounded-2xl bg-sky-500/10 border border-sky-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-medium text-slate-800 dark:text-slate-200">
                <div className="flex items-center gap-2.5">
                  <Unlock className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
                  <span>
                    <strong>Kompas Pemilihan Cepat:</strong> Gunakan <strong className="text-sky-700 dark:text-sky-300">List</strong> untuk koleksi dinamis yang sering ditambah/dihapus (keranjang belanja, antrean), dan <strong className="text-amber-700 dark:text-amber-300">Tuple</strong> untuk rekaman paten (koordinat, RGB, biodata tetap).
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-sky-600 shrink-0 hidden sm:block" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
