"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  RotateCw,
  RotateCcw,
  Code2,
  Cpu,
  SlidersHorizontal,
  Shield,
  ArrowUpRight,
  Copy,
  Check
} from 'lucide-react';

interface FunctionPillar {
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

const ANATOMY_ITEMS = [
  {
    id: 'params',
    py: 'def hitung_total(harga, diskon=0.1):',
    js: 'function hitungTotal(harga, diskon = 0.1) {',
    title: '1. Daftar Parameter Formal & Default',
    desc: 'harga wajib diisi saat memanggil, sedangkan diskon memiliki nilai default 0.1 jika pengirim tidak mencantumkannya.',
  },
  {
    id: 'local',
    py: '    potongan = harga * diskon',
    js: '    let potongan = harga * diskon;',
    title: '2. Variabel Lokal di Stack Frame',
    desc: 'potongan lahir di ruang memori terisolasi milik fungsi. Variabel di luar fungsi tidak bisa membaca potongan.',
  },
  {
    id: 'return',
    py: '    return harga - potongan',
    js: '    return harga - potongan;\n}',
    title: '3. Pernyataan return (Pintu Keluar Nilai)',
    desc: 'Menghentikan fungsi seketika lalu mengirimkan hasil perhitungan ke pemanggil (bukan sekadar mencetak ke layar).',
  },
  {
    id: 'capture',
    py: 'bayar = hitung_total(100000)',
    js: 'let bayar = hitungTotal(100000);',
    title: '4. Menangkap Return Value ke Variabel',
    desc: 'Karena return mengembalikan angka, hasil fungsi bisa disimpan ke variabel bayar untuk operasi matematika berikutnya.',
  },
];

export default function AnimatedAdvancedFunctionDefinition() {
  const [flippedPillars, setFlippedPillars] = useState<Record<number, boolean>>({});
  const [isCodeView, setIsCodeView] = useState(false);
  const [activeAnatomy, setActiveAnatomy] = useState<string>('params');
  const [copiedLang, setCopiedLang] = useState<'python' | 'javascript' | null>(null);

  const togglePillar = (id: number) => {
    setFlippedPillars((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const pythonRawCode = `def hitung_total(harga, diskon=0.1):
    potongan = harga * diskon
    return harga - potongan

# 1. Pakai default diskon = 0.1
bayar_1 = hitung_total(100000)

# 2. Kirim argumen lengkap + operasi lanjut
bayar_2 = hitung_total(harga=200000, diskon=0.25)
total_semua = bayar_1 + bayar_2
print("Total tagihan:", total_semua)`;

  const jsRawCode = `function hitungTotal(harga, diskon = 0.1) {
    let potongan = harga * diskon;
    return harga - potongan;
}

// 1. Pakai default diskon = 0.1
let bayar1 = hitungTotal(100000);

// 2. Kirim argumen lengkap + operasi lanjut
let bayar2 = hitungTotal(200000, 0.25);
let totalSemua = bayar1 + bayar2;
console.log("Total tagihan:", totalSemua);`;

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

  const pillars: FunctionPillar[] = [
    {
      id: 1,
      number: '1',
      name: 'Parameter vs Argumen',
      subtitle: 'Formal vs Aktual',
      icon: <SlidersHorizontal className="w-5 h-5 text-fuchsia-600 dark:text-fuchsia-400" />,
      borderColor: 'border-fuchsia-500/80 shadow-[0_0_25px_rgba(217,70,239,0.25)]',
      badgeColor: 'bg-fuchsia-500/15 text-fuchsia-800 dark:text-fuchsia-300 border-fuchsia-500/30',
      explanation: (
        <span>
          <strong className="text-fuchsia-700 dark:text-fuchsia-300 font-bold">Parameter Formal</strong> adalah variabel penerima di definisi (<code className="font-mono">def f(x):</code>), sedangkan <strong className="text-indigo-700 dark:text-indigo-300 font-bold">Argumen Aktual</strong> adalah nilai nyata saat dipanggil (<code className="font-mono">f(5)</code>).
        </span>
      ),
      highlight: 'Penerima vs Nilai Dikirim',
    },
    {
      id: 2,
      number: '2',
      name: '3 Cara Kirim Argumen',
      subtitle: 'Positional, Keyword, Default',
      icon: <Cpu className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
      borderColor: 'border-indigo-500/80 shadow-[0_0_25px_rgba(99,102,241,0.25)]',
      badgeColor: 'bg-indigo-500/15 text-indigo-800 dark:text-indigo-300 border-indigo-500/30',
      explanation: (
        <span>
          Kirim berurutan (<em>positional</em>), menyebut nama parameter di Python (<em>keyword:</em> <code className="font-mono">harga=500</code>), atau memakai nilai cadangan (<em>default:</em> <code className="font-mono">diskon=0.1</code>).
        </span>
      ),
      highlight: 'Default Selalu di Paling Kanan',
    },
    {
      id: 3,
      number: '3',
      name: 'Isolasi Scope Memori',
      subtitle: 'Lokal vs Global RAM',
      icon: <Shield className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
      borderColor: 'border-sky-500/80 shadow-[0_0_25px_rgba(14,165,233,0.25)]',
      badgeColor: 'bg-sky-500/15 text-sky-800 dark:text-sky-300 border-sky-500/30',
      explanation: (
        <span>
          Variabel di dalam fungsi bersifat <strong className="text-sky-700 dark:text-sky-300 font-bold">lokal</strong> dan musnah saat fungsi selesai. Mengubah nama yang sama di lokal (<em>shadowing</em>) tidak menimpa variabel global.
        </span>
      ),
      highlight: 'Aman di Stack Frame Terpisah',
    },
    {
      id: 4,
      number: '4',
      name: 'Return vs Print (Void)',
      subtitle: 'Nilai Balik Reusable',
      icon: <ArrowUpRight className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      borderColor: 'border-emerald-500/80 shadow-[0_0_25px_rgba(16,185,129,0.25)]',
      badgeColor: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/30',
      explanation: (
        <span>
          <code className="font-mono font-bold text-emerald-700 dark:text-emerald-300">return</code> menyerahkan hasil ke pemanggil untuk diproses lagi, sedangkan <code className="font-mono">print()</code> tanpa <code className="font-mono">return</code> hanya menghasilkan <code className="font-mono">None</code> / <code className="font-mono">undefined</code>.
        </span>
      ),
      highlight: 'return Mengembalikan Data Nyata',
    },
  ];

  const selectedItem = ANATOMY_ITEMS.find((item) => item.id === activeAnatomy) ?? ANATOMY_ITEMS[0];

  return (
    <div className="w-full my-6 space-y-8 overflow-visible">
      {/* ─── BAGIAN A: 4 KARTU PILAR KONSEP (2D FLIP & STRICT 1.2X ZOOM) ─────── */}
      <div className="space-y-3 overflow-visible">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-fuchsia-700 dark:text-fuchsia-400 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>4 Pilar Inti Fungsi Lanjutan (Parameter, Scope, &amp; Return)</span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-300 font-bold text-xs border border-fuchsia-500/20">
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

                      <div className="pt-2 border-t border-border/60 flex items-center justify-between text-[11px] font-bold text-fuchsia-700 dark:text-fuchsia-400">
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

      {/* ─── BAGIAN B: PEMBEDAHAN ANATOMI FUNGSI BERPARAMETER & RETURN ─────────── */}
      <div className="rounded-3xl border-2 border-fuchsia-500/30 dark:border-fuchsia-500/20 bg-card dark:bg-slate-950 p-5 md:p-7 shadow-xl dark:shadow-[0_20px_50px_rgba(0,0,0,0.85)] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border/70">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-300 font-mono text-xs font-bold border border-fuchsia-500/20">
              <Code2 className="w-3.5 h-3.5" />
              <span>Anatomi Sintaks Resmi: Parameter Masukan &amp; Nilai Balik return</span>
            </div>
            <h3 className="text-lg md:text-xl font-black text-slate-950 dark:text-white">
              {!isCodeView
                ? 'Klik Baris Anatomi untuk Membedah Tugas Parameter, Lokal, & Return'
                : 'Kode Utuh Siap Pakai: Python (def) vs JavaScript (function)'}
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setIsCodeView((v) => !v)}
            className="px-3.5 py-1.5 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>{isCodeView ? 'Lihat Bedah Anatomi' : 'Lihat Contoh Kode Lengkap'}</span>
          </button>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {!isCodeView ? (
            <motion.div
              key="anatomy"
              initial={{ rotateY: -90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: 90, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
            >
              {/* Blok Baris Interaktif Python & JS */}
              <div className="lg:col-span-7 space-y-2 font-mono text-xs">
                {ANATOMY_ITEMS.map((item) => {
                  const active = item.id === activeAnatomy;
                  return (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => setActiveAnatomy(item.id)}
                      className={`w-full text-left p-3.5 rounded-xl border-2 transition-all cursor-pointer grid grid-cols-1 sm:grid-cols-2 gap-2 ${
                        active
                          ? 'bg-fuchsia-600/12 border-fuchsia-500 shadow-sm ring-2 ring-fuchsia-400/30'
                          : 'bg-slate-50 dark:bg-slate-900/60 border-border hover:border-fuchsia-400/60'
                      }`}
                    >
                      <div>
                        <span className="text-[10px] font-bold text-indigo-700 dark:text-indigo-300 block mb-0.5">
                          Python
                        </span>
                        <span className="font-bold text-slate-900 dark:text-slate-100 whitespace-pre-wrap">
                          {item.py}
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-amber-700 dark:text-amber-300 block mb-0.5">
                          JavaScript
                        </span>
                        <span className="font-bold text-slate-900 dark:text-slate-100 whitespace-pre-wrap">
                          {item.js}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Kartu Keterangan Aktif */}
              <div className="lg:col-span-5 p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-fuchsia-500/30 space-y-3">
                <span className="px-2.5 py-0.5 rounded-full bg-fuchsia-500/15 text-fuchsia-800 dark:text-fuchsia-300 font-mono text-[10px] font-black border border-fuchsia-500/30">
                  PENJELASAN ELEMEN
                </span>
                <h4 className="text-base font-black text-slate-950 dark:text-white">
                  {selectedItem.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                  {selectedItem.desc}
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="full-code"
              initial={{ rotateY: 90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: -90, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <div className="rounded-2xl border border-indigo-500/30 bg-slate-50 dark:bg-slate-900/70 overflow-hidden">
                <div className="px-4 py-2.5 bg-indigo-500/10 border-b border-indigo-500/20 flex items-center justify-between">
                  <span className="text-xs font-mono font-black text-indigo-800 dark:text-indigo-300">
                    Python (def + parameter + return)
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
                    JavaScript (function + parameter + return)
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
