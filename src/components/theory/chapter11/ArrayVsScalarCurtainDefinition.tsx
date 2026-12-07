"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap,
  MousePointerClick,
  Box,
  Boxes,
  ArrowRight,
  RotateCcw,
  Plus,
  RefreshCw,
  Sparkles,
  BookOpen,
  Code2,
  AlertCircle,
  BookMarked,
  Layers,
  Info
} from 'lucide-react';

type CurtainPhase = 'idle' | 'closing' | 'opening';
type CollectionMode = 'homogen' | 'heterogen';

interface BoxItem {
  display: string;
  pyType: string;
  jsType: string;
  badgeClass: string;
}

const HOMOGEN_INITIAL: BoxItem[] = [
  {
    display: '85',
    pyType: 'int',
    jsType: 'number',
    badgeClass: 'bg-sky-500/15 text-sky-800 dark:text-sky-300 border-sky-500/30',
  },
  {
    display: '12',
    pyType: 'int',
    jsType: 'number',
    badgeClass: 'bg-sky-500/15 text-sky-800 dark:text-sky-300 border-sky-500/30',
  },
  {
    display: '99',
    pyType: 'int',
    jsType: 'number',
    badgeClass: 'bg-sky-500/15 text-sky-800 dark:text-sky-300 border-sky-500/30',
  },
  {
    display: '40',
    pyType: 'int',
    jsType: 'number',
    badgeClass: 'bg-sky-500/15 text-sky-800 dark:text-sky-300 border-sky-500/30',
  },
];

const HOMOGEN_EXTRA: BoxItem[] = [
  {
    display: '7',
    pyType: 'int',
    jsType: 'number',
    badgeClass: 'bg-sky-500/15 text-sky-800 dark:text-sky-300 border-sky-500/30',
  },
  {
    display: '64',
    pyType: 'int',
    jsType: 'number',
    badgeClass: 'bg-sky-500/15 text-sky-800 dark:text-sky-300 border-sky-500/30',
  },
];

const HETEROGEN_INITIAL: BoxItem[] = [
  {
    display: '"Andi"',
    pyType: 'str',
    jsType: 'string',
    badgeClass: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/30',
  },
  {
    display: '20',
    pyType: 'int',
    jsType: 'number',
    badgeClass: 'bg-sky-500/15 text-sky-800 dark:text-sky-300 border-sky-500/30',
  },
  {
    display: '3.85',
    pyType: 'float',
    jsType: 'number',
    badgeClass: 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30',
  },
  {
    display: 'True',
    pyType: 'bool',
    jsType: 'boolean',
    badgeClass: 'bg-purple-500/15 text-purple-800 dark:text-purple-300 border-purple-500/30',
  },
];

const HETEROGEN_EXTRA: BoxItem[] = [
  {
    display: '"TI-A"',
    pyType: 'str',
    jsType: 'string',
    badgeClass: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/30',
  },
  {
    display: '4',
    pyType: 'int',
    jsType: 'number',
    badgeClass: 'bg-sky-500/15 text-sky-800 dark:text-sky-300 border-sky-500/30',
  },
];

export default function ArrayVsScalarCurtainDefinition() {
  const [showVisual, setShowVisual] = useState(false);
  const [curtainPhase, setCurtainPhase] = useState<CurtainPhase>('idle');
  const [langTab, setLangTab] = useState<'python' | 'javascript'>('python');

  // State interaktif sisi visualisasi (Skalar vs Majemuk)
  const [scalarType, setScalarType] = useState<'int' | 'float'>('int');
  const [scalarValue, setScalarValue] = useState<string>('85');
  const [scalarEvicted, setScalarEvicted] = useState<string | null>(null);

  const [collectionMode, setCollectionMode] = useState<CollectionMode>('homogen');
  const [homogenBoxes, setHomogenBoxes] = useState<BoxItem[]>(HOMOGEN_INITIAL);
  const [heterogenBoxes, setHeterogenBoxes] = useState<BoxItem[]>(HETEROGEN_INITIAL);
  const [selectedListIdx, setSelectedListIdx] = useState<number>(1);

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

  const handleScalarTypeSwitch = (nextType: 'int' | 'float', e: React.MouseEvent) => {
    e.stopPropagation();
    setScalarType(nextType);
    setScalarEvicted(null);
    setScalarValue(nextType === 'int' ? '85' : '3.75');
  };

  const handleOverwriteScalar = (e: React.MouseEvent) => {
    e.stopPropagation();
    setScalarEvicted(scalarValue);
    if (scalarType === 'int') {
      setScalarValue((prev) => (prev === '85' ? '12' : '85'));
    } else {
      setScalarValue((prev) => (prev === '3.75' ? '3.92' : '3.75'));
    }
  };

  const handleCollectionSwitch = (mode: CollectionMode, e: React.MouseEvent) => {
    e.stopPropagation();
    setCollectionMode(mode);
    setSelectedListIdx(0);
  };

  const activeBoxes = collectionMode === 'homogen' ? homogenBoxes : heterogenBoxes;

  const handleAppendBox = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (collectionMode === 'homogen') {
      if (homogenBoxes.length >= 6) {
        setHomogenBoxes(HOMOGEN_INITIAL);
        setSelectedListIdx(1);
        return;
      }
      const nextItem = HOMOGEN_EXTRA[(homogenBoxes.length - 4) % HOMOGEN_EXTRA.length];
      const next = [...homogenBoxes, nextItem];
      setHomogenBoxes(next);
      setSelectedListIdx(next.length - 1);
    } else {
      if (heterogenBoxes.length >= 6) {
        setHeterogenBoxes(HETEROGEN_INITIAL);
        setSelectedListIdx(0);
        return;
      }
      const nextItem = HETEROGEN_EXTRA[(heterogenBoxes.length - 4) % HETEROGEN_EXTRA.length];
      const next = [...heterogenBoxes, nextItem];
      setHeterogenBoxes(next);
      setSelectedListIdx(next.length - 1);
    }
  };

  const handleResetDemo = (e: React.MouseEvent) => {
    e.stopPropagation();
    setScalarType('int');
    setScalarValue('85');
    setScalarEvicted(null);
    setHomogenBoxes(HOMOGEN_INITIAL);
    setHeterogenBoxes(HETEROGEN_INITIAL);
    setSelectedListIdx(1);
  };

  const formatBoxDisplayForLang = (item: BoxItem) => {
    if (langTab === 'javascript' && item.display === 'True') return 'true';
    return item.display;
  };

  const activeVarName =
    collectionMode === 'homogen'
      ? langTab === 'python'
        ? 'daftar_nilai'
        : 'daftarNilai'
      : langTab === 'python'
      ? 'profil_mhs'
      : 'profilMhs';

  const selectedBox = activeBoxes[selectedListIdx] ?? activeBoxes[0];
  const isCurtainVisible = curtainPhase !== 'idle';

  return (
    <div
      onClick={!showVisual ? triggerCurtainToggle : undefined}
      className={`relative rounded-3xl border-2 border-sky-500/35 dark:border-sky-500/30 bg-card dark:bg-slate-950 shadow-lg dark:shadow-[0_18px_45px_rgba(0,0,0,0.75)] overflow-hidden transition-all ${
        !showVisual ? 'cursor-pointer hover:border-sky-500/70 hover:shadow-xl' : ''
      }`}
    >
      {/* ─── ANIMASI TIRAI PANGGUNG KIRI & KANAN (SPLIT CURTAIN REVEAL) ──────── */}
      <AnimatePresence>
        {isCurtainVisible && (
          <div className="absolute inset-0 z-40 pointer-events-none flex overflow-hidden">
            {/* Tirai Kiri */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: curtainPhase === 'closing' ? '0%' : '-105%' }}
              transition={{ duration: curtainPhase === 'closing' ? 0.26 : 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="w-1/2 h-full relative bg-gradient-to-r from-sky-800 via-indigo-800 to-sky-900 dark:from-sky-950 dark:via-indigo-950 dark:to-slate-900 border-r-4 border-amber-400 shadow-2xl flex items-center justify-end pr-4"
            >
              <div className="absolute inset-0 opacity-25 bg-[repeating-linear-gradient(90deg,transparent,transparent_18px,rgba(255,255,255,0.2)_18px,rgba(255,255,255,0.2)_24px)]" />
              <span className="relative z-10 text-[11px] font-mono font-black tracking-widest text-amber-300 uppercase">
                MEMBUKA
              </span>
            </motion.div>

            {/* Tirai Kanan */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: curtainPhase === 'closing' ? '0%' : '105%' }}
              transition={{ duration: curtainPhase === 'closing' ? 0.26 : 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="w-1/2 h-full relative bg-gradient-to-l from-sky-800 via-indigo-800 to-sky-900 dark:from-sky-950 dark:via-indigo-950 dark:to-slate-900 border-l-4 border-amber-400 shadow-2xl flex items-center justify-start pl-4"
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
      <div className="px-5 md:px-7 py-4 border-b border-border/70 bg-gradient-to-r from-sky-500/10 via-indigo-500/5 to-transparent flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/15 text-sky-800 dark:text-sky-300 text-xs font-extrabold uppercase tracking-wider border border-sky-500/30">
          <GraduationCap className="w-4 h-4" />
          <span>Definisi Akademis &amp; Komparasi Memori</span>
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
              : 'bg-sky-600 hover:bg-sky-700 text-white animate-pulse hover:animate-none'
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
          /* SISI 1: REFERENSI BUKU TEKS, SINTESIS DEFINISI, & KOMPARASI       */
          /* ══════════════════════════════════════════════════════════════════ */
          <div className="space-y-5">
            {/* Bagian A: Landasan Referensi Literatur Akademis */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Referensi 1: Array Klasik */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-sky-300/70 dark:border-sky-800/70 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-black text-sky-800 dark:text-sky-300">
                    <BookMarked className="w-4 h-4" />
                    <span>Definisi Array Klasik</span>
                  </span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-sky-500/15 text-sky-800 dark:text-sky-300">
                    Homogen &amp; Kontigu
                  </span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                  <em>&ldquo;A group of contiguous memory locations that all have the same name and the same type&rdquo;</em>{' '}
                  — <strong>Deitel &amp; Deitel</strong> (<em>How to Program</em>), serta{' '}
                  <em>&ldquo;a homogeneous aggregate of data elements... identified by its position&rdquo;</em>{' '}
                  — <strong>Robert W. Sebesta</strong> (<em>Concepts of Programming Languages</em>) &amp;{' '}
                  <strong>CLRS</strong> (<em>Introduction to Algorithms</em>, Bab 10 §10.1).
                </p>
              </div>

              {/* Referensi 2: Python List & JS Array */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-indigo-300/70 dark:border-indigo-800/70 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-black text-indigo-800 dark:text-indigo-300">
                    <Layers className="w-4 h-4" />
                    <span>Definisi Python <code className="font-mono">list</code></span>
                  </span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-800 dark:text-indigo-300">
                    Heterogen &amp; Dinamis
                  </span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                  Diimplementasikan sebagai <em>dynamic referential array</em> (<strong>Goodrich, Tamassia, &amp; Goldwasser</strong>,{' '}
                  <em>Data Structures and Algorithms in Python</em>) &amp; <em>mutable sequence</em> (<strong>Python 3 Official Docs</strong>):
                  sel memorinya menyimpan referensi/alamat objek sehingga <strong>mampu menampung tipe data campuran (heterogen)</strong> dan ukurannya dinamis.
                </p>
              </div>
            </div>

            {/* Bagian B: Sintesis Definisi Akademis & Penekanan Kata Kunci */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border-l-4 border-sky-500 space-y-3.5">
              <p className="text-sm md:text-base text-slate-800 dark:text-slate-100 leading-loose font-medium">
                Secara akademis,{' '}
                <strong className="inline-block whitespace-nowrap px-2 py-0.5 mx-0.5 rounded-md bg-sky-500/15 text-sky-800 dark:text-sky-300 font-black border border-sky-500/30">
                  Array / List
                </strong>{' '}
                adalah{' '}
                <strong className="inline-block whitespace-nowrap px-2 py-0.5 mx-0.5 rounded-md bg-indigo-500/15 text-indigo-800 dark:text-indigo-300 font-black border border-indigo-500/30">
                  struktur data majemuk
                </strong>{' '}
                yang menghimpun sekumpulan elemen secara{' '}
                <strong className="text-slate-950 dark:text-white font-black underline decoration-sky-500/70 decoration-2 underline-offset-4">
                  berposisi berurutan di memori RAM
                </strong>{' '}
                di bawah{' '}
                <strong className="inline-block whitespace-nowrap px-2 py-0.5 mx-0.5 rounded-md bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 font-black border border-emerald-500/30">
                  satu variabel tunggal
                </strong>
                , di mana setiap elemen diakses langsung melalui alamat posisi bernama{' '}
                <strong className="inline-block whitespace-nowrap px-2 py-0.5 mx-0.5 rounded-md bg-amber-500/15 text-amber-800 dark:text-amber-300 font-black border border-amber-500/30">
                  indeks (0 s.d. n - 1)
                </strong>
                .
              </p>

              {/* Klarifikasi Pedagogis: Posisi Berurutan vs Sorting, dan Homogen vs Heterogen */}
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-2.5 text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div>
                    <strong>Catatan Penting Terminologi &ldquo;Berurutan&rdquo;:</strong> Yang berurutan adalah{' '}
                    <strong className="text-amber-800 dark:text-amber-300">posisi/alamat indeksnya</strong> (indeks 0, 1, 2, dst.),{' '}
                    <strong>bukan berarti nilai datanya harus urut besar-ke-kecil</strong> (<em>sorted</em>). Nilainya bebas acak seperti{' '}
                    <code className="font-mono font-bold text-slate-900 dark:text-white">[85, 12, 99, 40]</code>.
                  </div>
                  <div>
                    <strong>Perbedaan Mendasar Tipe Elemen:</strong> <strong>Array klasik</strong> (C/Java/NumPy) mensyaratkan elemen bertipe{' '}
                    <strong className="text-sky-800 dark:text-sky-300">homogen (sejenis)</strong>, sedangkan{' '}
                    <strong>Python <code className="font-mono">list</code> &amp; JS <code className="font-mono">Array</code></strong> bersifat{' '}
                    <strong className="text-indigo-800 dark:text-indigo-300">heterogen</strong> (boleh mencampur <code className="font-mono">str</code>,{' '}
                    <code className="font-mono">int</code>, <code className="font-mono">float</code>, <code className="font-mono">bool</code>).
                  </div>
                </div>
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                Berbeda dengan{' '}
                <strong className="inline-block whitespace-nowrap px-2 py-0.5 mx-0.5 rounded-md bg-rose-500/15 text-rose-800 dark:text-rose-300 font-bold border border-rose-500/30">
                  tipe data sederhana
                </strong>{' '}
                (seperti <code className="font-mono font-bold text-rose-700 dark:text-rose-300">integer</code> atau{' '}
                <code className="font-mono font-bold text-rose-700 dark:text-rose-300">float</code>) yang bersifat{' '}
                <strong>skalar</strong> (1 nama variabel = tepat 1 kotak memori, mengisi nilai baru akan menimpa nilai lama), struktur majemuk memesan{' '}
                <strong className="text-slate-950 dark:text-white font-extrabold">banyak kotak memori berindeks sekaligus</strong>{' '}
                di bawah satu nama pengenal.
              </p>
            </div>

            {/* Bagian C: Matriks Ringkas 3-Arah (Skalar vs Array Homogen vs Python List Heterogen) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs">
              <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/25 border border-rose-300 dark:border-rose-800/60 flex items-start gap-3">
                <div className="p-2 rounded-xl bg-rose-500/15 text-rose-700 dark:text-rose-300 shrink-0">
                  <Box className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="font-black text-rose-900 dark:text-rose-200">
                    Tipe Sederhana (int / float)
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                    <strong>1 Variabel = 1 Kotak.</strong> Nilai bersifat tunggal/skalar dan tertimpa saat diubah.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/25 border border-sky-300 dark:border-sky-800/60 flex items-start gap-3">
                <div className="p-2 rounded-xl bg-sky-500/15 text-sky-700 dark:text-sky-300 shrink-0">
                  <Boxes className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="font-black text-sky-900 dark:text-sky-200">
                    Array Klasik (Homogen)
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                    <strong>1 Variabel = Banyak Kotak Sejenis.</strong> Semua elemen bertipe sama; isi nilainya bebas acak.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/25 border border-indigo-300 dark:border-indigo-800/60 flex items-start gap-3">
                <div className="p-2 rounded-xl bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 shrink-0">
                  <Layers className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="font-black text-indigo-900 dark:text-indigo-200">
                    Python List (Heterogen)
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                    <strong>1 Variabel = Banyak Kotak Campuran.</strong> Dapat menyimpan teks, angka, &amp; boolean sekaligus.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-1.5 text-xs font-bold text-sky-700 dark:text-sky-400">
              <span>Klik area definisi ini untuk membuka tirai visualisasi kotak memori RAM</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        ) : (
          /* ══════════════════════════════════════════════════════════════════ */
          /* SISI 2: VISUALISASI KOTAK MEMORI (1 KOTAK VS HOMOGEN/HETEROGEN)   */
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
                <div className="text-xs font-mono font-bold text-sky-700 dark:text-sky-400 uppercase flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>Visualisasi Anatomi Memori RAM: Skalar vs Majemuk</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                  Bandingkan 1 kotak skalar dengan deretan kotak berindeks (mode Array Homogen vs Python List Heterogen).
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLangTab('python');
                    }}
                    className={`px-3 py-1 rounded-lg cursor-pointer transition-all ${
                      langTab === 'python' ? 'bg-sky-600 text-white' : 'text-slate-600 dark:text-slate-400'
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
                    className={`px-3 py-1 rounded-lg cursor-pointer transition-all ${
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
                  title="Reset Simulasi"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Grid Komparasi 2 Kolom: 1 Kotak Tunggal vs Banyak Kotak */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* ─── KIRI (5 KOLOM): TIPE DATA SEDERHANA (1 NAMA -> 1 KOTAK) ─── */}
              <div className="lg:col-span-5 p-5 rounded-2xl bg-rose-50/70 dark:bg-rose-950/20 border-2 border-rose-400/50 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-black text-rose-800 dark:text-rose-300">
                      <Box className="w-4 h-4" />
                      <span>Tipe Data Sederhana (Skalar)</span>
                    </span>
                    <div className="flex p-0.5 rounded-lg bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-800 text-[10px] font-mono font-bold">
                      <button
                        type="button"
                        onClick={(e) => handleScalarTypeSwitch('int', e)}
                        className={`px-2 py-0.5 rounded cursor-pointer ${
                          scalarType === 'int' ? 'bg-rose-600 text-white' : 'text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        integer
                      </button>
                      <button
                        type="button"
                        onClick={(e) => handleScalarTypeSwitch('float', e)}
                        className={`px-2 py-0.5 rounded cursor-pointer ${
                          scalarType === 'float' ? 'bg-rose-600 text-white' : 'text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        float
                      </button>
                    </div>
                  </div>

                  {/* Visualisasi 1 Nama Variabel -> 1 Kotak Tunggal */}
                  <div className="p-4 rounded-xl bg-white dark:bg-slate-950 border border-rose-200 dark:border-rose-900/70 flex flex-col items-center justify-center gap-3 min-h-[188px] relative">
                    <div className="px-3 py-1 rounded-lg bg-rose-500/15 border border-rose-500/40 font-mono text-xs font-black text-rose-900 dark:text-rose-200">
                      {scalarType === 'int'
                        ? langTab === 'python'
                          ? 'skor_ujian'
                          : 'skorUjian'
                        : langTab === 'python'
                        ? 'ipk_mhs'
                        : 'ipkMhs'}
                      <span className="ml-1.5 text-[10px] font-semibold text-rose-700 dark:text-rose-400">
                        ({scalarType})
                      </span>
                    </div>

                    <div className="h-4 w-0.5 bg-rose-500 relative">
                      <div className="w-2 h-2 border-r-2 border-b-2 border-rose-500 rotate-45 absolute -bottom-0.5 -left-[3px]" />
                    </div>

                    {/* HANYA 1 KOTAK MEMORI */}
                    <div className="flex items-center gap-3">
                      <motion.div
                        key={scalarValue}
                        initial={{ scale: 0.85, opacity: 0.4 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                        className="w-28 h-22 rounded-2xl border-2 border-rose-500 bg-rose-500/10 flex flex-col items-center justify-center shadow-md px-2"
                      >
                        <span className="text-[10px] font-mono text-rose-700 dark:text-rose-400 font-bold">
                          Alamat 0x10A0
                        </span>
                        <span className="text-2xl font-black font-mono text-slate-950 dark:text-white">
                          {scalarValue}
                        </span>
                        <span className="text-[9px] font-mono font-bold px-1.5 rounded bg-rose-500/15 text-rose-800 dark:text-rose-300">
                          {langTab === 'python' ? scalarType : 'number'}
                        </span>
                      </motion.div>

                      {scalarEvicted && (
                        <motion.div
                          initial={{ x: -10, opacity: 1 }}
                          animate={{ x: 12, opacity: 0.75 }}
                          className="text-[11px] font-mono text-rose-700 dark:text-rose-300 bg-rose-500/10 px-2.5 py-1.5 rounded-lg border border-dashed border-rose-400"
                        >
                          <div className="font-bold line-through">{scalarEvicted}</div>
                          <div className="text-[9px]">Tertimpa!</div>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={handleOverwriteScalar}
                    className="w-full py-2 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>
                      Isi Nilai Baru ({scalarType === 'int' ? (scalarValue === '85' ? '12' : '85') : scalarValue === '3.75' ? '3.92' : '3.75'})
                    </span>
                  </button>

                  <pre className="p-2.5 rounded-xl bg-white dark:bg-slate-950 border border-rose-200 dark:border-rose-900 font-mono text-[11px] text-slate-900 dark:text-slate-100 overflow-x-auto">
                    {langTab === 'python'
                      ? `${scalarType === 'int' ? 'skor_ujian' : 'ipk_mhs'} = ${scalarValue}  # Hanya 1 nilai`
                      : `let ${scalarType === 'int' ? 'skorUjian' : 'ipkMhs'} = ${scalarValue}; // Hanya 1 nilai`}
                  </pre>

                  <div className="flex items-start gap-1.5 text-[11px] text-rose-900 dark:text-rose-200 font-semibold">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" />
                    <span>Kapasitas mutlak 1 kotak: memasukkan nilai baru langsung menghapus nilai lama.</span>
                  </div>
                </div>
              </div>

              {/* ─── KANAN (7 KOLOM): ARRAY HOMOGEN VS PYTHON LIST HETEROGEN ─── */}
              <div className="lg:col-span-7 p-5 rounded-2xl bg-sky-50/70 dark:bg-sky-950/20 border-2 border-sky-400/50 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  {/* Baris Judul + Pemilih Mode Homogen vs Heterogen */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-black text-sky-800 dark:text-sky-300">
                      <Boxes className="w-4 h-4" />
                      <span>1 Variabel &rarr; {activeBoxes.length} Kotak Berindeks</span>
                    </span>

                    <div className="flex p-0.5 rounded-xl bg-white dark:bg-slate-900 border border-sky-200 dark:border-sky-800 text-[11px] font-bold">
                      <button
                        type="button"
                        onClick={(e) => handleCollectionSwitch('homogen', e)}
                        className={`px-2.5 py-1 rounded-lg cursor-pointer transition-all ${
                          collectionMode === 'homogen'
                            ? 'bg-sky-600 text-white shadow-xs'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                        }`}
                      >
                        Array (Homogen)
                      </button>
                      <button
                        type="button"
                        onClick={(e) => handleCollectionSwitch('heterogen', e)}
                        className={`px-2.5 py-1 rounded-lg cursor-pointer transition-all ${
                          collectionMode === 'heterogen'
                            ? 'bg-indigo-600 text-white shadow-xs'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                        }`}
                      >
                        {langTab === 'python' ? 'Python List (Heterogen)' : 'JS Array (Heterogen)'}
                      </button>
                    </div>
                  </div>

                  {/* Visualisasi 1 Nama Variabel -> Banyak Kotak Berdampingan */}
                  <div className="p-4 rounded-xl bg-white dark:bg-slate-950 border border-sky-200 dark:border-sky-900/70 flex flex-col items-center justify-center gap-3 min-h-[188px]">
                    {/* Satu Nama Variabel Tunggal */}
                    <div
                      className={`px-4 py-1 rounded-lg text-white font-mono text-xs font-black shadow-xs ${
                        collectionMode === 'homogen' ? 'bg-sky-600' : 'bg-indigo-600'
                      }`}
                    >
                      {activeVarName}
                      <span className="ml-1.5 text-[10px] font-normal text-sky-100">
                        ({collectionMode === 'homogen' ? 'Homogen / Nilai Acak' : 'Heterogen / Campuran'})
                      </span>
                    </div>

                    {/* Batang Pembagi Pointer ke Deretan Kotak */}
                    <div
                      className={`w-4/5 h-3 border-t-2 border-x-2 rounded-t-lg relative ${
                        collectionMode === 'homogen' ? 'border-sky-500' : 'border-indigo-500'
                      }`}
                    >
                      <div
                        className={`w-0.5 h-3 absolute -top-3 left-1/2 -translate-x-1/2 ${
                          collectionMode === 'homogen' ? 'bg-sky-500' : 'bg-indigo-500'
                        }`}
                      />
                    </div>

                    {/* DERETAN BANYAK KOTAK MEMORI BERINDEKS */}
                    <div className="flex flex-wrap items-center justify-center gap-2 w-full">
                      {activeBoxes.map((item, idx) => {
                        const isSelected = idx === selectedListIdx;
                        const displayedVal = formatBoxDisplayForLang(item);
                        const displayedType = langTab === 'python' ? item.pyType : item.jsType;
                        return (
                          <motion.button
                            type="button"
                            key={`${collectionMode}-${idx}-${item.display}`}
                            initial={{ scale: 0.75, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedListIdx(idx);
                            }}
                            className={`min-w-[74px] px-2 h-22 rounded-xl border-2 flex flex-col items-center justify-between py-1.5 font-mono cursor-pointer transition-all ${
                              isSelected
                                ? collectionMode === 'homogen'
                                  ? 'bg-sky-600 text-white border-sky-400 scale-105 shadow-lg ring-2 ring-sky-400/40'
                                  : 'bg-indigo-600 text-white border-indigo-400 scale-105 shadow-lg ring-2 ring-indigo-400/40'
                                : 'bg-sky-500/10 text-slate-900 dark:text-slate-100 border-sky-500/40 hover:border-sky-500'
                            }`}
                          >
                            <span
                              className={`text-[10px] font-bold px-1.5 rounded ${
                                isSelected ? 'bg-white/20 text-white' : 'text-sky-700 dark:text-sky-300'
                              }`}
                            >
                              [{idx}]
                            </span>
                            <span className="text-sm md:text-base font-black leading-tight">
                              {displayedVal}
                            </span>
                            <span
                              className={`text-[9px] font-bold px-1.5 rounded border ${
                                isSelected
                                  ? 'bg-white/20 text-white border-white/30'
                                  : item.badgeClass
                              }`}
                            >
                              {displayedType}
                            </span>
                          </motion.button>
                        );
                      })}
                    </div>

                    {/* Penjelasan Kontekstual Mode Aktif */}
                    <div className="text-[11px] font-semibold text-center text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-900/80 px-3 py-1.5 rounded-lg border border-border/60">
                      {collectionMode === 'homogen' ? (
                        <span>
                          Isi angka <strong className="font-mono">[85, 12, 99, 40]</strong> disimpan <strong>acak (tidak harus urut)</strong> dengan tipe seragam (<code className="font-mono font-bold">{langTab === 'python' ? 'int' : 'number'}</code>).
                        </span>
                      ) : (
                        <span>
                          Elemen di dalamnya <strong>heterogen (campuran tipe data)</strong>: teks, bulat, desimal, hingga boolean dalam 1 variabel!
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleAppendBox}
                      className={`flex-1 py-2 px-3 rounded-xl text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-xs ${
                        collectionMode === 'homogen'
                          ? 'bg-sky-600 hover:bg-sky-700'
                          : 'bg-indigo-600 hover:bg-indigo-700'
                      }`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>
                        {activeBoxes.length >= 6
                          ? 'Reset ke 4 Kotak Awal'
                          : langTab === 'python'
                          ? 'Tambah Kotak Baru (.append)'
                          : 'Tambah Kotak Baru (.push)'}
                      </span>
                    </button>

                    <div className="px-3 py-2 rounded-xl bg-white dark:bg-slate-950 border border-sky-300 dark:border-sky-800 font-mono text-xs font-black text-sky-800 dark:text-sky-300">
                      {activeVarName}[{selectedListIdx}] == {formatBoxDisplayForLang(selectedBox)} ({langTab === 'python' ? selectedBox.pyType : selectedBox.jsType})
                    </div>
                  </div>

                  <pre className="p-2.5 rounded-xl bg-white dark:bg-slate-950 border border-sky-200 dark:border-sky-900 font-mono text-[11px] text-slate-900 dark:text-slate-100 overflow-x-auto flex items-center gap-2">
                    <Code2 className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                    <span>
                      {langTab === 'python'
                        ? `${activeVarName} = [${activeBoxes.map((b) => formatBoxDisplayForLang(b)).join(', ')}]`
                        : `let ${activeVarName} = [${activeBoxes.map((b) => formatBoxDisplayForLang(b)).join(', ')}];`}
                    </span>
                  </pre>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
