"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  KeyRound,
  RotateCw,
  RotateCcw,
  Sparkles,
  Play,
  Pause,
  Code2,
  Fingerprint,
  Zap,
  Braces,
  Copy,
  Check,
  ArrowRight,
  Cpu
} from 'lucide-react';

interface AssociativePillar {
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

const HASH_SLOTS = [
  { key: '"nim"', hashHex: '0xA1', value: '"1126001"', meaning: 'Nomor Induk' },
  { key: '"nama"', hashHex: '0xB4', value: '"Rani Putri"', meaning: 'Nama Lengkap' },
  { key: '"ipk"', hashHex: '0xC9', value: '3.85', meaning: 'Indeks Prestasi' },
  { key: '"prodi"', hashHex: '0xD2', value: '"Teknik Informatika"', meaning: 'Program Studi' },
];

export default function AnimatedAssociativeDefinition() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isRunning, setIsRunning] = useState(true);
  const [activeSlotIdx, setActiveSlotIdx] = useState(0);
  const [flippedPillars, setFlippedPillars] = useState<Record<number, boolean>>({});
  const [copiedLang, setCopiedLang] = useState<'python' | 'javascript' | null>(null);

  useEffect(() => {
    if (!isRunning || isFlipped) return;
    const timer = setInterval(() => {
      setActiveSlotIdx((prev) => (prev + 1) % HASH_SLOTS.length);
    }, 1700);
    return () => clearInterval(timer);
  }, [isRunning, isFlipped]);

  const togglePillar = (id: number) => {
    setFlippedPillars((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const pythonRawCode = `# 1. DICTIONARY (75% Dominan): Pasangan Key -> Value
profil = {
    "nim": "1126001",
    "nama": "Rani Putri",
    "ipk": 3.85
}
nilai_ipk = profil["ipk"]     # Baca (RHS)
profil["ipk"] = 3.92          # Ubah (LHS)

# 2. SET (25% Khusus): Himpunan Elemen Unik
tag_unik = {"python", "alpro", "python"}  # -> {"python", "alpro"}`;

  const jsRawCode = `// 1. OBJECT (Padanan Dictionary): Pasangan Key -> Value
let profil = {
    nim: "1126001",
    nama: "Rani Putri",
    ipk: 3.85
};
let nilaiIpk = profil["ipk"]; // Baca (RHS)
profil["ipk"] = 3.92;         // Ubah (LHS)

// 2. SET (25% Khusus): Himpunan Elemen Unik
let tagUnik = new Set(["python", "alpro", "python"]);`;

  const handleCopy = async (lang: 'python' | 'javascript') => {
    const raw = lang === 'python' ? pythonRawCode : jsRawCode;
    try {
      await navigator.clipboard.writeText(raw);
      setCopiedLang(lang);
      setTimeout(() => setCopiedLang(null), 1800);
    } catch {
      // Abaikan jika clipboard diblokir browser
    }
  };

  const pillars: AssociativePillar[] = [
    {
      id: 1,
      number: '1',
      name: 'Key-Value Mapping',
      subtitle: 'Akses Label Semantik',
      icon: <KeyRound className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
      borderColor: 'border-indigo-500/80 shadow-[0_0_25px_rgba(99,102,241,0.25)]',
      badgeColor: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30',
      explanation: (
        <span>
          Elemen diikat ke <strong className="text-indigo-700 dark:text-indigo-300 font-bold">kunci deskriptif</strong> (misal <code className="font-mono font-bold">&quot;ipk&quot;</code>) bukan angka indeks. Kode jauh lebih mudah dibaca dan bebas salah tebak urutan kolom.
        </span>
      ),
      highlight: 'Self-Documenting Lookup',
    },
    {
      id: 2,
      number: '2',
      name: 'Unique Hash Key',
      subtitle: 'Kunci Unik & Cepat O(1)',
      icon: <Zap className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
      borderColor: 'border-amber-500/80 shadow-[0_0_25px_rgba(245,158,11,0.25)]',
      badgeColor: 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30',
      explanation: (
        <span>
          Mesin menghitung <strong className="text-amber-700 dark:text-amber-300 font-bold">alamat hash</strong> dari key sehingga akses rata-rata <strong className="text-slate-950 dark:text-white font-black underline decoration-amber-500/60 decoration-2">O(1) instan</strong>. Kunci duplikat otomatis menimpa nilai lama.
        </span>
      ),
      highlight: '1 Kunci = Tepat 1 Entri',
    },
    {
      id: 3,
      number: '3',
      name: 'Set (Himpunan Unik)',
      subtitle: 'Anti-Duplikat Tanpa Indeks',
      icon: <Fingerprint className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      borderColor: 'border-emerald-500/80 shadow-[0_0_25px_rgba(16,185,129,0.25)]',
      badgeColor: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/30',
      explanation: (
        <span>
          <strong className="text-emerald-700 dark:text-emerald-300 font-bold">Set &#123;...&#125;</strong> otomatis menggugurkan data kembar dan mendukung operasi himpunan <strong className="font-mono">union, intersection, difference</strong> tanpa indeks <code className="font-mono">[0]</code>.
        </span>
      ),
      highlight: 'Deduplikasi Instan & Venn',
    },
    {
      id: 4,
      number: '4',
      name: 'JSON & Mini-Database',
      subtitle: 'Fondasi Data Modern',
      icon: <Braces className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
      borderColor: 'border-sky-500/80 shadow-[0_0_25px_rgba(14,165,233,0.25)]',
      badgeColor: 'bg-sky-500/15 text-sky-800 dark:text-sky-300 border-sky-500/30',
      explanation: (
        <span>
          Kombinasi List + Dict membentuk <strong className="text-sky-700 dark:text-sky-300 font-bold">List of Dictionaries</strong> (<code className="font-mono font-bold">[&#123;...&#125;, &#123;...&#125;]</code>), format baku tabel database &amp; pertukaran API JSON.
        </span>
      ),
      highlight: 'Siap Tabel & REST API',
    },
  ];

  const activeSlot = HASH_SLOTS[activeSlotIdx];

  return (
    <div className="w-full my-6 space-y-8 overflow-visible">
      {/* ─── BAGIAN A: 4 KARTU PILAR KONSEP ASOSIATIF (2D FLIP & STRICT 1.2X ZOOM) ─── */}
      <div className="space-y-3 overflow-visible">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>4 Pilar Inti Struktur Data Asosiatif</span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 font-bold text-xs border border-indigo-500/20">
            Hover: Zoom 1.2x • Klik: Balik Kartu Penjelasan
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 overflow-visible pt-2 pb-4">
          {pillars.map((pillar) => {
            const isCardFlipped = !!flippedPillars[pillar.id];
            return (
              <div
                key={pillar.id}
                onClick={() => togglePillar(pillar.id)}
                className="relative z-0 hover:z-50 cursor-pointer min-h-[245px] h-[255px] hover:scale-[1.2] hover:-translate-y-2 transition-transform duration-300 ease-out origin-center"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {!isCardFlipped ? (
                    <motion.div
                      key="front"
                      initial={{ rotateY: -90, opacity: 0 }}
                      animate={{ rotateY: 0, opacity: 1 }}
                      exit={{ rotateY: 90, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className={`h-full w-full rounded-2xl border-2 ${pillar.borderColor} bg-card dark:bg-slate-950 p-5 flex flex-col justify-between shadow-md hover:shadow-2xl dark:hover:shadow-[0_25px_60px_rgba(0,0,0,0.85)]`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-black border ${pillar.badgeColor}`}>
                          Pilar #{pillar.number}
                        </span>
                        <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-border/60">
                          {pillar.icon}
                        </div>
                      </div>

                      <div className="space-y-1.5 my-auto py-2">
                        <h3 className="text-lg font-black text-slate-950 dark:text-white leading-tight">
                          {pillar.name}
                        </h3>
                        <p className="text-xs font-bold text-slate-600 dark:text-slate-400">
                          {pillar.subtitle}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-border/60 flex items-center justify-between text-[11px] font-bold text-indigo-700 dark:text-indigo-400">
                        <span className="line-clamp-2">{pillar.highlight}</span>
                        <RotateCw className="w-3.5 h-3.5 shrink-0 ml-1" />
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="back"
                      initial={{ rotateY: 90, opacity: 0 }}
                      animate={{ rotateY: 0, opacity: 1 }}
                      exit={{ rotateY: -90, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className={`h-full w-full rounded-2xl border-2 ${pillar.borderColor} bg-slate-50 dark:bg-slate-900 p-4 flex flex-col justify-between shadow-md hover:shadow-2xl dark:hover:shadow-[0_25px_60px_rgba(0,0,0,0.85)]`}
                    >
                      <div className="flex items-center justify-between border-b border-border/60 pb-2">
                        <span className="text-xs font-black text-slate-950 dark:text-white">
                          {pillar.name}
                        </span>
                        <RotateCcw className="w-3.5 h-3.5 text-muted-foreground" />
                      </div>

                      <div className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-semibold my-auto py-1">
                        {pillar.explanation}
                      </div>

                      <div className="pt-2 border-t border-border/60 text-[10px] font-bold text-slate-500 dark:text-slate-400 line-clamp-2">
                        Klik untuk kembali ke tampak depan
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* ─── BAGIAN B: SIMULATOR KAMUS HASH RAM INTERAKTIF & SINTAKS DWIBAHASA ─── */}
      <div className="rounded-3xl border-2 border-indigo-500/30 dark:border-indigo-500/20 bg-card dark:bg-slate-950 p-5 md:p-7 shadow-xl dark:shadow-[0_20px_50px_rgba(0,0,0,0.85)] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border/70">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 font-mono text-xs font-bold border border-indigo-500/20">
              <Cpu className="w-3.5 h-3.5" />
              <span>Visualizer Hash Mapping RAM: Kata Kunci &rarr; Alamat Memori</span>
            </div>
            <h3 className="text-lg md:text-xl font-black text-slate-950 dark:text-white">
              {!isFlipped
                ? 'Cara Kerja Dictionary: Dari Label Key Langsung ke Nilai Memori O(1)'
                : 'Implementasi Resmi Python (dict & set) vs JavaScript (Object & Set)'}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            {!isFlipped && (
              <button
                type="button"
                onClick={() => setIsRunning((r) => !r)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 cursor-pointer transition-all ${
                  isRunning
                    ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30'
                    : 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/30'
                }`}
              >
                {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isRunning ? 'Jeda' : 'Putar'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setIsFlipped((f) => !f)}
              className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>{isFlipped ? 'Lihat Visual Hash RAM' : 'Lihat Kode Python & JS'}</span>
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {!isFlipped ? (
            <motion.div
              key="ram-view"
              initial={{ rotateY: -90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: 90, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="space-y-5"
            >
              {/* Pipeline Visual Key -> Hash Function -> RAM Slot */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
                <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono">
                  <div className="px-3 py-2 rounded-xl bg-indigo-600 text-white font-black shadow-sm">
                    Key: {activeSlot.key}
                  </div>
                  <ArrowRight className="w-4 h-4 text-indigo-500" />
                  <div className="px-3 py-2 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-800 dark:text-amber-300 font-bold">
                    hash({activeSlot.key}) &rarr; {activeSlot.hashHex}
                  </div>
                  <ArrowRight className="w-4 h-4 text-emerald-500" />
                  <div className="px-3.5 py-2 rounded-xl bg-emerald-600 text-white font-black shadow-sm">
                    Value: {activeSlot.value}
                  </div>
                </div>
              </div>

              {/* Tabel Kantong Memori Associative */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {HASH_SLOTS.map((slot, idx) => {
                  const isActive = idx === activeSlotIdx;
                  return (
                    <button
                      type="button"
                      key={slot.key}
                      onClick={() => {
                        setIsRunning(false);
                        setActiveSlotIdx(idx);
                      }}
                      className={`p-4 rounded-2xl border-2 text-left font-mono transition-all cursor-pointer ${
                        isActive
                          ? 'bg-indigo-600 text-white border-indigo-400 scale-[1.03] shadow-lg ring-2 ring-indigo-400/40'
                          : 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] font-bold mb-1.5">
                        <span className={isActive ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'}>
                          Bucket {slot.hashHex}
                        </span>
                        <span className={`px-1.5 py-0.5 rounded ${isActive ? 'bg-white/20 text-white' : 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300'}`}>
                          {slot.meaning}
                        </span>
                      </div>
                      <div className="text-xs font-extrabold">{slot.key}</div>
                      <div className={`text-sm font-black mt-0.5 ${isActive ? 'text-amber-200' : 'text-emerald-700 dark:text-emerald-300'}`}>
                        &rarr; {slot.value}
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="code-view"
              initial={{ rotateY: 90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: -90, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              {/* Python Code */}
              <div className="rounded-2xl border border-indigo-500/30 bg-slate-50 dark:bg-slate-900/70 overflow-hidden">
                <div className="px-4 py-2.5 bg-indigo-500/10 border-b border-indigo-500/20 flex items-center justify-between">
                  <span className="text-xs font-mono font-black text-indigo-800 dark:text-indigo-300">
                    Python (dict &amp; set)
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy('python')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-950 border border-border text-[11px] font-bold text-slate-700 dark:text-slate-200 cursor-pointer hover:bg-secondary"
                  >
                    {copiedLang === 'python' ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedLang === 'python' ? 'Tersalin!' : 'Salin'}</span>
                  </button>
                </div>
                <pre className="p-4 font-mono text-xs text-slate-900 dark:text-slate-100 overflow-x-auto leading-relaxed">
                  {pythonRawCode}
                </pre>
              </div>

              {/* JavaScript Code */}
              <div className="rounded-2xl border border-amber-500/30 bg-slate-50 dark:bg-slate-900/70 overflow-hidden">
                <div className="px-4 py-2.5 bg-amber-500/10 border-b border-amber-500/20 flex items-center justify-between">
                  <span className="text-xs font-mono font-black text-amber-800 dark:text-amber-300">
                    JavaScript (Object &amp; Set)
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy('javascript')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-950 border border-border text-[11px] font-bold text-slate-700 dark:text-slate-200 cursor-pointer hover:bg-secondary"
                  >
                    {copiedLang === 'javascript' ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedLang === 'javascript' ? 'Tersalin!' : 'Salin'}</span>
                  </button>
                </div>
                <pre className="p-4 font-mono text-xs text-slate-900 dark:text-slate-100 overflow-x-auto leading-relaxed">
                  {jsRawCode}
                </pre>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
