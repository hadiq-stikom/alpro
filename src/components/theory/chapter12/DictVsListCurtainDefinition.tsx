"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap,
  MousePointerClick,
  ListOrdered,
  KeyRound,
  Sparkles,
  BookOpen,
  Code2,
  AlertCircle,
  BookMarked,
  Layers,
  Info,
  RotateCcw,
  ArrowRight,
  Fingerprint
} from 'lucide-react';

type CurtainPhase = 'idle' | 'closing' | 'opening';
type AssociativeMode = 'dict' | 'set';

interface DictEntry {
  key: string;
  value: string;
  pyType: string;
  jsType: string;
  badgeClass: string;
}

const INITIAL_DICT: DictEntry[] = [
  {
    key: 'nim',
    value: '"1126001"',
    pyType: 'str',
    jsType: 'string',
    badgeClass: 'bg-indigo-500/15 text-indigo-800 dark:text-indigo-300 border-indigo-500/30',
  },
  {
    key: 'nama',
    value: '"Rani"',
    pyType: 'str',
    jsType: 'string',
    badgeClass: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/30',
  },
  {
    key: 'ipk',
    value: '3.85',
    pyType: 'float',
    jsType: 'number',
    badgeClass: 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30',
  },
  {
    key: 'aktif',
    value: 'True',
    pyType: 'bool',
    jsType: 'boolean',
    badgeClass: 'bg-purple-500/15 text-purple-800 dark:text-purple-300 border-purple-500/30',
  },
];

const SET_ITEMS = ['"Python"', '"JavaScript"', '"SQL"', '"Algoritma"'];
const LIST_FIELDS = ['"1126001"', '"Rani"', '3.85', 'True'];

export default function DictVsListCurtainDefinition() {
  const [showVisual, setShowVisual] = useState(false);
  const [curtainPhase, setCurtainPhase] = useState<CurtainPhase>('idle');
  const [langTab, setLangTab] = useState<'python' | 'javascript'>('python');

  // Visual comparison state
  const [selectedListIdx, setSelectedListIdx] = useState<number>(2);
  const [assocMode, setAssocMode] = useState<AssociativeMode>('dict');
  const [selectedKey, setSelectedKey] = useState<string>('ipk');
  const [selectedSetItem, setSelectedSetItem] = useState<string>('"SQL"');
  const [setIndexTrapMsg, setSetIndexTrapMsg] = useState<string | null>(null);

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

  const handleResetDemo = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedListIdx(2);
    setAssocMode('dict');
    setSelectedKey('ipk');
    setSelectedSetItem('"SQL"');
    setSetIndexTrapMsg(null);
  };

  const formatVal = (val: string) => {
    if (langTab === 'javascript' && val === 'True') return 'true';
    return val;
  };

  const activeDictEntry = INITIAL_DICT.find((item) => item.key === selectedKey) ?? INITIAL_DICT[0];
  const isCurtainVisible = curtainPhase !== 'idle';

  return (
    <div
      onClick={!showVisual ? triggerCurtainToggle : undefined}
      className={`relative rounded-3xl border-2 border-indigo-500/35 dark:border-indigo-500/30 bg-card dark:bg-slate-950 shadow-lg dark:shadow-[0_18px_45px_rgba(0,0,0,0.75)] overflow-hidden transition-all ${
        !showVisual ? 'cursor-pointer hover:border-indigo-500/70 hover:shadow-xl' : ''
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
              className="w-1/2 h-full relative bg-gradient-to-r from-indigo-800 via-purple-800 to-indigo-900 dark:from-indigo-950 dark:via-purple-950 dark:to-slate-900 border-r-4 border-amber-400 shadow-2xl flex items-center justify-end pr-4"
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
              className="w-1/2 h-full relative bg-gradient-to-l from-indigo-800 via-purple-800 to-indigo-900 dark:from-indigo-950 dark:via-purple-950 dark:to-slate-900 border-l-4 border-amber-400 shadow-2xl flex items-center justify-start pl-4"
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
      <div className="px-5 md:px-7 py-4 border-b border-border/70 bg-gradient-to-r from-indigo-500/10 via-purple-500/5 to-transparent flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 text-indigo-800 dark:text-indigo-300 text-xs font-extrabold uppercase tracking-wider border border-indigo-500/30">
          <GraduationCap className="w-4 h-4" />
          <span>Definisi Akademis &amp; Komparasi Asosiatif</span>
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
              : 'bg-indigo-600 hover:bg-indigo-700 text-white animate-pulse hover:animate-none'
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
              {/* Referensi 1: Dictionary / Associative Array & Hash Table */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-indigo-300/70 dark:border-indigo-800/70 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-black text-indigo-800 dark:text-indigo-300">
                    <BookMarked className="w-4 h-4" />
                    <span>Definisi Dictionary (Associative Array)</span>
                  </span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-800 dark:text-indigo-300">
                    Key &rarr; Value • O(1)
                  </span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                  Merujuk <strong>Robert W. Sebesta</strong> (<em>Concepts of Programming Languages</em>) &amp;{' '}
                  <strong>CLRS</strong> (<em>Introduction to Algorithms</em>, Bab 11: <em>Hash Tables</em>), <em>associative array</em> / <em>dictionary</em> memetakan{' '}
                  <strong>kunci pengenal (<em>key</em>) unik</strong> langsung ke nilainya melalui fungsi <em>hash</em>, memungkinkan operasi pencarian, penyisipan, dan pembaruan dalam waktu rata-rata konstan <code className="font-mono font-bold">O(1)</code>.
                </p>
              </div>

              {/* Referensi 2: Python dict & Set Types */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-emerald-300/70 dark:border-emerald-800/70 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-black text-emerald-800 dark:text-emerald-300">
                    <Layers className="w-4 h-4" />
                    <span>Definisi Python <code className="font-mono">dict</code> &amp; <code className="font-mono">set</code></span>
                  </span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-800 dark:text-emerald-300">
                    Mapping &amp; Unik
                  </span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                  Menurut <strong>Goodrich, Tamassia, &amp; Goldwasser</strong> (<em>Data Structures and Algorithms in Python</em>, Bab 10) &amp;{' '}
                  <strong>Python 3 Official Docs</strong>, <code className="font-mono font-bold">dict</code> adalah <em>mapping type</em> berkunci <em>hashable</em> unik, sedangkan{' '}
                  <code className="font-mono font-bold">set</code> adalah koleksi himpunan <strong>elemen unik bebas duplikat</strong> yang tidak memakai pengalamatan indeks angka (<code className="font-mono">s[0]</code> dilarang).
                </p>
              </div>
            </div>

            {/* Bagian B: Sintesis Definisi Akademis & Penekanan Kata Kunci Anti-Wrap */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border-l-4 border-indigo-500 space-y-3.5">
              <p className="text-sm md:text-base text-slate-800 dark:text-slate-100 leading-loose font-medium">
                Secara akademis,{' '}
                <strong className="inline-block whitespace-nowrap px-2 py-0.5 mx-0.5 rounded-md bg-indigo-500/15 text-indigo-800 dark:text-indigo-300 font-black border border-indigo-500/30">
                  Dictionary / Map
                </strong>{' '}
                adalah{' '}
                <strong className="inline-block whitespace-nowrap px-2 py-0.5 mx-0.5 rounded-md bg-purple-500/15 text-purple-800 dark:text-purple-300 font-black border border-purple-500/30">
                  struktur data asosiatif
                </strong>{' '}
                yang menyimpan koleksi data dalam bentuk{' '}
                <strong className="inline-block whitespace-nowrap px-2 py-0.5 mx-0.5 rounded-md bg-sky-500/15 text-sky-800 dark:text-sky-300 font-black border border-sky-500/30">
                  pasangan Key &rarr; Value
                </strong>{' '}
                sehingga setiap nilai diakses langsung menggunakan{' '}
                <strong className="text-slate-950 dark:text-white font-black underline decoration-indigo-500/70 decoration-2 underline-offset-4">
                  label kunci bermakna (unik)
                </strong>{' '}
                tanpa bergantung pada nomor posisi indeks{' '}
                <strong className="inline-block whitespace-nowrap px-2 py-0.5 mx-0.5 rounded-md bg-amber-500/15 text-amber-800 dark:text-amber-300 font-black border border-amber-500/30">
                  [0], [1], [2]
                </strong>
                . Sementara itu,{' '}
                <strong className="inline-block whitespace-nowrap px-2 py-0.5 mx-0.5 rounded-md bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 font-black border border-emerald-500/30">
                  Set (Himpunan)
                </strong>{' '}
                hanya menyimpan sekumpulan{' '}
                <strong className="inline-block whitespace-nowrap px-2 py-0.5 mx-0.5 rounded-md bg-teal-500/15 text-teal-800 dark:text-teal-300 font-black border border-teal-500/30">
                  kunci unik tanpa duplikat
                </strong>
                .
              </p>

              {/* Klarifikasi Pedagogis: Posisi Indeks vs Kata Kunci vs Himpunan */}
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-2.5 text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div>
                    <strong>Perbedaan Cara Akses dengan Bab 11 (List &amp; Tuple):</strong> Pada <strong>List</strong> (Bab 11), elemen berposisi berurutan sehingga diakses dengan nomor alamat (<code className="font-mono font-bold">mhs[1]</code>) dan elemen kembar diizinkan. Pada <strong>Dictionary</strong>, kita mengakses dengan arti datanya (<code className="font-mono font-bold">mhs[&quot;nama&quot;]</code>), tidak perlu menghafal urutan kolom!
                  </div>
                  <div>
                    <strong>Aturan Keunikan di Memori:</strong> Kunci (<code className="font-mono font-bold">key</code>) pada Dictionary dan anggota pada <code className="font-mono font-bold">Set</code> wajib <strong>unik &amp; <em>hashable</em></strong> (seperti <code className="font-mono">str</code>, <code className="font-mono">int</code>, atau <code className="font-mono">tuple</code>). Jika kunci yang sama dimasukkan lagi, nilai lama di Dictionary otomatis tertimpa, sedangkan di Set duplikat otomatis ditolak.
                  </div>
                </div>
              </div>
            </div>

            {/* Bagian C: Matriks Ringkas 3-Arah (List vs Set vs Dictionary) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs">
              <div className="p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/25 border border-sky-300 dark:border-sky-800/60 flex items-start gap-3">
                <div className="p-2 rounded-xl bg-sky-500/15 text-sky-700 dark:text-sky-300 shrink-0">
                  <ListOrdered className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="font-black text-sky-900 dark:text-sky-200">
                    List [...] (Bab 11)
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                    <strong>Akses via Indeks Angka [0, 1, 2].</strong> Berposisi berurutan dan memperbolehkan nilai duplikat.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/25 border border-emerald-300 dark:border-emerald-800/60 flex items-start gap-3">
                <div className="p-2 rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 shrink-0">
                  <Fingerprint className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="font-black text-emerald-900 dark:text-emerald-200">
                    Set &#123;a, b&#125; (25%)
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                    <strong>Himpunan Unik Tanpa Indeks.</strong> Anti-duplikat otomatis &amp; mendukung Diagram Venn.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/25 border border-indigo-300 dark:border-indigo-800/60 flex items-start gap-3">
                <div className="p-2 rounded-xl bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 shrink-0">
                  <KeyRound className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="font-black text-indigo-900 dark:text-indigo-200">
                    Dictionary &#123;k: v&#125; (75%)
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                    <strong>Akses via Label Key Bermakna.</strong> Pasangan Key-Value unik, cepat <code className="font-mono">O(1)</code>, &amp; siap JSON.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-1.5 text-xs font-bold text-indigo-700 dark:text-indigo-400">
              <span>Klik area definisi ini untuk membuka tirai visualisasi Komparasi Indeks vs Key-Value</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        ) : (
          /* ══════════════════════════════════════════════════════════════════ */
          /* SISI 2: VISUALISASI LIST [INDEKS] VS DICTIONARY {KEY:VAL} / SET    */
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
                <div className="text-xs font-mono font-bold text-indigo-700 dark:text-indigo-400 uppercase flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>Visualisasi Memori: Indeks Posisi vs Asosiatif (Key-Value &amp; Set)</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                  Klik elemen di kiri (List) lalu bandingkan dengan kejelasan akses label kunci di kanan (Dictionary / Set).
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
                      langTab === 'python' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-400'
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

            {/* Grid Komparasi 2 Kolom */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* ─── KIRI (5 KOLOM): LIST BAB 11 (BUTA MAKNA INDEKS ANGKA) ─── */}
              <div className="lg:col-span-5 p-5 rounded-2xl bg-sky-50/70 dark:bg-sky-950/20 border-2 border-sky-400/50 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-black text-sky-800 dark:text-sky-300">
                      <ListOrdered className="w-4 h-4" />
                      <span>List Berindeks (Bab 11)</span>
                    </span>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-sky-500/15 text-sky-800 dark:text-sky-300">
                      Harus Hafal Nomor Posisi
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-white dark:bg-slate-950 border border-sky-200 dark:border-sky-900/70 flex flex-col items-center justify-center gap-3 min-h-[195px]">
                    <div className="px-3 py-1 rounded-lg bg-sky-600 text-white font-mono text-xs font-black">
                      {langTab === 'python' ? 'mhs_list (list)' : 'mhsArray (Array)'}
                    </div>

                    <div className="grid grid-cols-2 gap-2 w-full">
                      {LIST_FIELDS.map((val, idx) => {
                        const active = idx === selectedListIdx;
                        const shown = formatVal(val);
                        return (
                          <button
                            type="button"
                            key={idx}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedListIdx(idx);
                            }}
                            className={`p-2.5 rounded-xl border-2 font-mono text-left cursor-pointer transition-all ${
                              active
                                ? 'bg-sky-600 text-white border-sky-400 shadow-md scale-[1.03]'
                                : 'bg-sky-500/10 text-slate-900 dark:text-slate-100 border-sky-500/30 hover:border-sky-500'
                            }`}
                          >
                            <div className={`text-[10px] font-bold ${active ? 'text-sky-100' : 'text-sky-700 dark:text-sky-300'}`}>
                              indeks [{idx}] = ?
                            </div>
                            <div className="text-sm font-black">{shown}</div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="p-2.5 rounded-xl bg-white dark:bg-slate-950 border border-sky-200 dark:border-sky-900 font-mono text-[11px] font-bold text-slate-900 dark:text-slate-100">
                    {langTab === 'python'
                      ? `val = mhs_list[${selectedListIdx}]  # -> ${formatVal(LIST_FIELDS[selectedListIdx])}`
                      : `let val = mhsArray[${selectedListIdx}]; // -> ${formatVal(LIST_FIELDS[selectedListIdx])}`}
                  </div>
                  <div className="flex items-start gap-1.5 text-[11px] text-sky-900 dark:text-sky-200 font-semibold">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                    <span>
                      Membaca <code className="font-mono font-bold">[{selectedListIdx}]</code> tidak menjelaskan arti datanya tanpa mengecek urutan manual.
                    </span>
                  </div>
                </div>
              </div>

              {/* ─── KANAN (7 KOLOM): DICTIONARY (KEY-VALUE) VS SET (UNIK) ─── */}
              <div className="lg:col-span-7 p-5 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/20 border-2 border-indigo-400/50 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-black text-indigo-800 dark:text-indigo-300">
                      <KeyRound className="w-4 h-4" />
                      <span>Struktur Asosiatif Bab 12</span>
                    </span>

                    <div className="flex p-0.5 rounded-xl bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800 text-[11px] font-bold">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setAssocMode('dict');
                          setSetIndexTrapMsg(null);
                        }}
                        className={`px-2.5 py-1 rounded-lg cursor-pointer transition-all ${
                          assocMode === 'dict'
                            ? 'bg-indigo-600 text-white shadow-xs'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                        }`}
                      >
                        Dictionary (75%)
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setAssocMode('set');
                        }}
                        className={`px-2.5 py-1 rounded-lg cursor-pointer transition-all ${
                          assocMode === 'set'
                            ? 'bg-emerald-600 text-white shadow-xs'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                        }`}
                      >
                        Set Unik (25%)
                      </button>
                    </div>
                  </div>

                  {assocMode === 'dict' ? (
                    <div className="p-4 rounded-xl bg-white dark:bg-slate-950 border border-indigo-200 dark:border-indigo-900/70 flex flex-col items-center justify-center gap-3 min-h-[195px]">
                      <div className="px-4 py-1 rounded-lg bg-indigo-600 text-white font-mono text-xs font-black shadow-xs">
                        {langTab === 'python' ? 'mhs_dict (dict)' : 'mhsObj (Object)'}
                      </div>

                      <div className="grid grid-cols-2 gap-2.5 w-full">
                        {INITIAL_DICT.map((entry) => {
                          const active = entry.key === selectedKey;
                          const shownVal = formatVal(entry.value);
                          return (
                            <motion.button
                              type="button"
                              key={entry.key}
                              whileTap={{ scale: 0.97 }}
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedKey(entry.key);
                              }}
                              className={`p-2.5 rounded-xl border-2 font-mono text-left cursor-pointer transition-all ${
                                active
                                  ? 'bg-indigo-600 text-white border-indigo-400 shadow-lg ring-2 ring-indigo-400/40'
                                  : 'bg-indigo-500/5 text-slate-900 dark:text-slate-100 border-indigo-500/30 hover:border-indigo-500'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-1 mb-1">
                                <span
                                  className={`text-[11px] font-black px-1.5 py-0.5 rounded ${
                                    active ? 'bg-white/20 text-white' : 'bg-indigo-500/15 text-indigo-800 dark:text-indigo-300'
                                  }`}
                                >
                                  key: &quot;{entry.key}&quot;
                                </span>
                                <span
                                  className={`text-[9px] font-bold px-1.5 rounded border ${
                                    active ? 'bg-white/20 text-white border-white/30' : entry.badgeClass
                                  }`}
                                >
                                  {langTab === 'python' ? entry.pyType : entry.jsType}
                                </span>
                              </div>
                              <div className="text-sm font-black pl-1">&rarr; {shownVal}</div>
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 rounded-xl bg-white dark:bg-slate-950 border border-emerald-200 dark:border-emerald-900/70 flex flex-col items-center justify-center gap-3 min-h-[195px]">
                      <div className="px-4 py-1 rounded-lg bg-emerald-600 text-white font-mono text-xs font-black shadow-xs">
                        {langTab === 'python' ? 'skill_set (set)' : 'skillSet (Set)'}
                      </div>

                      <div className="flex flex-wrap items-center justify-center gap-2.5 w-full">
                        {SET_ITEMS.map((item) => {
                          const active = item === selectedSetItem;
                          return (
                            <button
                              type="button"
                              key={item}
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedSetItem(item);
                                setSetIndexTrapMsg(null);
                              }}
                              className={`px-3.5 py-2 rounded-full border-2 font-mono text-xs font-black cursor-pointer transition-all ${
                                active
                                  ? 'bg-emerald-600 text-white border-emerald-400 shadow-md scale-105'
                                  : 'bg-emerald-500/10 text-emerald-900 dark:text-emerald-200 border-emerald-500/40 hover:border-emerald-500'
                              }`}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex flex-wrap items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSetIndexTrapMsg(
                              langTab === 'python'
                                ? "TypeError: 'set' object is not subscriptable (Set tidak punya indeks [0]!)"
                                : 'skillSet[0] menghasilkan undefined — Set JS hanya diakses via skillSet.has(...) atau iterasi!'
                            );
                          }}
                          className="px-3 py-1 rounded-lg bg-rose-500/15 text-rose-800 dark:text-rose-300 border border-rose-500/30 font-mono text-[11px] font-bold hover:bg-rose-500/25 cursor-pointer"
                        >
                          Uji Akses Terlarang: {langTab === 'python' ? 'skill_set[0]' : 'skillSet[0]'}
                        </button>
                      </div>

                      {setIndexTrapMsg && (
                        <div className="text-[11px] font-mono font-bold text-rose-700 dark:text-rose-300 bg-rose-500/10 px-3 py-1.5 rounded-lg border border-rose-500/30 text-center">
                          {setIndexTrapMsg}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="space-y-2.5">
                  <pre className="p-2.5 rounded-xl bg-white dark:bg-slate-950 border border-indigo-200 dark:border-indigo-900 font-mono text-[11px] text-slate-900 dark:text-slate-100 overflow-x-auto flex items-center gap-2">
                    <Code2 className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                    <span>
                      {assocMode === 'dict'
                        ? langTab === 'python'
                          ? `nilai = mhs_dict["${activeDictEntry.key}"]  # Baca langsung via key -> ${formatVal(activeDictEntry.value)}`
                          : `let nilai = mhsObj["${activeDictEntry.key}"]; // Baca langsung via key -> ${formatVal(activeDictEntry.value)}`
                        : langTab === 'python'
                        ? `ada = ${selectedSetItem} in skill_set  # Pencarian hash O(1) -> True`
                        : `let ada = skillSet.has(${selectedSetItem}); // Pencarian hash O(1) -> true`}
                    </span>
                  </pre>
                  <div className="text-[11px] font-semibold text-indigo-900 dark:text-indigo-200">
                    {assocMode === 'dict'
                      ? 'Setiap nilai terikat pada label kunci bermakna — mudah dibaca manusia dan cepat O(1) bagi mesin.'
                      : 'Set hanya menyimpan anggota unik bebas duplikat dan tidak memiliki posisi indeks 0, 1, 2.'}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
