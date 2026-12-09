"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap,
  MousePointerClick,
  FileWarning,
  Boxes,
  Sparkles,
  BookOpen,
  Code2,
  AlertCircle,
  BookMarked,
  Layers,
  Info,
  RotateCcw,
  ArrowRight,
  RefreshCw,
  CheckCircle2
} from 'lucide-react';

type CurtainPhase = 'idle' | 'closing' | 'opening';

export default function ModularityVsMonolithCurtainDefinition() {
  const [showVisual, setShowVisual] = useState(false);
  const [curtainPhase, setCurtainPhase] = useState<CurtainPhase>('idle');
  const [langTab, setLangTab] = useState<'python' | 'javascript'>('python');

  // Visual comparison state: Changing header style across 3 places
  const [headerStyle, setHeaderStyle] = useState<'v1' | 'v2'>('v1');
  const [editedPartial, setEditedPartial] = useState<boolean>(false);

  const timersRef = useRef<NodeJS.Timeout[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const triggerCurtainToggle = () => {
    if (curtainPhase !== 'idle') return;
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];

    setCurtainPhase('closing');

    const t1 = setTimeout(() => {
      setShowVisual((prev) => !prev);
      setCurtainPhase('opening');
    }, 280);

    const t2 = setTimeout(() => {
      setCurtainPhase('idle');
    }, 820);

    timersRef.current.push(t1, t2);
  };

  const handleToggleStyle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (headerStyle === 'v1') {
      setHeaderStyle('v2');
      setEditedPartial(true);
    } else {
      setHeaderStyle('v1');
      setEditedPartial(false);
    }
  };

  const handleResetDemo = (e: React.MouseEvent) => {
    e.stopPropagation();
    setHeaderStyle('v1');
    setEditedPartial(false);
  };

  const titleV1 = '=== KOPERASI KAMPUS ===';
  const titleV2 = '★ MINI MARKET TI v2 ★';
  const activeTitle = headerStyle === 'v1' ? titleV1 : titleV2;
  const isCurtainVisible = curtainPhase !== 'idle';

  return (
    <div
      onClick={!showVisual ? triggerCurtainToggle : undefined}
      className={`relative rounded-3xl border-2 border-purple-500/35 dark:border-purple-500/30 bg-card dark:bg-slate-950 shadow-lg dark:shadow-[0_18px_45px_rgba(0,0,0,0.75)] overflow-hidden transition-all ${
        !showVisual ? 'cursor-pointer hover:border-purple-500/70 hover:shadow-xl' : ''
      }`}
    >
      {/* ─── ANIMASI TIRAI PANGGUNG KIRI & KANAN (SPLIT CURTAIN REVEAL) ──────── */}
      <AnimatePresence>
        {isCurtainVisible && (
          <div className="absolute inset-0 z-40 pointer-events-none flex overflow-hidden">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: curtainPhase === 'closing' ? '0%' : '-105%' }}
              transition={{ duration: curtainPhase === 'closing' ? 0.26 : 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="w-1/2 h-full relative bg-gradient-to-r from-purple-800 via-violet-800 to-purple-900 dark:from-purple-950 dark:via-violet-950 dark:to-slate-900 border-r-4 border-amber-400 shadow-2xl flex items-center justify-end pr-4"
            >
              <div className="absolute inset-0 opacity-25 bg-[repeating-linear-gradient(90deg,transparent,transparent_18px,rgba(255,255,255,0.2)_18px,rgba(255,255,255,0.2)_24px)]" />
              <span className="relative z-10 text-[11px] font-mono font-black tracking-widest text-amber-300 uppercase">
                MEMBUKA
              </span>
            </motion.div>

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: curtainPhase === 'closing' ? '0%' : '105%' }}
              transition={{ duration: curtainPhase === 'closing' ? 0.26 : 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="w-1/2 h-full relative bg-gradient-to-l from-purple-800 via-violet-800 to-purple-900 dark:from-purple-950 dark:via-violet-950 dark:to-slate-900 border-l-4 border-amber-400 shadow-2xl flex items-center justify-start pl-4"
            >
              <div className="absolute inset-0 opacity-25 bg-[repeating-linear-gradient(90deg,transparent,transparent_18px,rgba(255,255,255,0.2)_18px,rgba(255,255,255,0.2)_24px)]" />
              <span className="relative z-10 text-[11px] font-mono font-black tracking-widest text-amber-300 uppercase">
                VISUALISASI
              </span>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ─── HEADER BAR DEFINISI / VISUALISASI ───────────────────────────────── */}
      <div className="px-5 md:px-7 py-4 border-b border-border/70 bg-gradient-to-r from-purple-500/10 via-violet-500/5 to-transparent flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 text-purple-800 dark:text-purple-300 text-xs font-extrabold uppercase tracking-wider border border-purple-500/30">
          <GraduationCap className="w-4 h-4" />
          <span>Definisi Akademis &amp; Komparasi Modularitas</span>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            triggerCurtainToggle();
          }}
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-xs active:scale-95 ${
            showVisual
              ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/40 hover:bg-amber-500/25'
              : 'bg-purple-600 hover:bg-purple-700 text-white animate-pulse hover:animate-none'
          }`}
        >
          {showVisual ? (
            <>
              <BookOpen className="w-3.5 h-3.5" />
              <span>Tutup Tirai (Kembali ke Definisi)</span>
            </>
          ) : (
            <>
              <MousePointerClick className="w-3.5 h-3.5" />
              <span>Klik untuk Buka Tirai Visualisasi</span>
            </>
          )}
        </button>
      </div>

      {/* ─── KONTEN BERGANTI DI BALIK TIRAI ───────────────────────────────────── */}
      <div className="p-5 md:p-7">
        {!showVisual ? (
          /* ══════════════════════════════════════════════════════════════════ */
          /* SISI 1: LITERATUR AKADEMIS, SINTESIS DEFINISI, & KOMPARASI 3-ARAH */
          /* ══════════════════════════════════════════════════════════════════ */
          <div className="space-y-5">
            {/* Bagian A: Landasan Referensi Literatur Akademis */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Referensi 1: Top-Down Design & Divide and Conquer */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-purple-300/70 dark:border-purple-800/70 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-black text-purple-800 dark:text-purple-300">
                    <BookMarked className="w-4 h-4" />
                    <span>Top-Down &amp; Stepwise Refinement</span>
                  </span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-purple-500/15 text-purple-800 dark:text-purple-300">
                    Wirth &amp; Deitel
                  </span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                  <strong>Niklaus Wirth</strong> (<em>Program Development by Stepwise Refinement</em>, 1971) &amp;{' '}
                  <strong>Paul &amp; Harvey Deitel</strong> (<em>How to Program</em>, pendekatan <em>Divide and Conquer</em>) mendefinisikan desain{' '}
                  <em>Top-Down</em> sebagai pemecahan bertahap satu masalah besar menjadi sub-tugas kecil yang mandiri, rapi, dan dapat digunakan ulang (<em>reusable</em>).
                </p>
              </div>

              {/* Referensi 2: Subprogram & Procedure vs Function */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-indigo-300/70 dark:border-indigo-800/70 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-black text-indigo-800 dark:text-indigo-300">
                    <Layers className="w-4 h-4" />
                    <span>Definisi Prosedur &amp; Sub-Program</span>
                  </span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-800 dark:text-indigo-300">
                    Sebesta &amp; Python 3
                  </span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                  Merujuk <strong>Robert W. Sebesta</strong> (<em>Concepts of Programming Languages</em>, Bab 9: <em>Subprograms</em>), sub-program adalah sarana{' '}
                  <strong>abstraksi proses</strong>: <strong>Procedure</strong> menjalankan sekumpulan perintah tanpa mengembalikan nilai balik secara eksplisit, diimplementasikan melalui pernyataan <code className="font-mono font-bold">def</code> pada <strong>Python 3 Docs</strong> dan <code className="font-mono font-bold">function</code> di JavaScript.
                </p>
              </div>
            </div>

            {/* Bagian B: Sintesis Definisi Akademis & Penekanan Kata Kunci Anti-Wrap */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border-l-4 border-purple-500 space-y-3.5">
              <p className="text-sm md:text-base text-slate-800 dark:text-slate-100 leading-loose font-medium">
                Secara akademis,{' '}
                <strong className="inline-block whitespace-nowrap px-2 py-0.5 mx-0.5 rounded-md bg-purple-500/15 text-purple-800 dark:text-purple-300 font-black border border-purple-500/30">
                  Fungsi Dasar / Prosedur
                </strong>{' '}
                adalah{' '}
                <strong className="inline-block whitespace-nowrap px-2 py-0.5 mx-0.5 rounded-md bg-indigo-500/15 text-indigo-800 dark:text-indigo-300 font-black border border-indigo-500/30">
                  sub-program mandiri
                </strong>{' '}
                yang membungkus sekumpulan instruksi terstruktur di bawah satu nama pengenal bermakna untuk menegakkan{' '}
                <strong className="inline-block whitespace-nowrap px-2 py-0.5 mx-0.5 rounded-md bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 font-black border border-emerald-500/30">
                  prinsip DRY
                </strong>{' '}
                (<em>Don&apos;t Repeat Yourself</em>) melalui mekanisme alur kendali{' '}
                <strong className="inline-block whitespace-nowrap px-2 py-0.5 mx-0.5 rounded-md bg-amber-500/15 text-amber-800 dark:text-amber-300 font-black border border-amber-500/30">
                  Call-and-Return
                </strong>
                .
              </p>

              {/* Klarifikasi Aturan Mutlak Bab 13: Tanpa Parameter & Tanpa Return */}
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-2.5 text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div>
                    <strong>Batasan Fokus Pertemuan 13 (Fondasi Murni):</strong> Pada bab ini, seluruh fungsi dasar/prosedur dibuat{' '}
                    <strong className="inline-block whitespace-nowrap px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-800 dark:text-rose-300 font-black">
                      tanpa parameter
                    </strong>{' '}
                    (tanda kurung <code className="font-mono font-bold">()</code> kosong) dan{' '}
                    <strong className="inline-block whitespace-nowrap px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-800 dark:text-rose-300 font-black">
                      tanpa return value
                    </strong>
                    . Tujuannya agar Anda menguasai seni memecah masalah (*Top-Down*) dan alur lompat pemanggilan (*Call-and-Return*) terlebih dahulu sebelum masuk ke pengiriman data (*Parameter &amp; Return*) di Pertemuan 14.
                  </div>
                </div>
              </div>
            </div>

            {/* Bagian C: Matriks Ringkas 3-Arah (Monolitik vs Prosedur Bab 13 vs Fungsi Lanjutan Bab 14) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs">
              <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/25 border border-rose-300 dark:border-rose-800/60 flex items-start gap-3">
                <div className="p-2 rounded-xl bg-rose-500/15 text-rose-700 dark:text-rose-300 shrink-0">
                  <FileWarning className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="font-black text-rose-900 dark:text-rose-200">
                    Kode Monolitik (Anti-Pola)
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                    Semua instruksi ditumpuk rata dari atas ke bawah dengan <em>copy-paste</em> berulang. Sulit dibaca dan rawan inkonsistensi.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/25 border border-purple-300 dark:border-purple-800/60 flex items-start gap-3">
                <div className="p-2 rounded-xl bg-purple-500/15 text-purple-700 dark:text-purple-300 shrink-0">
                  <Boxes className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="font-black text-purple-900 dark:text-purple-200">
                    Prosedur Dasar (Bab 13 Ini)
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                    <strong>Tanpa Parameter &amp; Tanpa Return.</strong> Membungkus blok tugas berulang menjadi <code className="font-mono">def tugas():</code>.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 flex items-start gap-3 opacity-85">
                <div className="p-2 rounded-xl bg-slate-500/15 text-slate-700 dark:text-slate-300 shrink-0">
                  <Layers className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="font-black text-slate-900 dark:text-slate-200">
                    Fungsi Lanjutan (Bab 14 Nanti)
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                    Menerima masukan parameter <code className="font-mono">(x, y)</code> dan mengirim balik nilai via <code className="font-mono">return</code>.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-1.5 text-xs font-bold text-purple-700 dark:text-purple-400">
              <span>Klik area definisi ini untuk membuka tirai visualisasi Monolitik vs Modular DRY</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        ) : (
          /* ══════════════════════════════════════════════════════════════════ */
          /* SISI 2: VISUALISASI MONOLITIK (COPY-PASTE) VS MODULAR DRY         */
          /* ══════════════════════════════════════════════════════════════════ */
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            onClick={(e) => e.stopPropagation()}
            className="space-y-6"
          >
            {/* Toolbar Atas Visualisasi */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-0.5">
                <div className="text-xs font-mono font-bold text-purple-700 dark:text-purple-400 uppercase flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>Simulasi Dampak Perubahan: Kode Monolitik vs Modular DRY</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                  Uji apa yang terjadi saat judul header toko harus diubah di 3 bagian program sekaligus!
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleToggleStyle}
                  className="px-3.5 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>{headerStyle === 'v1' ? 'Ubah Judul Header ke v2' : 'Kembalikan ke v1'}</span>
                </button>

                <div className="flex p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLangTab('python');
                    }}
                    className={`px-3 py-1 rounded-lg cursor-pointer ${
                      langTab === 'python' ? 'bg-purple-600 text-white' : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Python
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLangTab('javascript');
                    }}
                    className={`px-3 py-1 rounded-lg cursor-pointer ${
                      langTab === 'javascript' ? 'bg-amber-600 text-white' : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    JavaScript
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleResetDemo}
                  className="p-2 rounded-xl border border-border bg-secondary/60 hover:bg-secondary text-slate-700 dark:text-slate-300 cursor-pointer"
                  title="Reset"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Grid Komparasi 2 Kolom */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* KIRI: Monolitik */}
              <div className="p-5 rounded-2xl bg-rose-50/70 dark:bg-rose-950/20 border-2 border-rose-400/50 space-y-3 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-black text-rose-800 dark:text-rose-300">
                      <FileWarning className="w-4 h-4" />
                      <span>Pendekatan Monolitik (Copy-Paste 3x)</span>
                    </span>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-rose-500/15 text-rose-800 dark:text-rose-300">
                      Basah / Duplikat (WET)
                    </span>
                  </div>

                  <pre className="p-3.5 rounded-xl bg-white dark:bg-slate-950 border border-rose-200 dark:border-rose-900 font-mono text-[11px] text-slate-900 dark:text-slate-100 overflow-x-auto leading-relaxed">
{langTab === 'python'
  ? `# Lokasi 1 (Menu Awal)\nprint("${activeTitle}")\nprint("------------------------")\n# ... kode menu ...\n\n# Lokasi 2 (Cetak Struk)\nprint("${activeTitle}")\nprint("------------------------")\n# ... kode struk ...\n\n# Lokasi 3 (Laporan Akhir — lupa diedit!)\nprint("${editedPartial ? titleV1 : titleV1}")\nprint("------------------------")`
  : `// Lokasi 1 (Menu Awal)\nconsole.log("${activeTitle}");\nconsole.log("------------------------");\n\n// Lokasi 2 (Cetak Struk)\nconsole.log("${activeTitle}");\nconsole.log("------------------------");\n\n// Lokasi 3 (Laporan Akhir — lupa diedit!)\nconsole.log("${titleV1}");\nconsole.log("------------------------");`}
                  </pre>
                </div>

                <div className="flex items-start gap-1.5 text-[11px] text-rose-900 dark:text-rose-200 font-semibold">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                  <span>
                    {editedPartial
                      ? 'Bahaya Inkonsistensi! Saat mengubah ke v2, Lokasi 3 terlewat diedit sehingga judul program tampil belang!'
                      : 'Kode berulang 3 kali! Perubahan kecil memaksa Anda menyunting baris demi baris di seluruh file.'}
                  </span>
                </div>
              </div>

              {/* KANAN: Modular DRY (Bab 13) */}
              <div className="p-5 rounded-2xl bg-purple-50/70 dark:bg-purple-950/20 border-2 border-purple-400/50 space-y-3 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-black text-purple-800 dark:text-purple-300">
                      <Boxes className="w-4 h-4" />
                      <span>Pendekatan Modular DRY (1 Prosedur)</span>
                    </span>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-800 dark:text-emerald-300">
                      Single Source of Truth
                    </span>
                  </div>

                  <pre className="p-3.5 rounded-xl bg-white dark:bg-slate-950 border border-purple-200 dark:border-purple-900 font-mono text-[11px] text-slate-900 dark:text-slate-100 overflow-x-auto leading-relaxed">
{langTab === 'python'
  ? `# 1. DEFINISI SEKALI (Tanpa Parameter & Return)\ndef tampil_header():\n    print("${activeTitle}")\n    print("------------------------")\n\n# 2. PANGGIL BERKALI-KALI (Otomatis Konsisten!)\ntampil_header()   # Lokasi 1\ntampil_header()   # Lokasi 2\ntampil_header()   # Lokasi 3`
  : `// 1. DEFINISI SEKALI (Tanpa Parameter & Return)\nfunction tampilHeader() {\n    console.log("${activeTitle}");\n    console.log("------------------------");\n}\n\n// 2. PANGGIL BERKALI-KALI (Otomatis Konsisten!)\ntampilHeader();   // Lokasi 1\ntampilHeader();   // Lokasi 2\ntampilHeader();   // Lokasi 3`}
                  </pre>
                </div>

                <div className="flex items-start gap-1.5 text-[11px] text-emerald-900 dark:text-emerald-200 font-semibold">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                  <span>
                    <Code2 className="w-3.5 h-3.5 inline mr-1" />
                    Ubah di 1 titik definisi saja, seluruh 3 pemanggilan otomatis seragam dan ringkas!
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
