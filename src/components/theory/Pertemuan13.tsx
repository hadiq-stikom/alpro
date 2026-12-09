"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Boxes,
  ChevronDown,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Terminal,
  GitFork,
  Repeat,
  Columns2,
  AlertTriangle,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import ModularityVsMonolithCurtainDefinition from './chapter13/ModularityVsMonolithCurtainDefinition';
import AnimatedProcedureDefinition from './chapter13/AnimatedProcedureDefinition';
import TopDownDecomposerLab from './chapter13/TopDownDecomposerLab';
import CallAndReturnFlowLab from './chapter13/CallAndReturnFlowLab';
import ProcedureRepresentationMatrix from './chapter13/ProcedureRepresentationMatrix';
import FunctionBasicPitfallLab from './chapter13/FunctionBasicPitfallLab';

export default function Pertemuan13() {
  // Seluruh sub-materi tertutup secara default sesuai Standar Pedagogis Aturan 19
  const [isOpen1, setIsOpen1] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [isOpen4, setIsOpen4] = useState(false);
  const [isOpen5, setIsOpen5] = useState(false);

  return (
    <div className="space-y-12 overflow-visible">
      {/* ─── Hero Header Pertemuan 13 ────────────────────────────────────────── */}
      <header className="text-center space-y-4 mb-16">
        <div className="inline-flex items-center justify-center p-4 bg-purple-500/10 rounded-full mb-4 shadow-inner">
          <Boxes className="w-10 h-10 text-purple-600 dark:text-purple-400" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
          Fungsi Dasar &amp; Top-Down Design
        </h1>
        <p className="text-lg md:text-xl text-slate-700 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
          Pecah program raksasa menjadi modul-modul kecil yang bersih, terstruktur, dan bebas duplikasi (<em>Prinsip DRY</em>). Pada tahap pengantar ini, seluruh prosedur dibangun murni{' '}
          <code className="bg-slate-200 dark:bg-slate-800 px-1.5 py-0.5 rounded font-mono font-bold text-purple-700 dark:text-purple-300">Tanpa Parameter ()</code>{' '}
          dan{' '}
          <code className="bg-slate-200 dark:bg-slate-800 px-1.5 py-0.5 rounded font-mono font-bold text-amber-700 dark:text-amber-300">Tanpa Return Value</code>{' '}
          untuk memfokuskan penguasaan dekomposisi <em>Top-Down</em> dan mekanisme <em>Call-and-Return</em>.
        </p>

        {/* 4 Pilar Representasi Badge */}
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          {[
            { icon: '📝', label: 'Naratif Utama & Prosedur', color: 'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/30' },
            { icon: '🔷', label: 'Flowchart ANSI (Predefined Process | [Nama] |)', color: 'bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-500/30' },
            { icon: '📋', label: 'Pseudocode CLRS (procedure ... endprocedure)', color: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30' },
            { icon: '💻', label: 'Python (def nama():) & JS (function nama())', color: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30' },
          ].map((item) => (
            <span key={item.label} className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold ${item.color}`}>
              {item.icon} {item.label}
            </span>
          ))}
        </div>

        {/* Tombol CTA ke Code Studio */}
        <div className="pt-2">
          <Link
            href="/workspace?chapter=13"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-600 via-violet-600 to-fuchsia-600 hover:from-purple-700 hover:to-fuchsia-700 text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all cursor-pointer hover:scale-105"
          >
            <Terminal className="w-4 h-4" />
            <span>Buka Interactive Code Studio (Latihan Coding Bab 13)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* SUB-BAB 1: HAKIKAT MODULARITAS, PRINSIP DRY, & DEFINISI SUB-PROGRAM     */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <div className={`border border-border/60 rounded-2xl bg-secondary/5 shadow-xs transition-all hover:border-purple-500/40 ${isOpen1 ? 'overflow-visible' : 'overflow-hidden'}`}>
        <button
          type="button"
          onClick={() => setIsOpen1(!isOpen1)}
          className="group w-full text-left p-6 md:p-8 flex items-start md:items-center justify-between gap-4 bg-background cursor-pointer rounded-2xl"
        >
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-3">
              <span className="p-2 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 shrink-0">
                <Boxes className="w-6 h-6 md:w-7 md:h-7" />
              </span>
              <span>1. Hakikat Sub-Program, Prinsip DRY, &amp; Anatomi Prosedur Dasar</span>
            </h2>
            <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Capaian: Memahami filosofi modularitas (Divide &amp; Conquer), prinsip DRY, serta struktur dasar prosedur tanpa parameter &amp; return.</span>
            </div>
          </div>
          <div className={`p-2 rounded-full bg-secondary/80 text-muted-foreground transition-transform duration-300 shrink-0 ${isOpen1 ? 'rotate-180 bg-purple-500/20 text-purple-700 dark:text-purple-300' : 'group-hover:bg-secondary'}`}>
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
              {/* Definisi Akademis & Animasi Buka Tirai */}
              <ModularityVsMonolithCurtainDefinition />

              {/* 4 Kartu Flip 2D Zoom 1.2x & Anatomi def / function */}
              <AnimatedProcedureDefinition />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* SUB-BAB 2: DEKOMPOSISI TOP-DOWN DESIGN (STEPWISE REFINEMENT)            */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <div className={`border border-border/60 rounded-2xl bg-secondary/5 shadow-xs transition-all hover:border-purple-500/40 ${isOpen2 ? 'overflow-visible' : 'overflow-hidden'}`}>
        <button
          type="button"
          onClick={() => setIsOpen2(!isOpen2)}
          className="group w-full text-left p-6 md:p-8 flex items-start md:items-center justify-between gap-4 bg-background cursor-pointer rounded-2xl"
        >
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-3">
              <span className="p-2 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 shrink-0">
                <GitFork className="w-6 h-6 md:w-7 md:h-7" />
              </span>
              <span>2. Dekomposisi Masalah dengan Top-Down Design (Stepwise Refinement)</span>
            </h2>
            <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Capaian: Mampu merancang pohon hierarki masalah dari gambaran besar menuju sub-prosedur kecil yang spesifik.</span>
            </div>
          </div>
          <div className={`p-2 rounded-full bg-secondary/80 text-muted-foreground transition-transform duration-300 shrink-0 ${isOpen2 ? 'rotate-180 bg-purple-500/20 text-purple-700 dark:text-purple-300' : 'group-hover:bg-secondary'}`}>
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
              className="p-6 md:p-8 border-t border-border/60 space-y-6 text-base leading-relaxed text-slate-700 dark:text-slate-300"
            >
              <p>
                Saat diminta membangun aplikasi lengkap seperti sistem kasir atau portal kampus, programmer profesional <strong>tidak langsung mengetik kode dari baris ke-1 hingga baris ke-200</strong>. Mereka terlebih dahulu memetakan kerangka besarnya dari atas ke bawah (<em>Top-Down Design</em>), memecah tugas makro menjadi sub-prosedur mandiri!
              </p>

              {/* Lab 1: Top-Down Problem Decomposer */}
              <TopDownDecomposerLab />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* SUB-BAB 3: DEFINISI VS PEMANGGILAN & ALUR KENDALI CALL-AND-RETURN       */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <div className={`border border-border/60 rounded-2xl bg-secondary/5 shadow-xs transition-all hover:border-indigo-500/40 ${isOpen3 ? 'overflow-visible' : 'overflow-hidden'}`}>
        <button
          type="button"
          onClick={() => setIsOpen3(!isOpen3)}
          className="group w-full text-left p-6 md:p-8 flex items-start md:items-center justify-between gap-4 bg-background cursor-pointer rounded-2xl"
        >
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-3">
              <span className="p-2 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 shrink-0">
                <Repeat className="w-6 h-6 md:w-7 md:h-7" />
              </span>
              <span>3. Definisi vs Pemanggilan &amp; Mekanisme Alur Call-and-Return</span>
            </h2>
            <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Capaian: Membedakan fase pendaftaran definisi vs eksekusi pemanggilan, serta melacak Return Address di Call Stack.</span>
            </div>
          </div>
          <div className={`p-2 rounded-full bg-secondary/80 text-muted-foreground transition-transform duration-300 shrink-0 ${isOpen3 ? 'rotate-180 bg-indigo-500/20 text-indigo-700 dark:text-indigo-300' : 'group-hover:bg-secondary'}`}>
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
              className="p-6 md:p-8 border-t border-border/60 space-y-6 text-base leading-relaxed text-slate-700 dark:text-slate-300"
            >
              {/* Tabel Pembanding Definisi vs Pemanggilan */}
              <div className="overflow-x-auto rounded-2xl border border-border bg-card">
                <table className="w-full text-left text-xs font-mono border-collapse">
                  <thead className="bg-slate-100 dark:bg-slate-900 border-b border-border text-slate-700 dark:text-slate-300 uppercase">
                    <tr>
                      <th className="p-3">Fase Siklus</th>
                      <th className="p-3 text-purple-700 dark:text-purple-400">Python (`def`)</th>
                      <th className="p-3 text-amber-700 dark:text-amber-400">JavaScript (`function`)</th>
                      <th className="p-3">Perilaku Eksekusi CPU / RAM</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/70 text-slate-800 dark:text-slate-200">
                    <tr>
                      <td className="p-3 font-bold">1. Definisi (Declaration)</td>
                      <td className="p-3">def tampil_menu():</td>
                      <td className="p-3">function tampilMenu() &#123;</td>
                      <td className="p-3 font-sans text-sky-700 dark:text-sky-400 font-semibold">
                        Hanya menyimpan resep kode ke memori RAM — belum mencetak output!
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">2. Pemanggilan (Call)</td>
                      <td className="p-3 font-bold text-emerald-700 dark:text-emerald-300">tampil_menu()</td>
                      <td className="p-3 font-bold text-emerald-700 dark:text-emerald-300">tampilMenu();</td>
                      <td className="p-3 font-sans text-emerald-700 dark:text-emerald-400 font-semibold">
                        Mencatat Return Address, melompat masuk mengeksekusi, lalu kembali!
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">3. Tanpa Kurung ()</td>
                      <td className="p-3 text-rose-700 dark:text-rose-300">tampil_menu</td>
                      <td className="p-3 text-rose-700 dark:text-rose-300">tampilMenu;</td>
                      <td className="p-3 font-sans text-rose-700 dark:text-rose-400 font-semibold">
                        TIDAK mengeksekusi prosedur! Hanya merujuk alamat objek fungsi.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Lab 2: Call-and-Return Stepper */}
              <CallAndReturnFlowLab />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* SUB-BAB 4: 4 REPRESENTASI BAKU & SIMBOL ANSI PREDEFINED PROCESS         */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <div className={`border border-border/60 rounded-2xl bg-secondary/5 shadow-xs transition-all hover:border-purple-500/40 ${isOpen4 ? 'overflow-visible' : 'overflow-hidden'}`}>
        <button
          type="button"
          onClick={() => setIsOpen4(!isOpen4)}
          className="group w-full text-left p-6 md:p-8 flex items-start md:items-center justify-between gap-4 bg-background cursor-pointer rounded-2xl"
        >
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-3">
              <span className="p-2 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 shrink-0">
                <Columns2 className="w-6 h-6 md:w-7 md:h-7" />
              </span>
              <span>4. Simbol ANSI Predefined Process, Pseudocode `procedure`, &amp; 4 Representasi Baku</span>
            </h2>
            <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Capaian: Mampu menyusun algoritma modular lengkap dalam Naratif, Flowchart Predefined Process, Pseudocode procedure, dan Python/JS.</span>
            </div>
          </div>
          <div className={`p-2 rounded-full bg-secondary/80 text-muted-foreground transition-transform duration-300 shrink-0 ${isOpen4 ? 'rotate-180 bg-purple-500/20 text-purple-700 dark:text-purple-300' : 'group-hover:bg-secondary'}`}>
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
              className="p-6 md:p-8 border-t border-border/60 space-y-6 text-base leading-relaxed text-slate-700 dark:text-slate-300"
            >
              <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-start gap-3 text-xs md:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                <Info className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <strong>Aturan Simbol ANSI/ISO &amp; Pseudocode:</strong> Pemanggilan sub-program pada Flowchart WAJIB menggunakan simbol <strong>Predefined Process</strong> (kotak persegi panjang dengan dua garis vertikal di sisi kiri dan kanan), sedangkan pada Pseudocode CLRS dideklarasikan dengan <code className="font-mono font-bold">procedure namaProsedur()</code> ... <code className="font-mono font-bold">endprocedure</code>.
                </div>
              </div>

              {/* Lab 3: Matriks 4 Representasi Baku 2-Kolom */}
              <ProcedureRepresentationMatrix />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* SUB-BAB 5: JEBAKAN FUNGSI DASAR & JEMBATAN KE BAB 14                    */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <div className={`border border-border/60 rounded-2xl bg-secondary/5 shadow-xs transition-all hover:border-rose-500/40 ${isOpen5 ? 'overflow-visible' : 'overflow-hidden'}`}>
        <button
          type="button"
          onClick={() => setIsOpen5(!isOpen5)}
          className="group w-full text-left p-6 md:p-8 flex items-start md:items-center justify-between gap-4 bg-background cursor-pointer rounded-2xl"
        >
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-3">
              <span className="p-2 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 shrink-0">
                <AlertTriangle className="w-6 h-6 md:w-7 md:h-7" />
              </span>
              <span>5. Jebakan Klasik Fungsi Dasar &amp; Keterbatasan Menuju Parameter/Return</span>
            </h2>
            <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Capaian: Mampu menghindari lupa kurung (), NameError urutan definisi, serta memahami kapan prosedur membutuhkan Parameter &amp; Return.</span>
            </div>
          </div>
          <div className={`p-2 rounded-full bg-secondary/80 text-muted-foreground transition-transform duration-300 shrink-0 ${isOpen5 ? 'rotate-180 bg-rose-500/20 text-rose-700 dark:text-rose-300' : 'group-hover:bg-secondary'}`}>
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
              className="p-6 md:p-8 border-t border-border/60 space-y-6 text-base leading-relaxed text-slate-700 dark:text-slate-300"
            >
              <p>
                Sebelum beralih ke fungsi yang menerima masukan data, kenali tiga kesalahan pemula paling sering terjadi saat memanggil prosedur dasar: lupa menulis kurung <code className="font-mono font-bold">()</code>, memanggil sebelum baris <code className="font-mono font-bold">def</code> di Python, serta menimpa nama prosedur ganda.
              </p>

              {/* Lab 4: Klinik Jebakan Fungsi Dasar */}
              <FunctionBasicPitfallLab />

              {/* Jembatan Pedagogis (Cliffhanger) ke Bab 14: Fungsi Lanjutan */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-500/10 via-fuchsia-500/10 to-pink-500/10 border-2 border-fuchsia-500/30 space-y-3">
                <div className="flex items-center gap-2 text-fuchsia-700 dark:text-fuchsia-300 font-bold text-sm">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                  <span>Jembatan Menuju Bab 14: Dari Prosedur Kaku Menuju Fungsi Dinamis (Parameter &amp; Return Value)</span>
                </div>
                <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  Pada <strong>Pertemuan 13</strong> ini, prosedur <code className="font-mono font-bold">tampil_banner()</code> berhasil mencegah duplikasi kode. Namun perhatikan keterbatasannya: bagaimana jika satu saat Anda ingin menyapa nama mahasiswa berbeda tanpa membuat 100 prosedur terpisah (<code className="font-mono">sapa_andi()</code>, <code className="font-mono">sapa_budi()</code>, dst.)? Dan bagaimana jika hasil perhitungan di dalam fungsi ingin Anda simpan kembali ke variabel utama untuk dihitung ulang?
                </p>
                <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  Kemampuan mengirim data masukan (<strong>Parameter Formal vs Argumen Aktual</strong>), ruang lingkup memori (<em>Scope Lokal vs Global</em>), dan mengembalikan nilai hasil (<strong><code className="font-mono font-bold">return</code></strong>) akan kita bedah tuntas pada materi berikutnya: <strong className="text-fuchsia-700 dark:text-fuchsia-400">Pertemuan 14: Fungsi Lanjutan (Parameter &amp; Return Value)</strong>!
                </p>
                <div className="pt-2 flex items-center justify-between text-xs font-semibold text-fuchsia-700 dark:text-fuchsia-300">
                  <span>Kompetensi Bab 13 Selesai: Fungsi Dasar &amp; Top-Down Design</span>
                  <span className="flex items-center gap-1 font-bold">
                    <span>Materi Selanjutnya: Parameter &amp; Return</span>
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
