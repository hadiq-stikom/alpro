"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Boxes,
  RotateCw,
  RotateCcw,
  Sparkles,
  Code2,
  GitBranch,
  Repeat,
  ArrowRight,
  Copy,
  Check,
  Cpu,
  Columns2
} from 'lucide-react';

interface ProcedurePillar {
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

const ANATOMY_PARTS = [
  {
    id: 'keyword',
    py: 'def',
    js: 'function',
    title: '1. Kata Kunci Deklarasi',
    desc: 'Memberitahu interpreter bahwa blok di bawahnya adalah definisi sub-program (belum dijalankan saat dibaca).',
  },
  {
    id: 'name',
    py: 'tampil_banner',
    js: 'tampilBanner',
    title: '2. Nama Pengenal (Identifier)',
    desc: 'Mengikuti kaidah kata kerja imperatif (tampil_banner, cetak_garis). Python memakai snake_case, JS memakai camelCase.',
  },
  {
    id: 'parens',
    py: '():',
    js: '() {',
    title: '3. Kurung Kosong (Tanpa Parameter)',
    desc: 'Pada Bab 13 ini tanda kurung WAJIB kosong () karena belum ada kiriman parameter maupun nilai balik return.',
  },
  {
    id: 'body',
    py: '    print("=== PORTAL ===")',
    js: '    console.log("=== PORTAL ===");',
    title: '4. Badan Prosedur (Indented Body)',
    desc: 'Sekumpulan perintah yang baru dieksekusi setiap kali prosedur dipanggil dengan tanda kurung ().',
  },
];

export default function AnimatedProcedureDefinition() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [activePart, setActivePart] = useState<string>('keyword');
  const [flippedPillars, setFlippedPillars] = useState<Record<number, boolean>>({});
  const [copiedLang, setCopiedLang] = useState<'python' | 'javascript' | null>(null);

  const togglePillar = (id: number) => {
    setFlippedPillars((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const pythonRawCode = `# 1. DEFINISI PROSEDUR (Tanpa Parameter & Tanpa Return)
def cetak_garis():
    print("================================")

def tampil_banner():
    cetak_garis()
    print("  SISTEM AKADEMIK INFORMATIKA")
    cetak_garis()

# 2. PEMANGGILAN (Eksekusi Call-and-Return)
tampil_banner()`;

  const jsRawCode = `// 1. DEFINISI FUNGSI DASAR (Tanpa Parameter & Tanpa Return)
function cetakGaris() {
    console.log("================================");
}

function tampilBanner() {
    cetakGaris();
    console.log("  SISTEM AKADEMIK INFORMATIKA");
    cetakGaris();
}

// 2. PEMANGGILAN (Eksekusi Call-and-Return)
tampilBanner();`;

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

  const pillars: ProcedurePillar[] = [
    {
      id: 1,
      number: '1',
      name: 'Divide & Conquer',
      subtitle: 'Dekomposisi Top-Down',
      icon: <Boxes className="w-5 h-5 text-purple-600 dark:text-purple-400" />,
      borderColor: 'border-purple-500/80 shadow-[0_0_25px_rgba(168,85,247,0.25)]',
      badgeColor: 'bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30',
      explanation: (
        <span>
          Masalah raksasa dipecah dari atas ke bawah (<em>Stepwise Refinement</em>) menjadi <strong className="text-purple-700 dark:text-purple-300 font-bold">modul-modul kecil</strong> yang fokus mengerjakan satu tanggung jawab jelas.
        </span>
      ),
      highlight: '1 Prosedur = 1 Tugas Spesifik',
    },
    {
      id: 2,
      number: '2',
      name: 'Prinsip DRY',
      subtitle: "Don't Repeat Yourself",
      icon: <Repeat className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      borderColor: 'border-emerald-500/80 shadow-[0_0_25px_rgba(16,185,129,0.25)]',
      badgeColor: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/30',
      explanation: (
        <span>
          Hindari <em>copy-paste</em> kode berulang! Tulis definisi logika <strong className="text-emerald-700 dark:text-emerald-300 font-bold">cukup satu kali</strong> lalu panggil kembali sebanyak apa pun yang dibutuhkan.
        </span>
      ),
      highlight: 'Tulis 1x, Panggil Berkali-kali',
    },
    {
      id: 3,
      number: '3',
      name: 'Predefined Process',
      subtitle: 'Simbol ANSI/ISO | [Nama] |',
      icon: <Columns2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
      borderColor: 'border-indigo-500/80 shadow-[0_0_25px_rgba(99,102,241,0.25)]',
      badgeColor: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30',
      explanation: (
        <span>
          Pada Flowchart standar ANSI/ISO, pemanggilan sub-program digambarkan dengan <strong className="text-indigo-700 dark:text-indigo-300 font-bold">kotak bergaris vertikal ganda</strong> di sisi kiri dan kanannya.
        </span>
      ),
      highlight: 'Beda dari Kotak Proses Biasa',
    },
    {
      id: 4,
      number: '4',
      name: 'Call-and-Return',
      subtitle: 'Lompat & Kembali Presisi',
      icon: <GitBranch className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
      borderColor: 'border-amber-500/80 shadow-[0_0_25px_rgba(245,158,11,0.25)]',
      badgeColor: 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30',
      explanation: (
        <span>
          Saat dipanggil, alur program <strong className="text-amber-700 dark:text-amber-300 font-bold">melompat masuk</strong> ke sub-program sampai tuntas, lalu otomatis <strong className="text-slate-950 dark:text-white font-black underline decoration-amber-500/60 decoration-2">kembali ke baris berikutnya</strong>.
        </span>
      ),
      highlight: 'Terkendali via Return Address',
    },
  ];

  const selectedAnatomy = ANATOMY_PARTS.find((p) => p.id === activePart) ?? ANATOMY_PARTS[0];

  return (
    <div className="w-full my-6 space-y-8 overflow-visible">
      {/* ─── BAGIAN A: 4 KARTU PILAR KONSEP (2D FLIP & STRICT 1.2X ZOOM) ─────── */}
      <div className="space-y-3 overflow-visible">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>4 Pilar Inti Fungsi Dasar &amp; Desain Modular</span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 text-purple-700 dark:text-purple-300 font-bold text-xs border border-purple-500/20">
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

                      <div className="pt-2 border-t border-border/60 flex items-center justify-between text-[11px] font-bold text-purple-700 dark:text-purple-400">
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

      {/* ─── BAGIAN B: BEDAH ANATOMI SINTAKS DEF / FUNCTION INTERAKTIF ────────── */}
      <div className="rounded-3xl border-2 border-purple-500/30 dark:border-purple-500/20 bg-card dark:bg-slate-950 p-5 md:p-7 shadow-xl dark:shadow-[0_20px_50px_rgba(0,0,0,0.85)] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border/70">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-700 dark:text-purple-300 font-mono text-xs font-bold border border-purple-500/20">
              <Cpu className="w-3.5 h-3.5" />
              <span>Anatomi Sintaks Prosedur (Tanpa Parameter &amp; Tanpa Return)</span>
            </div>
            <h3 className="text-lg md:text-xl font-black text-slate-950 dark:text-white">
              {!isFlipped
                ? 'Klik Tiap Bagian Sintaks untuk Membedah Struktur Deklarasi'
                : 'Contoh Utuh Pemanggilan Prosedur Python & JavaScript'}
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setIsFlipped((f) => !f)}
            className="px-3.5 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>{isFlipped ? 'Kembali ke Bedah Anatomi' : 'Lihat Contoh Kode Utuh'}</span>
          </button>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {!isFlipped ? (
            <motion.div
              key="anatomy-view"
              initial={{ rotateY: -90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: 90, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="space-y-5"
            >
              {/* Token Sintaks Interaktif */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-purple-300/60 dark:border-purple-800/60 space-y-2">
                  <div className="text-[11px] font-bold text-purple-800 dark:text-purple-300 uppercase">Python (`def`):</div>
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-border font-mono text-xs space-y-1.5">
                    <div className="flex flex-wrap items-center gap-1">
                      {ANATOMY_PARTS.slice(0, 3).map((part) => (
                        <button
                          type="button"
                          key={part.id}
                          onClick={() => setActivePart(part.id)}
                          className={`px-2 py-0.5 rounded-md font-black cursor-pointer transition-all ${
                            activePart === part.id
                              ? 'bg-purple-600 text-white ring-2 ring-purple-400'
                              : 'bg-purple-500/10 text-purple-800 dark:text-purple-300 hover:bg-purple-500/20'
                          }`}
                        >
                          {part.py}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setActivePart('body')}
                      className={`block w-full text-left px-2 py-1 rounded-md font-bold cursor-pointer transition-all ${
                        activePart === 'body'
                          ? 'bg-purple-600 text-white ring-2 ring-purple-400'
                          : 'bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-purple-500/15'
                      }`}
                    >
                      {ANATOMY_PARTS[3].py}
                    </button>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-amber-300/60 dark:border-amber-800/60 space-y-2">
                  <div className="text-[11px] font-bold text-amber-800 dark:text-amber-300 uppercase">JavaScript (`function`):</div>
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-border font-mono text-xs space-y-1.5">
                    <div className="flex flex-wrap items-center gap-1">
                      {ANATOMY_PARTS.slice(0, 3).map((part) => (
                        <button
                          type="button"
                          key={part.id}
                          onClick={() => setActivePart(part.id)}
                          className={`px-2 py-0.5 rounded-md font-black cursor-pointer transition-all ${
                            activePart === part.id
                              ? 'bg-amber-600 text-white ring-2 ring-amber-400'
                              : 'bg-amber-500/10 text-amber-800 dark:text-amber-300 hover:bg-amber-500/20'
                          }`}
                        >
                          {part.js}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setActivePart('body')}
                      className={`block w-full text-left px-2 py-1 rounded-md font-bold cursor-pointer transition-all ${
                        activePart === 'body'
                          ? 'bg-amber-600 text-white ring-2 ring-amber-400'
                          : 'bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-amber-500/15'
                      }`}
                    >
                      {ANATOMY_PARTS[3].js}
                    </button>
                    <div className="text-slate-500 pl-1">&#125;</div>
                  </div>
                </div>
              </div>

              {/* Penjelasan Bagian Terpilih */}
              <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-start gap-3">
                <ArrowRight className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0 mt-1" />
                <div className="space-y-1">
                  <div className="text-sm font-black text-purple-900 dark:text-purple-200">
                    {selectedAnatomy.title}
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-200 font-medium leading-relaxed">
                    {selectedAnatomy.desc}
                  </p>
                </div>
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
              <div className="rounded-2xl border border-purple-500/30 bg-slate-50 dark:bg-slate-900/70 overflow-hidden">
                <div className="px-4 py-2.5 bg-purple-500/10 border-b border-purple-500/20 flex items-center justify-between">
                  <span className="text-xs font-mono font-black text-purple-800 dark:text-purple-300">
                    Python (`def`)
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

              <div className="rounded-2xl border border-amber-500/30 bg-slate-50 dark:bg-slate-900/70 overflow-hidden">
                <div className="px-4 py-2.5 bg-amber-500/10 border-b border-amber-500/20 flex items-center justify-between">
                  <span className="text-xs font-mono font-black text-amber-800 dark:text-amber-300">
                    JavaScript (`function`)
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
