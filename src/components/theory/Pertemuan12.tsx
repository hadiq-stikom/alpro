"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Braces,
  ChevronDown,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Terminal,
  Fingerprint,
  KeyRound,
  Table2,
  AlertTriangle,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import DictVsListCurtainDefinition from './chapter12/DictVsListCurtainDefinition';
import AnimatedAssociativeDefinition from './chapter12/AnimatedAssociativeDefinition';
import SetVennDeduplicatorLab from './chapter12/SetVennDeduplicatorLab';
import DictAndObjectAnatomyVisual from './chapter12/DictAndObjectAnatomyVisual';
import DictCrudAndSafeGetLab from './chapter12/DictCrudAndSafeGetLab';
import ListOfDictsDatabaseLab from './chapter12/ListOfDictsDatabaseLab';
import AssocSearchRepresentationMatrix from './chapter12/AssocSearchRepresentationMatrix';
import AssociativePitfallClinicLab from './chapter12/AssociativePitfallClinicLab';

export default function Pertemuan12() {
  // Seluruh sub-materi tertutup secara default sesuai Standar Pedagogis Aturan 19
  const [isOpen1, setIsOpen1] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [isOpen4, setIsOpen4] = useState(false);
  const [isOpen5, setIsOpen5] = useState(false);

  return (
    <div className="space-y-12 overflow-visible">
      {/* ─── Hero Header Pertemuan 12 ────────────────────────────────────────── */}
      <header className="text-center space-y-4 mb-16">
        <div className="inline-flex items-center justify-center p-4 bg-indigo-500/10 rounded-full mb-4 shadow-inner">
          <Braces className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
          Struktur Data Asosiatif (Dictionary &amp; Set)
        </h1>
        <p className="text-lg md:text-xl text-slate-700 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
          Berpindah dari nomor indeks kaku menuju pengalamatan kata kunci semantik yang cepat <code className="font-mono font-bold">O(1)</code>. Kuasai{' '}
          <code className="bg-slate-200 dark:bg-slate-800 px-1.5 py-0.5 rounded font-mono font-bold text-emerald-700 dark:text-emerald-300">Set</code>{' '}
          untuk deduplikasi &amp; Diagram Venn, serta{' '}
          <code className="bg-slate-200 dark:bg-slate-800 px-1.5 py-0.5 rounded font-mono font-bold text-indigo-700 dark:text-indigo-300">Dictionary</code>{' '}
          hingga klimaks tabel <strong>List of Dictionaries</strong> siap JSON.
        </p>

        {/* 4 Pilar Representasi Badge */}
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          {[
            { icon: '📝', label: 'Naratif Filter & Search', color: 'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/30' },
            { icon: '🔷', label: 'Flowchart ANSI (Hexagon & SESE)', color: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/30' },
            { icon: '📋', label: 'Pseudocode CLRS (list of dict)', color: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30' },
            { icon: '💻', label: 'Python (dict/set) & JS (Object/Set)', color: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30' },
          ].map((item) => (
            <span key={item.label} className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold ${item.color}`}>
              {item.icon} {item.label}
            </span>
          ))}
        </div>

        {/* Tombol CTA ke Code Studio */}
        <div className="pt-2">
          <Link
            href="/workspace?chapter=12"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all cursor-pointer hover:scale-105"
          >
            <Terminal className="w-4 h-4" />
            <span>Buka Interactive Code Studio (Latihan Coding Bab 12)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* SUB-BAB 1: HAKIKAT ASOSIATIF (DICTIONARY VS SET)                       */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <div className={`border border-border/60 rounded-2xl bg-secondary/5 shadow-xs transition-all hover:border-indigo-500/40 ${isOpen1 ? 'overflow-visible' : 'overflow-hidden'}`}>
        <button
          type="button"
          onClick={() => setIsOpen1(!isOpen1)}
          className="group w-full text-left p-6 md:p-8 flex items-start md:items-center justify-between gap-4 bg-background cursor-pointer rounded-2xl"
        >
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-3">
              <span className="p-2 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 shrink-0">
                <Braces className="w-6 h-6 md:w-7 md:h-7" />
              </span>
              <span>1. Hakikat Struktur Data Asosiatif: Dari Indeks Angka ke Kata Kunci Semantik</span>
            </h2>
            <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Capaian: Memahami pasangan Key-Value, mekanisme Hash Table O(1), serta pembeda List, Set, dan Dictionary.</span>
            </div>
          </div>
          <div className={`p-2 rounded-full bg-secondary/80 text-muted-foreground transition-transform duration-300 shrink-0 ${isOpen1 ? 'rotate-180 bg-indigo-500/20 text-indigo-700 dark:text-indigo-300' : 'group-hover:bg-secondary'}`}>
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
              <DictVsListCurtainDefinition />

              {/* 4 Kartu Flip 2D Zoom 1.2x & Hash Mapping Visualizer */}
              <AnimatedAssociativeDefinition />

              {/* Peta Konsep Set & Dictionary Bab 12 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-medium">
                <div className="p-4 rounded-xl bg-card border border-emerald-500/30 space-y-1.5">
                  <div className="font-bold text-emerald-700 dark:text-emerald-400 flex items-center justify-between">
                    <span>Set: Himpunan Elemen Unik</span>
                    <span className="font-mono px-2 py-0.5 rounded bg-emerald-500/15">&#123; a, b, c &#125;</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Koleksi anggota <strong>100% unik tanpa duplikat</strong> dan tanpa nomor indeks. Sangat ampuh untuk membersihkan data ganda secara instan serta operasi irisan/gabungan Diagram Venn.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-card border border-indigo-500/30 space-y-1.5">
                  <div className="font-bold text-indigo-700 dark:text-indigo-400 flex items-center justify-between">
                    <span>Dictionary / Object: Pemetaan Key-Value</span>
                    <span className="font-mono px-2 py-0.5 rounded bg-indigo-500/15">&#123; key: val &#125;</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    Struktur asosiatif pasangan <strong>Key-Value</strong> berkunci unik. Menjadi fondasi format JSON API modern hingga tabel mini-database <em>List of Dictionaries</em>.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* SUB-BAB 2: HIMPUNAN UNIK SET — DEDUPLIKASI & DIAGRAM VENN               */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <div className={`border border-border/60 rounded-2xl bg-secondary/5 shadow-xs transition-all hover:border-emerald-500/40 ${isOpen2 ? 'overflow-visible' : 'overflow-hidden'}`}>
        <button
          type="button"
          onClick={() => setIsOpen2(!isOpen2)}
          className="group w-full text-left p-6 md:p-8 flex items-start md:items-center justify-between gap-4 bg-background cursor-pointer rounded-2xl"
        >
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-3">
              <span className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0">
                <Fingerprint className="w-6 h-6 md:w-7 md:h-7" />
              </span>
              <span>2. Himpunan Unik Set: Deduplikasi Instan &amp; Operasi Diagram Venn</span>
            </h2>
            <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Capaian: Mampu membuang data kembar dalam 1 baris dengan Set, cek keanggotaan O(1), serta mengoperasikan Union/Intersection/Difference.</span>
            </div>
          </div>
          <div className={`p-2 rounded-full bg-secondary/80 text-muted-foreground transition-transform duration-300 shrink-0 ${isOpen2 ? 'rotate-180 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300' : 'group-hover:bg-secondary'}`}>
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
              <p>
                Dalam pengolahan data nyata (misalnya log pengunjung, daftar email pendaftar, atau tag artikel), data duplikat sering muncul. Daripada memeriksa satu per satu dengan perulangan bersarang (<code className="font-mono font-bold">O(n&sup2;)</code>), struktur data <strong>Set</strong> menyaring nilai kembar secara otomatis di tingkat mesin!
              </p>

              {/* Tabel Ringkas Operasi Set Dwibahasa */}
              <div className="overflow-x-auto rounded-2xl border border-border bg-card">
                <table className="w-full text-left text-xs font-mono border-collapse">
                  <thead className="bg-slate-100 dark:bg-slate-900 border-b border-border text-slate-700 dark:text-slate-300 uppercase">
                    <tr>
                      <th className="p-3">Operasi Set</th>
                      <th className="p-3 text-indigo-700 dark:text-indigo-400">Python Set</th>
                      <th className="p-3 text-amber-700 dark:text-amber-400">JavaScript Set</th>
                      <th className="p-3">Karakteristik</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/70 text-slate-800 dark:text-slate-200">
                    <tr>
                      <td className="p-3 font-bold">Deduplikasi List</td>
                      <td className="p-3">unik = list(set(data))</td>
                      <td className="p-3">let unik = [...new Set(data)];</td>
                      <td className="p-3 font-sans text-emerald-700 dark:text-emerald-400 font-semibold">Membuang elemen kembar seketika</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">Set Kosong (Hati-hati!)</td>
                      <td className="p-3">s = set()</td>
                      <td className="p-3">let s = new Set();</td>
                      <td className="p-3 font-sans text-amber-700 dark:text-amber-400 font-semibold">Di Python, &#123;&#125; membuat Dict kosong, bukan Set!</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">Tambah / Hapus</td>
                      <td className="p-3">s.add(x) / s.discard(x)</td>
                      <td className="p-3">s.add(x); / s.delete(x);</td>
                      <td className="p-3 font-sans text-emerald-700 dark:text-emerald-400 font-semibold">O(1) — Tanpa menggeser elemen lain</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">Cek Keanggotaan</td>
                      <td className="p-3">ada = x in s</td>
                      <td className="p-3">let ada = s.has(x);</td>
                      <td className="p-3 font-sans text-emerald-700 dark:text-emerald-400 font-semibold">O(1) Hash Lookup (jauh lebih cepat dari List!)</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">Venn (Gabung / Iris / Selisih)</td>
                      <td className="p-3">A | B, A &amp; B, A - B</td>
                      <td className="p-3">spread / filter(B.has)</td>
                      <td className="p-3 font-sans text-sky-700 dark:text-sky-400 font-semibold">Analisis irisan &amp; perbandingan dua kelompok</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Lab 1: Set Deduplicator & Diagram Venn */}
              <SetVennDeduplicatorLab />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* SUB-BAB 3: DICTIONARY (KAMUS DATA) — CRUD, .get(), & TRAVERSAL         */}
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
                <KeyRound className="w-6 h-6 md:w-7 md:h-7" />
              </span>
              <span>3. Dictionary (Kamus Data): Manipulasi Key-Value, Safe .get(), &amp; Traversal</span>
            </h2>
            <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Capaian: Mampu membedakan arah assignment Baca vs Ubah pada Dictionary, memakai .get() anti-crash, dan melakukan iterasi .items().</span>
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
              className="p-6 md:p-8 border-t border-border/60 space-y-6 text-base leading-relaxed text-slate-700 dark:text-slate-300 overflow-visible"
            >
              <p>
                Setiap kunci pada <strong>Dictionary</strong> (Python) atau <strong>Object</strong> (JavaScript) memetakan tepat satu nilai. Perhatikan bentuk penulisan keduanya beserta pembedaan mana <strong>Key (Kunci)</strong> dan mana <strong>Value (Nilai)</strong> berikut, lalu cermati <strong>posisi kamus di kiri atau kanan tanda <code className="font-mono font-bold">=</code></strong> agar operasi Baca tidak tertukar dengan Tambah/Ubah!
              </p>

              {/* Representasi Visual Gamblang Dictionary (Python) vs Object (JS): Key vs Value */}
              <DictAndObjectAnatomyVisual />

              {/* Tabel Ringkas Operasi CRUD Dictionary (Terpisah Tegas Baca vs Ubah!) */}
              <div className="overflow-x-auto rounded-2xl border border-border bg-card">
                <table className="w-full text-left text-xs font-mono border-collapse">
                  <thead className="bg-slate-100 dark:bg-slate-900 border-b border-border text-slate-700 dark:text-slate-300 uppercase">
                    <tr>
                      <th className="p-3">Operasi CRUD</th>
                      <th className="p-3 text-indigo-700 dark:text-indigo-400">Python dict</th>
                      <th className="p-3 text-amber-700 dark:text-amber-400">JavaScript Object</th>
                      <th className="p-3">Perilaku Memori RAM</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/70 text-slate-800 dark:text-slate-200">
                    <tr className="bg-teal-500/5">
                      <td className="p-3 font-bold">
                        <span>Baca Langsung</span>{' '}
                        <span className="ml-1 text-[10px] font-sans font-extrabold px-1.5 py-0.5 rounded bg-teal-500/15 text-teal-800 dark:text-teal-300">
                          Read
                        </span>
                      </td>
                      <td className="p-3 text-teal-800 dark:text-teal-300 font-bold">val = data[k]</td>
                      <td className="p-3 text-teal-800 dark:text-teal-300 font-bold">let val = data[k];</td>
                      <td className="p-3 font-sans text-amber-700 dark:text-amber-400 font-semibold">
                        O(1) — Baca nilai (data[k] di kanan &ldquo;=&rdquo;); crash KeyError jika k absen di Python
                      </td>
                    </tr>
                    <tr className="bg-emerald-500/5">
                      <td className="p-3 font-bold">
                        <span>Baca Aman</span>{' '}
                        <span className="ml-1 text-[10px] font-sans font-extrabold px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-800 dark:text-emerald-300">
                          Safe Read
                        </span>
                      </td>
                      <td className="p-3 text-emerald-800 dark:text-emerald-300 font-bold">val = data.get(k, &quot;-&quot;)</td>
                      <td className="p-3 text-emerald-800 dark:text-emerald-300 font-bold">let val = data[k] ?? &quot;-&quot;;</td>
                      <td className="p-3 font-sans text-emerald-700 dark:text-emerald-400 font-semibold">
                        O(1) — Anti-crash! Mengembalikan default jika kunci tidak ditemukan
                      </td>
                    </tr>
                    <tr className="bg-indigo-500/5">
                      <td className="p-3 font-bold">
                        <span>Tambah / Ubah</span>{' '}
                        <span className="ml-1 text-[10px] font-sans font-extrabold px-1.5 py-0.5 rounded bg-indigo-500/15 text-indigo-800 dark:text-indigo-300">
                          Create / Update
                        </span>
                      </td>
                      <td className="p-3 text-indigo-800 dark:text-indigo-300 font-bold">data[k] = val</td>
                      <td className="p-3 text-indigo-800 dark:text-indigo-300 font-bold">data[k] = val;</td>
                      <td className="p-3 font-sans text-indigo-700 dark:text-indigo-400 font-semibold">
                        O(1) — data[k] di kiri &ldquo;=&rdquo;: menambah kunci baru atau menimpa kunci lama
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">
                        <span>Hapus Kunci</span>{' '}
                        <span className="ml-1 text-[10px] font-sans font-extrabold px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-800 dark:text-rose-300">
                          Delete
                        </span>
                      </td>
                      <td className="p-3">data.pop(k)</td>
                      <td className="p-3">delete data[k];</td>
                      <td className="p-3 font-sans text-rose-700 dark:text-rose-400 font-semibold">O(1) — Menghapus pasangan key-value langsung</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">
                        <span>Iterasi Key-Value</span>{' '}
                        <span className="ml-1 text-[10px] font-sans font-extrabold px-1.5 py-0.5 rounded bg-purple-500/15 text-purple-800 dark:text-purple-300">
                          Traversal
                        </span>
                      </td>
                      <td className="p-3">for k, v in data.items():</td>
                      <td className="p-3">for (const [k, v] of Object.entries(data))</td>
                      <td className="p-3 font-sans text-slate-700 dark:text-slate-300 font-semibold">O(n) — Mengunjungi seluruh pasangan kunci dan nilai</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Klarifikasi Arah Assignment & Kunci Unik */}
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3 text-xs md:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="font-extrabold text-amber-900 dark:text-amber-300">
                    Arah Assignment (&ldquo;=&rdquo;) &amp; Aturan Kunci Unik pada Dictionary:
                  </div>
                  <p>
                    Pada <strong className="text-teal-800 dark:text-teal-300">Baca</strong> (<code className="font-mono font-bold">val = data[&quot;ipk&quot;]</code>), <code className="font-mono font-bold">data[&quot;ipk&quot;]</code> ada di <strong>kanan (RHS)</strong> untuk diambil nilainya. Sebaliknya pada <strong className="text-indigo-800 dark:text-indigo-300">Tambah / Ubah</strong> (<code className="font-mono font-bold">data[&quot;ipk&quot;] = 3.95</code>), <code className="font-mono font-bold">data[&quot;ipk&quot;]</code> berada di <strong>kiri (LHS)</strong>: bila kunci belum ada akan dibuat entri baru, dan bila kunci sudah ada maka nilai lamanya ditimpa.
                  </p>
                </div>
              </div>

              {/* Lab 2: Dictionary CRUD & Safe .get() */}
              <DictCrudAndSafeGetLab />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* SUB-BAB 4: LIST OF DICTIONARIES (MINI-DB) & 4 REPRESENTASI BAKU         */}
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
                <Table2 className="w-6 h-6 md:w-7 md:h-7" />
              </span>
              <span>4. Puncak Terapan: List of Dictionaries (Mini-Database) &amp; Pencarian SESE</span>
            </h2>
            <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Capaian: Mampu memodelkan tabel data dunia nyata dengan List of Dictionaries serta merancang filter &amp; pencarian SESE 4 representasi.</span>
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
              className="p-6 md:p-8 border-t border-border/60 space-y-6 text-base leading-relaxed text-slate-700 dark:text-slate-300 overflow-visible"
            >
              <p>
                Dalam aplikasi dunia nyata (e-commerce, SIAKAD kampus, atau REST API JSON), data tidak pernah berdiri sebagai satu record saja melainkan <strong>daftar dari banyak record</strong>. Di sinilah kekuatan <strong>Bab 11 (List)</strong> dan <strong>Bab 12 (Dictionary)</strong> bersatu membentuk <strong>List of Dictionaries</strong>: List menyusun baris-baris rekaman secara berurutan (<code className="font-mono font-bold">[0], [1], ...</code>), sedangkan tiap Dictionary memberi nama kolom bermakna (<code className="font-mono font-bold">&quot;nim&quot;, &quot;nama&quot;, &quot;ipk&quot;</code>).
              </p>

              {/* Lab 3: Mini-Database Table vs JSON */}
              <ListOfDictsDatabaseLab />

              {/* Matriks 4 Representasi Baku 2-Kolom */}
              <AssocSearchRepresentationMatrix />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* SUB-BAB 5: JEBAKAN MEMORI ASOSIATIF & JEMBATAN KE BAB 13                */}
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
              <span>5. Jebakan Memori Asosiatif (KeyError, Unhashable Key, &amp; Deep Copy)</span>
            </h2>
            <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Capaian: Mampu mencegah crash KeyError, memahami mengapa Tuple valid jadi Key namun List ditolak, serta membedakan Shallow vs Deep Copy.</span>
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
              className="p-6 md:p-8 border-t border-border/60 space-y-6 text-base leading-relaxed text-slate-700 dark:text-slate-300 overflow-visible"
            >
              <p>
                Meskipun praktis, penggunaan Dictionary dan Set menyimpan tiga jebakan klasik: <strong>kunci yang belum terdaftar (<code className="font-mono">KeyError</code> / <code className="font-mono">undefined</code>)</strong>, pemakaian tipe <em>mutable</em> seperti List sebagai kunci (<code className="font-mono">TypeError: unhashable type</code>), serta efek <strong>Shallow Copy</strong> saat kamus menyimpan List bersarang di dalamnya.
              </p>

              {/* Lab 4: Klinik Jebakan Asosiatif */}
              <AssociativePitfallClinicLab />

              {/* Jembatan Pedagogis (Cliffhanger) ke Bab 13: Fungsi Dasar */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-fuchsia-500/10 border-2 border-purple-500/30 space-y-3">
                <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300 font-bold text-sm">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                  <span>Jembatan Menuju Bab 13: Saat Kode Pengolah Data Membesar — Modularitas Fungsi Dasar</span>
                </div>
                <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  Pada <strong>Pertemuan 12</strong> ini, Anda telah mampu menyimpan data kompleks ke dalam tabel <em>List of Dictionaries</em>. Namun bayangkan jika di 10 bagian program kita harus menuliskan ulang blok perulangan cetak tabel, filter IPK, dan tampilan menu header berulang-ulang—kode menjadi raksasa monolitik dan sulit dirawat!
                </p>
                <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  Untuk membungkus blok logika berulang menjadi sub-program yang rapi (<em>Don&apos;t Repeat Yourself</em> / <em>Top-Down Design</em>), kita akan membedahnya pada materi selanjutnya: <strong className="text-purple-700 dark:text-purple-400">Pertemuan 13: Fungsi Dasar &amp; Top-Down Design (Procedure &amp; Call-and-Return)</strong>!
                </p>
                <div className="pt-2 flex items-center justify-between text-xs font-semibold text-purple-700 dark:text-purple-300">
                  <span>Kompetensi Bab 12 Selesai: Dictionary, Set, &amp; List of Dictionaries</span>
                  <span className="flex items-center gap-1 font-bold">
                    <span>Materi Selanjutnya: Fungsi Dasar</span>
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
