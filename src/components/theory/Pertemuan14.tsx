"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import {
  SlidersHorizontal,
  ChevronDown,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Terminal,
  GitBranch,
  Shield,
  CornerDownLeft,
  Columns2,
  AlertTriangle,
  Info,
  BookOpen,
  ShoppingCart,
  Grid,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import ParamAndReturnCurtainDefinition from './chapter14/ParamAndReturnCurtainDefinition';
import AnimatedAdvancedFunctionDefinition from './chapter14/AnimatedAdvancedFunctionDefinition';
import ParameterFoundationIntro from './chapter14/ParameterFoundationIntro';
import ParameterPassingLab from './chapter14/ParameterPassingLab';
import ScopeMemoryFrameLab from './chapter14/ScopeMemoryFrameLab';
import FunctionFourQuadrantLab from './chapter14/FunctionFourQuadrantLab';
import FunctionTypesMatrixLab from './chapter14/FunctionTypesMatrixLab';
import AdvancedFunctionRepresentationMatrix from './chapter14/AdvancedFunctionRepresentationMatrix';
import CashierListOfDictLab from './chapter14/CashierListOfDictLab';
import FunctionPracticeExercises from './chapter14/FunctionPracticeExercises';
import FunctionAdvancedPitfallLab from './chapter14/FunctionAdvancedPitfallLab';

export default function Pertemuan14() {
  // Seluruh akordion tertutup secara default sesuai Standar Pedagogis Aturan 19
  const [isOpenIntro, setIsOpenIntro] = useState(false);
  const [isOpen1, setIsOpen1] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [isOpen4, setIsOpen4] = useState(false);
  const [isOpen5, setIsOpen5] = useState(false);
  const [isOpen6, setIsOpen6] = useState(false);
  const [isOpen7, setIsOpen7] = useState(false);

  return (
    <div className="space-y-12 overflow-visible">
      {/* ─── Hero Header Pertemuan 14 (Selaras Bab 12 & Bab 13) ───────────────── */}
      <header className="text-center space-y-4 mb-16">
        <div className="inline-flex items-center justify-center p-4 bg-teal-500/10 rounded-full mb-4 shadow-inner">
          <SlidersHorizontal className="w-10 h-10 text-teal-600 dark:text-teal-400" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
          Fungsi Lanjutan: Parameter &amp; Return Value
        </h1>
        <p className="text-lg md:text-xl text-slate-700 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
          Melanjutkan prosedur statis Bab 13 menuju function yang fleksibel untuk banyak data. Kuasai pengiriman data masuk melalui{' '}
          <code className="bg-slate-200 dark:bg-slate-800 px-1.5 py-0.5 rounded font-mono font-bold text-teal-700 dark:text-teal-300">Parameter</code>, pengaruhnya terhadap variabel asal di RAM, serta aliran hasil balik melalui{' '}
          <code className="bg-slate-200 dark:bg-slate-800 px-1.5 py-0.5 rounded font-mono font-bold text-emerald-700 dark:text-emerald-300">Return Value</code>.
        </p>

        {/* 4 Pilar Representasi Badge */}
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          {[
            { icon: '📝', label: 'Naratif Utama & Subprogram', color: 'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/30' },
            { icon: '🔷', label: 'Flowchart ANSI (Predefined Process & KEMBALIKAN)', color: 'bg-teal-500/10 text-teal-700 dark:text-teal-300 border-teal-500/30' },
            { icon: '📋', label: 'Pseudocode CLRS (FUNCTION ... return ... endfunction)', color: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30' },
            { icon: '💻', label: 'Python (def ... return) & JS (function ... return)', color: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30' },
          ].map((item) => (
            <span key={item.label} className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold ${item.color}`}>
              {item.icon} {item.label}
            </span>
          ))}
        </div>

        {/* Tombol CTA ke Interactive Code Studio */}
        <div className="pt-2">
          <Link
            href="/workspace?chapter=14"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-teal-600 via-emerald-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all cursor-pointer hover:scale-105"
          >
            <Terminal className="w-4 h-4" />
            <span>Buka Interactive Code Studio (Latihan Coding Bab 14)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* PENGANTAR PERKULIAHAN (DI LUAR BAGIAN A)                                */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <div className={`border border-border/60 rounded-2xl bg-secondary/5 shadow-xs transition-all hover:border-fuchsia-500/40 ${isOpenIntro ? 'overflow-visible' : 'overflow-hidden'}`}>
        <button
          type="button"
          onClick={() => setIsOpenIntro(!isOpenIntro)}
          className="group w-full text-left p-6 md:p-8 flex items-start md:items-center justify-between gap-4 bg-background cursor-pointer rounded-2xl"
        >
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-3">
              <span className="p-2 rounded-xl bg-fuchsia-500/10 text-fuchsia-600 dark:text-fuchsia-400 shrink-0">
                <BookOpen className="w-6 h-6 md:w-7 md:h-7" />
              </span>
              <span>Pengantar Perkuliahan: Definisi Akademis, Scope RAM &amp; 4 Pilar Konsep Inti</span>
            </h2>
            <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Capaian: Memahami kerangka menyeluruh Parameter Formal, Argumen Aktual, Scope Lokal RAM, dan Return Value sebelum masuk ke Bagian A &amp; B.</span>
            </div>
          </div>
          <div className={`p-2 rounded-full bg-secondary/80 text-muted-foreground transition-transform duration-300 shrink-0 ${isOpenIntro ? 'rotate-180 bg-fuchsia-500/20 text-fuchsia-700 dark:text-fuchsia-300' : 'group-hover:bg-secondary'}`}>
            <ChevronDown className="w-5 h-5" />
          </div>
        </button>

        <AnimatePresence>
          {isOpenIntro && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="p-6 md:p-8 border-t border-border/60 space-y-6 text-base leading-relaxed text-slate-700 dark:text-slate-300 overflow-visible"
            >
              {/* Definisi Akademis Parameter, Scope RAM, & Return Value dengan Tirai Visualisasi */}
              <ParamAndReturnCurtainDefinition />

              {/* 4 Kartu Flip 2D Zoom 1.2x & Anatomi def / function */}
              <AnimatedAdvancedFunctionDefinition />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* SUB-BAB 1 (BAGIAN A.1 – A.5): PARAMETER & GARIS PEMETAAN               */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <div className={`border border-border/60 rounded-2xl bg-secondary/5 shadow-xs transition-all hover:border-teal-500/40 ${isOpen1 ? 'overflow-visible' : 'overflow-hidden'}`}>
        <button
          type="button"
          onClick={() => setIsOpen1(!isOpen1)}
          className="group w-full text-left p-6 md:p-8 flex items-start md:items-center justify-between gap-4 bg-background cursor-pointer rounded-2xl"
        >
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-3">
              <span className="p-2 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 shrink-0">
                <GitBranch className="w-6 h-6 md:w-7 md:h-7" />
              </span>
              <span>1. Bagian A (A.1 – A.4): Pengertian, Kebutuhan, Aturan, Garis Pemetaan &amp; Variadic</span>
            </h2>
            <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Capaian: Memahami definisi parameter vs argumen, alasan kebutuhan (kapan perlu vs tidak), aturan deklarasi/pemanggilan, contoh diagram garis pemetaan, default &amp; *args.</span>
            </div>
          </div>
          <div className={`p-2 rounded-full bg-secondary/80 text-muted-foreground transition-transform duration-300 shrink-0 ${isOpen1 ? 'rotate-180 bg-teal-500/20 text-teal-700 dark:text-teal-300' : 'group-hover:bg-secondary'}`}>
            <ChevronDown className="w-5 h-5" />
          </div>
        </button>

        <AnimatePresence>
          {isOpen1 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="p-6 md:p-8 border-t border-border/60 space-y-6 text-base leading-relaxed text-slate-700 dark:text-slate-300 overflow-visible"
            >
              {/* A.1 Mengapa Function Memerlukan Parameter */}
              <ParameterFoundationIntro />

              {/* A.2 – A.5 Diagram Pemetaan Atas-Bawah, Posisi, Default, Keyword & Variadic */}
              <ParameterPassingLab />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* SUB-BAB 2 (BAGIAN A.6): APAKAH VARIABEL ASAL BISA BERUBAH? & SCOPE RAM  */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <div className={`border border-border/60 rounded-2xl bg-secondary/5 shadow-xs transition-all hover:border-sky-500/40 ${isOpen2 ? 'overflow-visible' : 'overflow-hidden'}`}>
        <button
          type="button"
          onClick={() => setIsOpen2(!isOpen2)}
          className="group w-full text-left p-6 md:p-8 flex items-start md:items-center justify-between gap-4 bg-background cursor-pointer rounded-2xl"
        >
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-3">
              <span className="p-2 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 shrink-0">
                <Shield className="w-6 h-6 md:w-7 md:h-7" />
              </span>
              <span>2. Bagian A (A.5): Pengaruh Terhadap Variabel Asal &amp; Scope Memori RAM</span>
            </h2>
            <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Capaian: Menjelaskan efek pengiriman angka vs list/array terhadap variabel asal (pass by object reference / value) dan isolasi Stack Frame lokal.</span>
            </div>
          </div>
          <div className={`p-2 rounded-full bg-secondary/80 text-muted-foreground transition-transform duration-300 shrink-0 ${isOpen2 ? 'rotate-180 bg-sky-500/20 text-sky-700 dark:text-sky-300' : 'group-hover:bg-secondary'}`}>
            <ChevronDown className="w-5 h-5" />
          </div>
        </button>

        <AnimatePresence>
          {isOpen2 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="p-6 md:p-8 border-t border-border/60 space-y-6 text-base leading-relaxed text-slate-700 dark:text-slate-300 overflow-visible"
            >
              <ScopeMemoryFrameLab />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* SUB-BAB 3 (BAGIAN B.1 – B.4): RETURN VALUE & EMPAT BENTUK FUNCTION      */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <div className={`border border-border/60 rounded-2xl bg-secondary/5 shadow-xs transition-all hover:border-emerald-500/40 ${isOpen3 ? 'overflow-visible' : 'overflow-hidden'}`}>
        <button
          type="button"
          onClick={() => setIsOpen3(!isOpen3)}
          className="group w-full text-left p-6 md:p-8 flex items-start md:items-center justify-between gap-4 bg-background cursor-pointer rounded-2xl"
        >
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-3">
              <span className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0">
                <CornerDownLeft className="w-6 h-6 md:w-7 md:h-7" />
              </span>
              <span>3. Bagian B (B.1 – B.3): Return Value, Print vs Return, SESE &amp; Multi-Return</span>
            </h2>
            <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Capaian: Menelusuri aliran return ke variabel penerima, membedakan print vs return, aturan SESE vs early return, serta mengembalikan lebih dari satu data.</span>
            </div>
          </div>
          <div className={`p-2 rounded-full bg-secondary/80 text-muted-foreground transition-transform duration-300 shrink-0 ${isOpen3 ? 'rotate-180 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300' : 'group-hover:bg-secondary'}`}>
            <ChevronDown className="w-5 h-5" />
          </div>
        </button>

        <AnimatePresence>
          {isOpen3 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="p-6 md:p-8 border-t border-border/60 space-y-6 text-base leading-relaxed text-slate-700 dark:text-slate-300 overflow-visible"
            >
              <FunctionFourQuadrantLab />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* SUB-BAB 4: KLASIFIKASI 4 JENIS FUNCTION & POSISI I-P-O                  */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <div className={`border border-border/60 rounded-2xl bg-secondary/5 shadow-xs transition-all hover:border-violet-500/40 ${isOpen4 ? 'overflow-visible' : 'overflow-hidden'}`}>
        <button
          type="button"
          onClick={() => setIsOpen4(!isOpen4)}
          className="group w-full text-left p-6 md:p-8 flex items-start md:items-center justify-between gap-4 bg-background cursor-pointer rounded-2xl"
        >
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-3">
              <span className="p-2 rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400 shrink-0">
                <Grid className="w-6 h-6 md:w-7 md:h-7" />
              </span>
              <span>4. Klasifikasi 4 Jenis Function (Parameter &times; Return Value) &amp; Posisi I-P-O</span>
            </h2>
            <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Capaian: Memetakan keempat jenis function berdasarkan parameter &amp; return value, peran masing-masing pada tahap Input, Proses, atau Output, serta cara memanggilnya.</span>
            </div>
          </div>
          <div className={`p-2 rounded-full bg-secondary/80 text-muted-foreground transition-transform duration-300 shrink-0 ${isOpen4 ? 'rotate-180 bg-violet-500/20 text-violet-700 dark:text-violet-300' : 'group-hover:bg-secondary'}`}>
            <ChevronDown className="w-5 h-5" />
          </div>
        </button>

        <AnimatePresence>
          {isOpen4 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="p-6 md:p-8 border-t border-border/60 space-y-6 text-base leading-relaxed text-slate-700 dark:text-slate-300 overflow-visible"
            >
              <FunctionTypesMatrixLab />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* SUB-BAB 5 (BAGIAN B.4): STUDI KASUS TRACE & 4 REPRESENTASI BAKU         */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <div className={`border border-border/60 rounded-2xl bg-secondary/5 shadow-xs transition-all hover:border-amber-500/40 ${isOpen5 ? 'overflow-visible' : 'overflow-hidden'}`}>
        <button
          type="button"
          onClick={() => setIsOpen5(!isOpen5)}
          className="group w-full text-left p-6 md:p-8 flex items-start md:items-center justify-between gap-4 bg-background cursor-pointer rounded-2xl"
        >
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-3">
              <span className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 shrink-0">
                <Columns2 className="w-6 h-6 md:w-7 md:h-7" />
              </span>
              <span>5. Bagian B (B.4): Trace Eksekusi &amp; 4 Representasi (List of Dictionaries SESE)</span>
            </h2>
            <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Capaian: Menelusuri nested call volume(luas(p, l)) serta memetakan fungsi pengolah List of Dictionaries ke Naratif, Flowchart ANSI, Pseudocode CLRS &amp; Kode SESE.</span>
            </div>
          </div>
          <div className={`p-2 rounded-full bg-secondary/80 text-muted-foreground transition-transform duration-300 shrink-0 ${isOpen5 ? 'rotate-180 bg-amber-500/20 text-amber-700 dark:text-amber-300' : 'group-hover:bg-secondary'}`}>
            <ChevronDown className="w-5 h-5" />
          </div>
        </button>

        <AnimatePresence>
          {isOpen5 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="p-6 md:p-8 border-t border-border/60 space-y-6 text-base leading-relaxed text-slate-700 dark:text-slate-300 overflow-visible"
            >
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-3 text-sm text-slate-800 dark:text-slate-200">
                <Info className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong>Aturan Simbol ANSI/ISO &amp; SESE:</strong> Pemanggilan fungsi di Flowchart memakai simbol <strong>Predefined Process</strong> (<code className="font-mono font-bold">| fungsi(...) |</code>), pada Pseudocode CLRS dideklarasikan dengan <code className="font-mono font-bold">FUNCTION ... return ... endfunction</code>, dan pencarian pada <em>List of Dictionaries</em> wajib mengikuti disiplin <strong>Single-Entry Single-Exit (SESE)</strong> memakai flag <code className="font-mono font-bold">ditemukan == False</code> tanpa <code className="font-mono font-bold">break</code>.
                </div>
              </div>

              <AdvancedFunctionRepresentationMatrix />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* SUB-BAB 6: CONTOH LENGKAP KASIR SEDERHANA (LIST OF DICTIONARY)          */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <div className={`border border-border/60 rounded-2xl bg-secondary/5 shadow-xs transition-all hover:border-emerald-500/40 ${isOpen6 ? 'overflow-visible' : 'overflow-hidden'}`}>
        <button
          type="button"
          onClick={() => setIsOpen6(!isOpen6)}
          className="group w-full text-left p-6 md:p-8 flex items-start md:items-center justify-between gap-4 bg-background cursor-pointer rounded-2xl"
        >
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-3">
              <span className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0">
                <ShoppingCart className="w-6 h-6 md:w-7 md:h-7" />
              </span>
              <span>6. Contoh Lengkap: Aplikasi Kasir Sederhana (Function + List of Dictionary)</span>
            </h2>
            <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Capaian: Membangun rangkaian 5 function modular untuk menambah barang, menghitung subtotal, total belanja, diskon &amp; mencetak struk pada List of Dictionary.</span>
            </div>
          </div>
          <div className={`p-2 rounded-full bg-secondary/80 text-muted-foreground transition-transform duration-300 shrink-0 ${isOpen6 ? 'rotate-180 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300' : 'group-hover:bg-secondary'}`}>
            <ChevronDown className="w-5 h-5" />
          </div>
        </button>

        <AnimatePresence>
          {isOpen6 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="p-6 md:p-8 border-t border-border/60 space-y-6 text-base leading-relaxed text-slate-700 dark:text-slate-300 overflow-visible"
            >
              <CashierListOfDictLab />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* SUB-BAB 7: LATIHAN MANDIRI (4 SOAL), KLINIK JEBAKAN & JEMBATAN BAB 15   */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <div className={`border border-border/60 rounded-2xl bg-secondary/5 shadow-xs transition-all hover:border-rose-500/40 ${isOpen7 ? 'overflow-visible' : 'overflow-hidden'}`}>
        <button
          type="button"
          onClick={() => setIsOpen7(!isOpen7)}
          className="group w-full text-left p-6 md:p-8 flex items-start md:items-center justify-between gap-4 bg-background cursor-pointer rounded-2xl"
        >
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-3">
              <span className="p-2 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 shrink-0">
                <AlertTriangle className="w-6 h-6 md:w-7 md:h-7" />
              </span>
              <span>7. Latihan Pemahaman (4 Soal), Klinik Jebakan Klasik &amp; Rangkuman</span>
            </h2>
            <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Capaian: Mampu menyelesaikan 4 latihan pemetaan parameter &amp; return, menghindari Void Trap/Mutable Default/Dead Code, serta siap masuk Penanganan Galat.</span>
            </div>
          </div>
          <div className={`p-2 rounded-full bg-secondary/80 text-muted-foreground transition-transform duration-300 shrink-0 ${isOpen7 ? 'rotate-180 bg-rose-500/20 text-rose-700 dark:text-rose-300' : 'group-hover:bg-secondary'}`}>
            <ChevronDown className="w-5 h-5" />
          </div>
        </button>

        <AnimatePresence>
          {isOpen7 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="p-6 md:p-8 border-t border-border/60 space-y-6 text-base leading-relaxed text-slate-700 dark:text-slate-300 overflow-visible"
            >
              <FunctionPracticeExercises />
              <FunctionAdvancedPitfallLab />

              {/* Jembatan Pedagogis (Cliffhanger) ke Bab 15 */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-teal-500/10 border-2 border-indigo-500/30 space-y-3">
                <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300 font-bold text-sm">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                  <span>Jembatan Menuju Bab 15: Melindungi Function dengan Penanganan Galat (Try-Except &amp; Debugging)</span>
                </div>
                <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  Pada <strong>Pertemuan 14</strong> ini, function Anda sudah mampu menerima argumen dan mengembalikan nilai hasil. Namun perhatikan satu risiko baru: apa yang terjadi bila pemanggil mengirimkan argumen bertipe keliru (misal huruf padahal rumus butuh angka) atau memicu pembagian nol di dalam fungsi?
                </p>
                <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  Mekanisme pengamanan error runtime menggunakan <code className="font-mono font-bold">try - except</code> / <code className="font-mono font-bold">try - catch</code> serta teknik melacak bug secara sistematis akan dipelajari pada materi berikutnya: <strong className="text-indigo-700 dark:text-indigo-400">Pertemuan 15: Penanganan Galat &amp; Debugging</strong>!
                </p>
                <div className="pt-2 flex items-center justify-between text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                  <span>Kompetensi Bab 14 Selesai: Parameter &amp; Return Value</span>
                  <span className="flex items-center gap-1 font-bold">
                    <span>Materi Selanjutnya: Try-Except &amp; Debugging</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
