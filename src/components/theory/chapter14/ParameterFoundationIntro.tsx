'use client';

import React, { useState } from 'react';
import {
  HelpCircle,
  CheckCircle2,
  XCircle,
  Layers,
  ShieldCheck,
  Sparkles,
  BookMarked,
  Code2,
} from 'lucide-react';

type Lang = 'python' | 'javascript';
type WhyMode = 'tanpa' | 'dengan';
type ExampleKind = 'sapa' | 'tambah';

export default function ParameterFoundationIntro() {
  const [lang, setLang] = useState<Lang>('python');
  const [whyMode, setWhyMode] = useState<WhyMode>('dengan');
  const [exampleKind, setExampleKind] = useState<ExampleKind>('tambah');

  return (
    <div className="space-y-6">
      {/* Header A.1 + Switcher Bahasa Global Bagian A.1 */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-teal-200 dark:border-teal-900/60 bg-slate-50/80 dark:bg-slate-900/80 p-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-teal-100 dark:bg-teal-950/80 text-teal-700 dark:text-teal-300">
            <BookMarked className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-slate-100">
              A.1 Pengenalan Parameter: Definisi, Kebutuhan, Aturan &amp; Contoh
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Ikuti keempat langkah secara berurutan dari konsep dasar hingga diagram deklarasi &amp; pemanggilan.
            </p>
          </div>
        </div>

        <div className="flex items-center rounded-xl bg-white dark:bg-slate-950 p-1 border border-slate-200 dark:border-slate-800 text-xs font-bold">
          <button
            type="button"
            onClick={() => setLang('python')}
            className={`px-3 py-1.5 rounded-lg cursor-pointer transition-all ${
              lang === 'python' ? 'bg-teal-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Python
          </button>
          <button
            type="button"
            onClick={() => setLang('javascript')}
            className={`px-3 py-1.5 rounded-lg cursor-pointer transition-all ${
              lang === 'javascript' ? 'bg-amber-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            JavaScript
          </button>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* 1. DEFINISI PARAMETER DAN ARGUMEN                                       */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-5 space-y-3 shadow-xs">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase bg-indigo-100 dark:bg-indigo-950/80 text-indigo-800 dark:text-indigo-200 border border-indigo-200 dark:border-indigo-800">
          <span>1. Definisi Parameter dan Argumen</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl border-l-4 border-l-orange-600 border border-slate-200 dark:border-slate-800 bg-orange-50/40 dark:bg-orange-950/20 space-y-1">
            <div className="text-xs sm:text-sm font-black text-slate-900 dark:text-slate-100">
              Parameter (Parameter Formal)
            </div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Variabel yang dituliskan di dalam kurung pada <strong>deklarasi / definisi function</strong> sebagai wadah penampung data masukan.
            </p>
          </div>

          <div className="p-4 rounded-xl border-l-4 border-l-sky-600 border border-slate-200 dark:border-slate-800 bg-sky-50/40 dark:bg-sky-950/20 space-y-1">
            <div className="text-xs sm:text-sm font-black text-slate-900 dark:text-slate-100">
              Argumen (Parameter Aktual)
            </div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Nilai nyata, variabel, atau ekspresi yang dikirimkan di dalam kurung pada saat <strong>function dipanggil</strong>.
            </p>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* 2. KENAPA PARAMETER DIBUTUHKAN (KAPAN DIPERLUKAN VS TIDAK)              */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-5 space-y-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>2. Kenapa Parameter Dibutuhkan (Kapan Diperlukan vs Tidak)</span>
          </div>

          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold">
            <button
              type="button"
              onClick={() => setWhyMode('tanpa')}
              className={`px-2.5 py-1 rounded-lg cursor-pointer transition-all ${
                whyMode === 'tanpa'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Tanpa Parameter (Kaku)
            </button>
            <button
              type="button"
              onClick={() => setWhyMode('dengan')}
              className={`px-2.5 py-1 rounded-lg cursor-pointer transition-all ${
                whyMode === 'dengan'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Dengan Parameter (Fleksibel)
            </button>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          Function tanpa parameter selalu bekerja dengan data yang sama setiap kali dijalankan. Parameter diperlukan agar <strong>satu function dapat dipakai berulang kali untuk banyak data berbeda tanpa menyalin ulang kode</strong>.
        </p>

        {/* Perbandingan Tanpa vs Dengan Parameter */}
        {whyMode === 'tanpa' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <pre className="lg:col-span-7 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-rose-200 dark:border-rose-800/70 font-mono text-xs text-slate-900 dark:text-slate-100 overflow-x-auto leading-relaxed">
              {lang === 'python'
                ? `def sapa_ani():\n    print("Halo, Ani")\n\ndef sapa_budi():      # Terpaksa salin function baru!\n    print("Halo, Budi")\n\nsapa_ani()\nsapa_budi()`
                : `function sapaAni() {\n    console.log("Halo, Ani");\n}\nfunction sapaBudi() { // Terpaksa salin function baru!\n    console.log("Halo, Budi");\n}\nsapaAni();\nsapaBudi();`}
            </pre>
            <div className="lg:col-span-5 p-3.5 rounded-xl bg-rose-50/80 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-xs text-rose-950 dark:text-rose-200 space-y-1.5 leading-relaxed">
              <div className="font-black flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                <span>Masalah Duplikasi Kode</span>
              </div>
              <p>
                Jika ada 100 mahasiswa, kita tidak mungkin menulis 100 prosedur berbeda (<code className="font-mono font-bold">sapa_ani()</code>, <code className="font-mono font-bold">sapa_budi()</code>, dst.).
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <pre className="lg:col-span-7 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800/70 font-mono text-xs text-slate-900 dark:text-slate-100 overflow-x-auto leading-relaxed">
              {lang === 'python'
                ? `def sapa_siapa(nama):   # 1 function untuk semua nama\n    print("Halo,", nama)\n\nsapa_siapa("Ani")       # Output: Halo, Ani\nsapa_siapa("Budi")      # Output: Halo, Budi\nsapa_siapa("Citra")     # Output: Halo, Citra`
                : `function sapaSiapa(nama) { // 1 function untuk semua nama\n    console.log("Halo,", nama);\n}\n\nsapaSiapa("Ani");       // Output: Halo, Ani\nsapaSiapa("Budi");      // Output: Halo, Budi\nsapaSiapa("Citra");     // Output: Halo, Citra`}
            </pre>
            <div className="lg:col-span-5 p-3.5 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-950 dark:text-emerald-200 space-y-1.5 leading-relaxed">
              <div className="font-black flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Analogi Mesin Pengolah / Blender</span>
              </div>
              <p>
                Mesinnya tetap satu, namun lubang masukannya (parameter <code className="font-mono font-bold">nama</code>) bisa menerima data apa pun dari pemanggil.
              </p>
            </div>
          </div>
        )}

        {/* Kapan Diperlukan vs Kapan Tidak */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          <div className="rounded-xl border border-emerald-300 dark:border-emerald-800/80 bg-emerald-50/50 dark:bg-emerald-950/20 p-3.5 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-black text-emerald-900 dark:text-emerald-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>Kapan Parameter DIPERLUKAN?</span>
            </div>
            <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
              Ketika proses atau hasil function bergantung pada <strong>data masukan yang berubah-ubah</strong> dari pemanggil (misal hitung luas sisi berbeda, hitung diskon, atau cari NIM tertentu).
            </p>
          </div>

          <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/90 dark:bg-slate-900/60 p-3.5 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-black text-slate-900 dark:text-slate-100">
              <XCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>Kapan Parameter TIDAK Diperlukan?</span>
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              Ketika tugas function <strong>selalu persis sama / tetap</strong> setiap dipanggil tanpa butuh kiriman data (misal <code className="font-mono font-bold">cetak_garis()</code>, banner header, atau mengambil konstanta tetap seperti <code className="font-mono font-bold">pi()</code>).
            </p>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* 3. ATURAN DEKLARASI DAN PEMANGGILAN                                     */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-5 space-y-4 shadow-xs">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-200 border border-amber-200 dark:border-amber-800">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>3. Aturan Deklarasi dan Pemanggilan Parameter</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs">
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
            <div className="font-black text-slate-900 dark:text-slate-100">
              a. Deklarasi (Header Function)
            </div>
            <ul className="list-disc pl-4 space-y-1 text-slate-700 dark:text-slate-300 leading-relaxed">
              <li>
                Parameter ditulis di dalam tanda kurung saat deklarasi (misal <code className="font-mono font-bold">{lang === 'python' ? 'def tambah(a, b):' : 'function tambah(a, b) {'}</code>), dipisahkan koma bila lebih dari satu.
              </li>
              <li>
                Penamaan parameter mengikuti aturan variabel valid dan tidak boleh duplikat dalam satu header.
              </li>
              <li>
                Jika memakai nilai bawaan (<em>default</em>), parameter wajib harus di <strong>kiri</strong> dan parameter default di <strong>kanan</strong>.
              </li>
            </ul>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
            <div className="font-black text-slate-900 dark:text-slate-100">
              b. Pemanggilan (Function Call)
            </div>
            <ul className="list-disc pl-4 space-y-1 text-slate-700 dark:text-slate-300 leading-relaxed">
              <li>
                Secara bawaan, pemetaan berlangsung <strong>sesuai urutan posisi</strong> dari kiri ke kanan (argumen ke-1 &rarr; parameter ke-1, dst.).
              </li>
              <li>
                Argumen boleh berupa nilai langsung (<code className="font-mono font-bold">5</code>), ekspresi (<code className="font-mono font-bold">2 + 3</code>), maupun variabel yang namanya berbeda dari parameter.
              </li>
              <li>
                <strong>Jumlah argumen wajib cocok:</strong> di Python kurang/lebih memicu <code className="font-mono font-bold text-rose-600 dark:text-rose-400">TypeError</code>; di JS parameter yang kurang bernilai <code className="font-mono font-bold">undefined</code> dan kelebihan diabaikan.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* 4. CONTOH DEKLARASI DAN PEMANGGILAN (DIAGRAM ATAS-BAWAH)                */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-5 space-y-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase bg-sky-100 dark:bg-sky-950/80 text-sky-800 dark:text-sky-200 border border-sky-200 dark:border-sky-800">
            <Code2 className="w-3.5 h-3.5" />
            <span>4. Contoh Deklarasi (Atas) dan Pemanggilan (Bawah)</span>
          </div>

          <div className="flex gap-1.5 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold">
            <button
              type="button"
              onClick={() => setExampleKind('tambah')}
              className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                exampleKind === 'tambah' ? 'bg-sky-600 text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Contoh 1: tambah(angka1, angka2)
            </button>
            <button
              type="button"
              onClick={() => setExampleKind('sapa')}
              className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                exampleKind === 'sapa' ? 'bg-sky-600 text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Contoh 2: sapa_siapa(nama)
            </button>
          </div>
        </div>

        {/* Diagram Garis Atas-Bawah Persis Model Referensi */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/60 p-4 overflow-x-auto">
          <div className="min-w-[600px]">
            {exampleKind === 'tambah' ? (
              <svg viewBox="0 0 680 232" className="w-full max-w-[740px] mx-auto h-auto">
                <defs>
                  <marker id="ex1-orange" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <polygon points="0 0, 8 4, 0 8" fill="#c2410c" />
                  </marker>
                  <marker id="ex1-blue" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <polygon points="0 0, 8 4, 0 8" fill="#0284c7" />
                  </marker>
                </defs>

                {/* KOTAK ATAS: DEKLARASI / DEFINISI */}
                <rect x="18" y="10" width="644" height="72" rx="12" className="fill-white dark:fill-slate-950 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
                <text x="34" y="29" className="fill-slate-500 dark:fill-slate-400 font-bold text-[10.5px] uppercase tracking-wider">
                  DEKLARASI (DEFINISI) &middot; {lang === 'python' ? 'Python' : 'JavaScript'}
                </text>

                <text x="248" y="59" textAnchor="end" className="fill-slate-900 dark:fill-slate-100 font-mono font-semibold text-[15px]">
                  {lang === 'python' ? 'def tambah(' : 'function tambah('}
                </text>
                <rect x="254" y="39" width="66" height="27" rx="9" className="fill-orange-50 dark:fill-orange-950/70 stroke-orange-600 dark:stroke-orange-400" strokeWidth="1.8" />
                <text x="287" y="57.5" textAnchor="middle" className="fill-orange-800 dark:fill-orange-200 font-mono font-black text-[14.5px]">angka1</text>
                <text x="325" y="59" className="fill-slate-900 dark:fill-slate-100 font-mono font-bold text-[15px]">,</text>
                <rect x="338" y="39" width="66" height="27" rx="9" className="fill-sky-50 dark:fill-sky-950/70 stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.8" />
                <text x="371" y="57.5" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 font-mono font-black text-[14.5px]">angka2</text>
                <text x="410" y="59" textAnchor="start" className="fill-slate-900 dark:fill-slate-100 font-mono font-semibold text-[15px]">
                  {lang === 'python' ? '): ...' : ') { ... }'}
                </text>

                {/* GARIS ORTOGONAL NAIK */}
                <path d="M 301 178 L 301 128 L 287 128 L 287 69" fill="none" stroke="#c2410c" strokeWidth="2.4" markerEnd="url(#ex1-orange)" />
                <path d="M 353 178 L 353 118 L 371 118 L 371 69" fill="none" stroke="#0284c7" strokeWidth="2.4" markerEnd="url(#ex1-blue)" />

                {/* KOTAK BAWAH: PEMANGGILAN */}
                <rect x="18" y="150" width="644" height="72" rx="12" className="fill-white dark:fill-slate-950 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
                <text x="34" y="169" className="fill-slate-500 dark:fill-slate-400 font-bold text-[10.5px] uppercase tracking-wider">PEMANGGILAN</text>
                <text x="284" y="198" textAnchor="end" className="fill-slate-900 dark:fill-slate-100 font-mono font-semibold text-[15px]">
                  {lang === 'python' ? 'hasil = tambah(' : 'let hasil = tambah('}
                </text>
                <rect x="289" y="179" width="24" height="26" rx="7" className="fill-orange-50 dark:fill-orange-950/70 stroke-orange-600 dark:stroke-orange-400" strokeWidth="1.8" />
                <text x="301" y="197" textAnchor="middle" className="fill-orange-800 dark:fill-orange-200 font-mono font-black text-[14.5px]">5</text>
                <text x="319" y="198" className="fill-slate-900 dark:fill-slate-100 font-mono font-bold text-[15px]">,</text>
                <rect x="341" y="179" width="24" height="26" rx="7" className="fill-sky-50 dark:fill-sky-950/70 stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.8" />
                <text x="353" y="197" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 font-mono font-black text-[14.5px]">3</text>
                <text x="369" y="198" textAnchor="start" className="fill-slate-900 dark:fill-slate-100 font-mono font-semibold text-[15px]">
                  {lang === 'python' ? ')' : ');'}
                </text>
              </svg>
            ) : (
              <svg viewBox="0 0 680 232" className="w-full max-w-[740px] mx-auto h-auto">
                <defs>
                  <marker id="ex2-orange" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <polygon points="0 0, 8 4, 0 8" fill="#c2410c" />
                  </marker>
                </defs>

                {/* KOTAK ATAS: DEKLARASI */}
                <rect x="18" y="10" width="644" height="72" rx="12" className="fill-white dark:fill-slate-950 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
                <text x="34" y="29" className="fill-slate-500 dark:fill-slate-400 font-bold text-[10.5px] uppercase tracking-wider">
                  DEKLARASI (DEFINISI) &middot; {lang === 'python' ? 'Python' : 'JavaScript'}
                </text>
                <text x="275" y="59" textAnchor="end" className="fill-slate-900 dark:fill-slate-100 font-mono font-semibold text-[15px]">
                  {lang === 'python' ? 'def sapa_siapa(' : 'function sapaSiapa('}
                </text>
                <rect x="281" y="39" width="56" height="27" rx="9" className="fill-orange-50 dark:fill-orange-950/70 stroke-orange-600 dark:stroke-orange-400" strokeWidth="1.8" />
                <text x="309" y="57.5" textAnchor="middle" className="fill-orange-800 dark:fill-orange-200 font-mono font-black text-[14.5px]">nama</text>
                <text x="343" y="59" textAnchor="start" className="fill-slate-900 dark:fill-slate-100 font-mono font-semibold text-[15px]">
                  {lang === 'python' ? '): print("Halo,", nama)' : ') { console.log("Halo,", nama); }'}
                </text>

                {/* GARIS ORTOGONAL NAIK */}
                <path d="M 326 178 L 326 124 L 309 124 L 309 69" fill="none" stroke="#c2410c" strokeWidth="2.4" markerEnd="url(#ex2-orange)" />

                {/* KOTAK BAWAH: PEMANGGILAN */}
                <rect x="18" y="150" width="644" height="72" rx="12" className="fill-white dark:fill-slate-950 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
                <text x="34" y="169" className="fill-slate-500 dark:fill-slate-400 font-bold text-[10.5px] uppercase tracking-wider">PEMANGGILAN</text>
                <text x="286" y="198" textAnchor="end" className="fill-slate-900 dark:fill-slate-100 font-mono font-semibold text-[15px]">
                  {lang === 'python' ? 'sapa_siapa(' : 'sapaSiapa('}
                </text>
                <rect x="292" y="179" width="68" height="26" rx="7" className="fill-orange-50 dark:fill-orange-950/70 stroke-orange-600 dark:stroke-orange-400" strokeWidth="1.8" />
                <text x="326" y="197" textAnchor="middle" className="fill-orange-800 dark:fill-orange-200 font-mono font-black text-[14.5px]">&quot;Budi&quot;</text>
                <text x="366" y="198" textAnchor="start" className="fill-slate-900 dark:fill-slate-100 font-mono font-semibold text-[15px]">
                  {lang === 'python' ? ')' : ');'}
                </text>
              </svg>
            )}
          </div>
          <p className="text-center text-xs text-slate-600 dark:text-slate-400 italic mt-2">
            Gambar 1. Garis menghubungkan argumen aktual (bawah) naik menunjuk tepat ke parameter penerima pada deklarasi function (atas).
          </p>
        </div>
      </div>
    </div>
  );
}
