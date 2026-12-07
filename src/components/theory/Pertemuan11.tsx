"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Database,
  ChevronDown,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Terminal,
  Edit3,
  Search,
  Lock,
  AlertTriangle,
  ListOrdered,
  Scissors,
  Layers,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import ArrayVsScalarCurtainDefinition from './chapter11/ArrayVsScalarCurtainDefinition';
import AnimatedSequenceDefinition from './chapter11/AnimatedSequenceDefinition';
import ListCrudStepperLab from './chapter11/ListCrudStepperLab';
import ListSearchRepresentationMatrix from './chapter11/ListSearchRepresentationMatrix';
import ListSlicingAndSearchLab from './chapter11/ListSlicingAndSearchLab';
import TupleImmutabilityVaultLab from './chapter11/TupleImmutabilityVaultLab';
import SequenceReferenceAndPitfallLab from './chapter11/SequenceReferenceAndPitfallLab';

export default function Pertemuan11() {
  // Seluruh sub-materi tertutup secara default sesuai Standar Pedagogis Aturan 19
  const [isOpen1, setIsOpen1] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [isOpen4, setIsOpen4] = useState(false);
  const [isOpen5, setIsOpen5] = useState(false);

  return (
    <div className="space-y-12 overflow-visible">
      {/* ─── Hero Header Pertemuan 11 ────────────────────────────────────────── */}
      <header className="text-center space-y-4 mb-16">
        <div className="inline-flex items-center justify-center p-4 bg-sky-500/10 rounded-full mb-4 shadow-inner">
          <Database className="w-10 h-10 text-sky-600 dark:text-sky-400" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
          Struktur Data Berurutan (List &amp; Tuple)
        </h1>
        <p className="text-lg md:text-xl text-slate-700 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
          Simpan ratusan hingga jutaan data terstruktur langsung di dalam memori RAM. Pelajari dominasi{' '}
          <code className="bg-slate-200 dark:bg-slate-800 px-1.5 py-0.5 rounded font-mono font-bold text-sky-700 dark:text-sky-300">List (75%)</code>{' '}
          untuk manipulasi CRUD, slicing, dan <em>Linear Search</em> terstruktur, serta ketangguhan{' '}
          <code className="bg-slate-200 dark:bg-slate-800 px-1.5 py-0.5 rounded font-mono font-bold text-amber-700 dark:text-amber-300">Tuple (25%)</code>{' '}
          sebagai brankas data paten anti-ubah.
        </p>

        {/* 4 Pilar Representasi Badge */}
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          {[
            { icon: '📝', label: 'Naratif Manipulasi & Search', color: 'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/30' },
            { icon: '🔷', label: 'Flowchart ANSI (Hexagon & SESE)', color: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/30' },
            { icon: '📋', label: 'Pseudocode CLRS (list of ...)', color: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30' },
            { icon: '💻', label: 'Python (list/tuple) & JS (Array/freeze)', color: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30' },
          ].map((item) => (
            <span key={item.label} className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold ${item.color}`}>
              {item.icon} {item.label}
            </span>
          ))}
        </div>

        {/* Tombol CTA ke Code Studio */}
        <div className="pt-2">
          <Link
            href="/workspace?chapter=11"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-sky-600 via-cyan-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all cursor-pointer hover:scale-105"
          >
            <Terminal className="w-4 h-4" />
            <span>Buka Interactive Code Studio (Latihan Coding Bab 11)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* SUB-BAB 1: HAKIKAT SEQUENCE & INDEKS RAM (LIST 75% VS TUPLE 25%)        */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <div className={`border border-border/60 rounded-2xl bg-secondary/5 shadow-xs transition-all hover:border-sky-500/40 ${isOpen1 ? 'overflow-visible' : 'overflow-hidden'}`}>
        <button
          onClick={() => setIsOpen1(!isOpen1)}
          className="group w-full text-left p-6 md:p-8 flex items-start md:items-center justify-between gap-4 bg-background cursor-pointer rounded-2xl"
        >
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-3">
              <span className="p-2 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 shrink-0">
                <ListOrdered className="w-6 h-6 md:w-7 md:h-7" />
              </span>
              <span>1. Hakikat Struktur Data Berurutan &amp; Anatomi Pengalamatan Indeks</span>
            </h2>
            <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Capaian: Memahami penyimpanan data kolektif di RAM, zero-based indexing (positif/negatif), serta pembeda List dan Tuple.</span>
            </div>
          </div>
          <div className={`p-2 rounded-full bg-secondary/80 text-muted-foreground transition-transform duration-300 shrink-0 ${isOpen1 ? 'rotate-180 bg-sky-500/20 text-sky-700 dark:text-sky-300' : 'group-hover:bg-secondary'}`}>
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
              {/* Definisi Akademis Array/List vs Tipe Data Sederhana dengan Animasi Buka Tirai */}
              <ArrayVsScalarCurtainDefinition />

              {/* Animasi Definisi & 4 Kartu Flip 2D Zoom 1.2x */}
              <AnimatedSequenceDefinition />

              {/* Peta Pembagian Porsi Materi Bab 11 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-medium">
                <div className="p-4 rounded-xl bg-card border border-sky-500/30 space-y-1.5">
                  <div className="font-bold text-sky-700 dark:text-sky-400 flex items-center justify-between">
                    <span>Porsi Dominan (75%): List / Array Dinamis</span>
                    <span className="font-mono px-2 py-0.5 rounded bg-sky-500/15">[ ... ]</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Struktur koleksi <strong>Mutable</strong> (bebas diubah). Ideal untuk daftar belanja, antrean pengguna, skor mahasiswa, atau data yang jumlahnya terus bertambah dan menyusut saat program berjalan.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-card border border-amber-500/30 space-y-1.5">
                  <div className="font-bold text-amber-700 dark:text-amber-400 flex items-center justify-between">
                    <span>Porsi Khusus (25%): Tuple Terkunci</span>
                    <span className="font-mono px-2 py-0.5 rounded bg-amber-500/15">( ... )</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Struktur koleksi <strong>Immutable</strong> (terkunci permanen). Ideal untuk koordinat GPS, konstanta warna RGB, atau rekaman identitas tetap agar terhindar dari modifikasi tak sengaja.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* SUB-BAB 2: MANIPULASI CRUD DINAMIS PADA LIST                           */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <div className={`border border-border/60 rounded-2xl bg-secondary/5 shadow-xs transition-all hover:border-sky-500/40 ${isOpen2 ? 'overflow-visible' : 'overflow-hidden'}`}>
        <button
          onClick={() => setIsOpen2(!isOpen2)}
          className="group w-full text-left p-6 md:p-8 flex items-start md:items-center justify-between gap-4 bg-background cursor-pointer rounded-2xl"
        >
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-3">
              <span className="p-2 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 shrink-0">
                <Edit3 className="w-6 h-6 md:w-7 md:h-7" />
              </span>
              <span>2. Operasi CRUD Dinamis pada List &amp; Mekanisme Pergeseran Memori</span>
            </h2>
            <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Capaian: Mampu melakukan operasi Create, Read, Update, dan Delete pada List serta memahami biaya pergeseran indeks O(1) vs O(n).</span>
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
              className="p-6 md:p-8 border-t border-border/60 space-y-6 text-base leading-relaxed text-slate-700 dark:text-slate-300"
            >
              <p>
                Karena List bersifat dinamis (<em>mutable</em>), seluruh empat operasi dasar manajemen data (<strong>CRUD: Create, Read, Update, Delete</strong>) dapat diterapkan langsung ke memori. Namun setiap posisi operasi membawa konsekuensi kinerja yang berbeda:
              </p>

              {/* Tabel Ringkas Operasi CRUD Dwibahasa */}
              <div className="overflow-x-auto rounded-2xl border border-border bg-card">
                <table className="w-full text-left text-xs font-mono border-collapse">
                  <thead className="bg-slate-100 dark:bg-slate-900 border-b border-border text-slate-700 dark:text-slate-300 uppercase">
                    <tr>
                      <th className="p-3">Operasi CRUD</th>
                      <th className="p-3 text-sky-700 dark:text-sky-400">Python List</th>
                      <th className="p-3 text-amber-700 dark:text-amber-400">JavaScript Array</th>
                      <th className="p-3">Perilaku Memori RAM</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/70 text-slate-800 dark:text-slate-200">
                    <tr>
                      <td className="p-3 font-bold">
                        <span>Tambah Ujung</span>{' '}
                        <span className="ml-1 text-[10px] font-sans font-extrabold px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-800 dark:text-emerald-300">
                          Create
                        </span>
                      </td>
                      <td className="p-3">data.append(x)</td>
                      <td className="p-3">data.push(x)</td>
                      <td className="p-3 font-sans text-emerald-700 dark:text-emerald-400 font-semibold">O(1) — Tanpa geser elemen</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">
                        <span>Sisip Indeks i</span>{' '}
                        <span className="ml-1 text-[10px] font-sans font-extrabold px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-800 dark:text-emerald-300">
                          Create
                        </span>
                      </td>
                      <td className="p-3">data.insert(i, x)</td>
                      <td className="p-3">data.splice(i, 0, x)</td>
                      <td className="p-3 font-sans text-amber-700 dark:text-amber-400 font-semibold">O(n) — Geser kanan +1</td>
                    </tr>
                    <tr className="bg-teal-500/5 dark:bg-teal-500/5">
                      <td className="p-3 font-bold">
                        <span>Baca Indeks i</span>{' '}
                        <span className="ml-1 text-[10px] font-sans font-extrabold px-1.5 py-0.5 rounded bg-teal-500/15 text-teal-800 dark:text-teal-300">
                          Read
                        </span>
                      </td>
                      <td className="p-3 text-teal-800 dark:text-teal-300 font-bold">val = data[i]</td>
                      <td className="p-3 text-teal-800 dark:text-teal-300 font-bold">let val = data[i];</td>
                      <td className="p-3 font-sans text-emerald-700 dark:text-emerald-400 font-semibold">
                        O(1) — Salin nilai dari data[i] (sisi kanan &ldquo;=&rdquo;) ke variabel val
                      </td>
                    </tr>
                    <tr className="bg-indigo-500/5 dark:bg-indigo-500/5">
                      <td className="p-3 font-bold">
                        <span>Ubah Indeks i</span>{' '}
                        <span className="ml-1 text-[10px] font-sans font-extrabold px-1.5 py-0.5 rounded bg-indigo-500/15 text-indigo-800 dark:text-indigo-300">
                          Update
                        </span>
                      </td>
                      <td className="p-3 text-indigo-800 dark:text-indigo-300 font-bold">data[i] = val</td>
                      <td className="p-3 text-indigo-800 dark:text-indigo-300 font-bold">data[i] = val;</td>
                      <td className="p-3 font-sans text-emerald-700 dark:text-emerald-400 font-semibold">
                        O(1) — Timpa loker data[i] (sisi kiri &ldquo;=&rdquo;) dengan nilai val
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">
                        <span>Hapus Indeks i</span>{' '}
                        <span className="ml-1 text-[10px] font-sans font-extrabold px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-800 dark:text-rose-300">
                          Delete
                        </span>
                      </td>
                      <td className="p-3">data.pop(i)</td>
                      <td className="p-3">data.splice(i, 1)</td>
                      <td className="p-3 font-sans text-amber-700 dark:text-amber-400 font-semibold">O(n) — Geser kiri -1 (O(1) jika di ujung)</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">
                        <span>Hapus via Nilai</span>{' '}
                        <span className="ml-1 text-[10px] font-sans font-extrabold px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-800 dark:text-rose-300">
                          Delete
                        </span>
                      </td>
                      <td className="p-3">data.remove(x)</td>
                      <td className="p-3">indexOf(x) + splice</td>
                      <td className="p-3 font-sans text-rose-700 dark:text-rose-400 font-semibold">O(n) — Cari elemen lalu geser kiri</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Klarifikasi Arah Assignment (=): Baca vs Ubah */}
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3 text-xs md:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="font-extrabold text-amber-900 dark:text-amber-300">
                    Perhatikan Arah Assignment (&ldquo;=&rdquo;) antara Baca (Read) dan Ubah (Update):
                  </div>
                  <p>
                    Pada <strong className="text-teal-800 dark:text-teal-300">Baca</strong> (<code className="font-mono font-bold">val = data[i]</code>), <code className="font-mono font-bold">data[i]</code> berada di <strong>sisi kanan (RHS)</strong> sebagai sumber nilai yang disalin ke variabel <code className="font-mono font-bold">val</code>—isi List tidak berubah. Sebaliknya, pada <strong className="text-indigo-800 dark:text-indigo-300">Ubah</strong> (<code className="font-mono font-bold">data[i] = val</code>), <code className="font-mono font-bold">data[i]</code> berada di <strong>sisi kiri (LHS)</strong> sebagai target tujuan penulisan sehingga nilai elemen ke-<code className="font-mono font-bold">i</code> tertimpa oleh <code className="font-mono font-bold">val</code>.
                  </p>
                </div>
              </div>

              {/* Lab 1: Interactive List CRUD Stepper */}
              <ListCrudStepperLab />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* SUB-BAB 3: SLICING, TRAVERSAL & LINEAR SEARCH (4 REPRESENTASI BAKU)     */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <div className={`border border-border/60 rounded-2xl bg-secondary/5 shadow-xs transition-all hover:border-indigo-500/40 ${isOpen3 ? 'overflow-visible' : 'overflow-hidden'}`}>
        <button
          onClick={() => setIsOpen3(!isOpen3)}
          className="group w-full text-left p-6 md:p-8 flex items-start md:items-center justify-between gap-4 bg-background cursor-pointer rounded-2xl"
        >
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-3">
              <span className="p-2 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 shrink-0">
                <Search className="w-6 h-6 md:w-7 md:h-7" />
              </span>
              <span>3. Slicing Sub-List, Traversal Loop &amp; Algoritma Linear Search (SESE)</span>
            </h2>
            <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Capaian: Mampu memotong sub-list dengan slicing, mengagregasi elemen, serta merancang Linear Search terstruktur 4 representasi.</span>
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-medium">
                <div className="p-4 rounded-xl bg-card border border-border space-y-1.5">
                  <div className="font-bold text-indigo-700 dark:text-indigo-400 flex items-center gap-2">
                    <Scissors className="w-4 h-4" />
                    <span>Teknik Slicing (Pengirisan Sub-List):</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Slicing mengambil potongan irisan elemen dari indeks <code>start</code> hingga sebelum <code>stop</code> (eksklusif!). Format Python <code>data[start:stop:step]</code> menghasilkan salinan list baru tanpa merusak data asli.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-card border border-border space-y-1.5">
                  <div className="font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-2">
                    <Layers className="w-4 h-4" />
                    <span>Linear Search Terstruktur (Prinsip SESE):</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Sesuai kaidah pemrograman terstruktur (Aturan 41 &amp; 42), pencarian linear dasar wajib memakai perulangan terkondisi <code>while i &lt; n and ditemukan == False</code>—bersih dengan satu pintu keluar tanpa <code>break</code>.
                  </p>
                </div>
              </div>

              {/* Lab 2: Slicing & Linear Search */}
              <ListSlicingAndSearchLab />

              {/* Matriks 4 Representasi Baku (Aturan 38) */}
              <ListSearchRepresentationMatrix />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* SUB-BAB 4: PROTEKSI INTEGRITAS DATA TUPLE (25%) & UNPACKING             */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <div className={`border border-border/60 rounded-2xl bg-secondary/5 shadow-xs transition-all hover:border-amber-500/40 ${isOpen4 ? 'overflow-visible' : 'overflow-hidden'}`}>
        <button
          onClick={() => setIsOpen4(!isOpen4)}
          className="group w-full text-left p-6 md:p-8 flex items-start md:items-center justify-between gap-4 bg-background cursor-pointer rounded-2xl"
        >
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-3">
              <span className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 shrink-0">
                <Lock className="w-6 h-6 md:w-7 md:h-7" />
              </span>
              <span>4. Proteksi Integritas Data dengan Tuple (Immutability Vault &amp; Unpacking)</span>
            </h2>
            <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Capaian: Menjelaskan urgensi Tuple sebagai struktur data write-protected (immutable) serta menerapkan Tuple Unpacking dan Swap.</span>
            </div>
          </div>
          <div className={`p-2 rounded-full bg-secondary/80 text-muted-foreground transition-transform duration-300 shrink-0 ${isOpen4 ? 'rotate-180 bg-amber-500/20 text-amber-700 dark:text-amber-300' : 'group-hover:bg-secondary'}`}>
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
              <p>
                Jika List sudah bisa melakukan segalanya, mengapa ilmu komputer tetap menciptakan <strong>Tuple</strong>? Karena dalam rekayasa perangkat lunak, <strong>membatasi kebebasan sering kali jauh lebih aman</strong>. Data kritis seperti koordinat GPS, konstanta warna RGB, atau tanggal lahir harus dilindungi agar tidak tertimpa secara tidak sengaja oleh fungsi lain.
              </p>

              {/* Lab 3: Tuple Immutability Vault & Unpacking */}
              <TupleImmutabilityVaultLab />

              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-950 dark:text-amber-200 space-y-1.5 font-medium">
                <div className="font-bold text-amber-800 dark:text-amber-300 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span>Catatan Penting Tuple 1 Elemen &amp; Padanan JavaScript:</span>
                </div>
                <ul className="list-disc list-inside space-y-1 pl-1">
                  <li>
                    Di <strong>Python</strong>, Tuple berisi 1 elemen wajib diberi koma penutup: <code className="font-mono font-bold">tunggal = (42,)</code>. Tanpa koma, Python menganggap <code className="font-mono">(42)</code> sebagai angka biasa!
                  </li>
                  <li>
                    Di <strong>JavaScript</strong>, deklarasi <code className="font-mono font-bold">const arr = [1, 2]</code> hanya mencegah penugasan ulang variabel <code className="font-mono">arr = ...</code>, isinya masih bisa diubah! Untuk sifat <em>immutable</em> sejati seperti Tuple, gunakan <code className="font-mono font-bold">Object.freeze([1, 2])</code>.
                  </li>
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* SUB-BAB 5: JEBAKAN MEMORI (ALIASING & INDEX ERROR) + JEMBATAN BAB 12    */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <div className={`border border-border/60 rounded-2xl bg-secondary/5 shadow-xs transition-all hover:border-rose-500/40 ${isOpen5 ? 'overflow-visible' : 'overflow-hidden'}`}>
        <button
          onClick={() => setIsOpen5(!isOpen5)}
          className="group w-full text-left p-6 md:p-8 flex items-start md:items-center justify-between gap-4 bg-background cursor-pointer rounded-2xl"
        >
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-3">
              <span className="p-2 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 shrink-0">
                <AlertTriangle className="w-6 h-6 md:w-7 md:h-7" />
              </span>
              <span>5. Jebakan Memori Sequence (Aliasing vs Copy &amp; Index Out of Bounds)</span>
            </h2>
            <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Capaian: Mampu mendiagnosis bug aliasing pointer RAM, menyalin list secara aman, dan mencegah galat batas indeks.</span>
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
                Sebelum melangkah ke struktur data tingkat lanjut, seorang analis algoritma wajib menguasai dua jebakan paling sering menimpa pemrogram pemula saat mengelola List: <strong>Reference Aliasing</strong> (dua nama menunjuk satu objek memori yang sama) dan <strong>Index Out of Bounds</strong> (mengakses alamat di luar panjang data).
              </p>

              {/* Lab 4: Memory Aliasing & Index Boundary Clinic */}
              <SequenceReferenceAndPitfallLab />

              {/* Jembatan Pedagogis (Cliffhanger) ke Bab 12: Dictionary & Set */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-sky-500/10 via-indigo-500/10 to-purple-500/10 border-2 border-indigo-500/30 space-y-3">
                <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300 font-bold text-sm">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                  <span>Jembatan Menuju Bab 12: Dari Angka Indeks Menuju Kata Kunci Semantik (Dictionary &amp; Set)</span>
                </div>
                <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  Pada <strong>Pertemuan 11</strong> ini, Anda telah menguasai cara menyimpan koleksi data berurutan dalam List dan Tuple menggunakan nomor indeks angka (<code className="font-mono font-bold">[0], [1], [2]</code>). Namun bayangkan sebuah sistem profil mahasiswa yang memiliki 25 atribut: apakah kita sanggup menghafal bahwa <code className="font-mono">data[0]</code> adalah NIM, <code className="font-mono">data[14]</code> adalah IPK, dan <code className="font-mono">data[22]</code> adalah status beasiswa? Dan bagaimana cara menghapus ribuan data duplikat dalam sekejap?
                </p>
                <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  Persoalan label bermakna (<em>Key-Value</em>) dan himpunan bebas duplikat tersebut akan kita bedah tuntas pada materi selanjutnya: <strong className="text-indigo-700 dark:text-indigo-400">Pertemuan 12: Struktur Data Asosiatif (Dictionary &amp; Set) dan Tabel List of Dictionaries</strong>!
                </p>
                <div className="pt-2 flex items-center justify-between text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                  <span>Kompetensi Bab 11 Selesai: Sequence Berindeks (List &amp; Tuple)</span>
                  <span className="flex items-center gap-1 font-bold">
                    <span>Materi Selanjutnya: Dictionary &amp; Set</span>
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
