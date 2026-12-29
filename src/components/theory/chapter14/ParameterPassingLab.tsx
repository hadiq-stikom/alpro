'use client';

import React, { useState } from 'react';
import {
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  Info,
  ArrowUp,
  Layers,
} from 'lucide-react';

type SectionTab = 'posisi' | 'default' | 'keyword-variadic';
type Lang = 'python' | 'javascript';

export default function ParameterPassingLab() {
  const [tab, setTab] = useState<SectionTab>('posisi');
  const [lang, setLang] = useState<Lang>('python');
  const [swapBagi, setSwapBagi] = useState<boolean>(false);
  const [pangkatWithN, setPangkatWithN] = useState<boolean>(false);

  return (
    <div className="w-full rounded-3xl border-2 border-indigo-500/30 dark:border-indigo-500/20 bg-card dark:bg-slate-950 p-5 md:p-7 shadow-lg dark:shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-6">
      {/* Header + Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-border/70">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 font-mono text-xs font-bold border border-indigo-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>A.2 – A.4 Pendalaman Pemetaan Posisi, Nilai Default, Keyword &amp; Variadic</span>
          </div>
          <h3 className="text-lg md:text-2xl font-black text-slate-900 dark:text-slate-100">
            Diagram Lanjutan Pemetaan Argumen (Bawah) &rarr; Parameter (Atas)
          </h3>
        </div>

        <div className="flex items-center rounded-xl bg-slate-100 dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-800 text-xs font-bold">
          <button
            type="button"
            onClick={() => setLang('python')}
            className={`px-3 py-1.5 rounded-lg cursor-pointer transition-all ${
              lang === 'python' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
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

      {/* Navigasi Sub-Bagian A.2 - A.4 */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'posisi', label: 'A.2 Pemetaan Posisi (3 Param)' },
          { id: 'default', label: 'A.3 Jumlah Argumen & Default' },
          { id: 'keyword-variadic', label: 'A.4 Argumen Bernama & Bebas (*args)' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id as SectionTab)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer border transition-all ${
              tab === item.id
                ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                : 'bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-border hover:border-indigo-400'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* ===================================================================== */}
      {/* A.2 ATURAN PEMETAAN BERDASARKAN POSISI                                */}
      {/* ===================================================================== */}
      {tab === 'posisi' && (
        <div className="space-y-5">
          <div className="p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/80 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
            Secara bawaan, <strong>argumen pertama</strong> mengisi <strong>parameter pertama</strong>, argumen kedua mengisi parameter kedua, dan seterusnya. Argumen berupa variabel juga <strong>boleh memiliki nama berbeda</strong> dari parameternya (<code className="font-mono font-bold">p, l, t</code> &rarr; <code className="font-mono font-bold">panjang, lebar, tinggi</code>).
          </div>

          {/* DIAGRAM SVG 3 PARAMETER: DEFINISI VOLUME (ATAS) <- PEMANGGILAN (BAWAH) */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/60 p-4 overflow-x-auto">
            <div className="min-w-[620px]">
              <svg viewBox="0 0 700 242" className="w-full max-w-[760px] mx-auto h-auto">
                <defs>
                  <marker id="vol-orange" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <polygon points="0 0, 8 4, 0 8" fill="#c2410c" />
                  </marker>
                  <marker id="vol-blue" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <polygon points="0 0, 8 4, 0 8" fill="#0284c7" />
                  </marker>
                  <marker id="vol-green" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <polygon points="0 0, 8 4, 0 8" fill="#15803d" />
                  </marker>
                </defs>

                {/* KOTAK ATAS: DEFINISI VOLUME */}
                <rect x="16" y="10" width="668" height="72" rx="12" className="fill-white dark:fill-slate-950 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
                <text x="32" y="29" className="fill-slate-500 dark:fill-slate-400 font-bold text-[10.5px] uppercase tracking-wider">
                  DEFINISI &middot; {lang === 'python' ? 'Python' : 'JavaScript'}
                </text>

                <text x="234" y="59" textAnchor="end" className="fill-slate-900 dark:fill-slate-100 font-mono font-semibold text-[15px]">
                  {lang === 'python' ? 'def volume(' : 'function volume('}
                </text>

                <rect x="240" y="39" width="76" height="27" rx="9" className="fill-orange-50 dark:fill-orange-950/70 stroke-orange-600 dark:stroke-orange-400" strokeWidth="1.8" />
                <text x="278" y="57.5" textAnchor="middle" className="fill-orange-800 dark:fill-orange-200 font-mono font-black text-[14.5px]">panjang</text>
                <text x="321" y="59" className="fill-slate-900 dark:fill-slate-100 font-mono font-bold text-[15px]">,</text>

                <rect x="334" y="39" width="58" height="27" rx="9" className="fill-sky-50 dark:fill-sky-950/70 stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.8" />
                <text x="363" y="57.5" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 font-mono font-black text-[14.5px]">lebar</text>
                <text x="397" y="59" className="fill-slate-900 dark:fill-slate-100 font-mono font-bold text-[15px]">,</text>

                <rect x="410" y="39" width="66" height="27" rx="9" className="fill-emerald-50 dark:fill-emerald-950/70 stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.8" />
                <text x="443" y="57.5" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-200 font-mono font-black text-[14.5px]">tinggi</text>
                <text x="481" y="59" textAnchor="start" className="fill-slate-900 dark:fill-slate-100 font-mono font-semibold text-[15px]">
                  {lang === 'python' ? '): ...' : ') { ... }'}
                </text>

                {/* GARIS SIKU BERTINGKAT ORTOGONAL */}
                <path d="M 271 186 L 271 114 L 278 114 L 278 69" fill="none" stroke="#c2410c" strokeWidth="2.3" markerEnd="url(#vol-orange)" />
                <path d="M 322 186 L 322 126 L 363 126 L 363 69" fill="none" stroke="#0284c7" strokeWidth="2.3" markerEnd="url(#vol-blue)" />
                <path d="M 374 186 L 374 138 L 443 138 L 443 69" fill="none" stroke="#15803d" strokeWidth="2.3" markerEnd="url(#vol-green)" />

                {/* KOTAK BAWAH: PEMANGGILAN */}
                <rect x="16" y="158" width="668" height="72" rx="12" className="fill-white dark:fill-slate-950 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
                <text x="32" y="177" className="fill-slate-500 dark:fill-slate-400 font-bold text-[10.5px] uppercase tracking-wider">PEMANGGILAN</text>
                <text x="254" y="206" textAnchor="end" className="fill-slate-900 dark:fill-slate-100 font-mono font-semibold text-[15px]">
                  {lang === 'python' ? 'v = volume(' : 'let v = volume('}
                </text>

                <rect x="260" y="187" width="22" height="26" rx="7" className="fill-orange-50 dark:fill-orange-950/70 stroke-orange-600 dark:stroke-orange-400" strokeWidth="1.8" />
                <text x="271" y="205" textAnchor="middle" className="fill-orange-800 dark:fill-orange-200 font-mono font-black text-[14.5px]">p</text>
                <text x="288" y="206" className="fill-slate-900 dark:fill-slate-100 font-mono font-bold text-[15px]">,</text>

                <rect x="311" y="187" width="22" height="26" rx="7" className="fill-sky-50 dark:fill-sky-950/70 stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.8" />
                <text x="322" y="205" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 font-mono font-black text-[14.5px]">l</text>
                <text x="339" y="206" className="fill-slate-900 dark:fill-slate-100 font-mono font-bold text-[15px]">,</text>

                <rect x="363" y="187" width="22" height="26" rx="7" className="fill-emerald-50 dark:fill-emerald-950/70 stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.8" />
                <text x="374" y="205" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-200 font-mono font-black text-[14.5px]">t</text>
                <text x="390" y="206" textAnchor="start" className="fill-slate-900 dark:fill-slate-100 font-mono font-semibold text-[15px]">
                  {lang === 'python' ? ')' : ');'}
                </text>
              </svg>
            </div>
          </div>

          {/* Uji Interaktif Urutan Menentukan Makna */}
          <div className="rounded-2xl border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs sm:text-sm font-black text-amber-900 dark:text-amber-200 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span>Urutan Menentukan Makna: Uji Pertukaran pada Function bagi(a, b) = a / b</span>
              </div>
              <button
                type="button"
                onClick={() => setSwapBagi((v) => !v)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-all ${
                  swapBagi
                    ? 'bg-rose-600 text-white border-rose-700'
                    : 'bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 border-amber-400'
                }`}
              >
                {swapBagi ? 'Uji bagi(2, 10) -> Kembalikan bagi(10, 2)' : 'Tukar Urutan Jadi bagi(2, 10)'}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
              <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="text-slate-500 dark:text-slate-400 font-sans font-bold mb-1">Pemanggilan:</div>
                <div className="font-black text-slate-900 dark:text-slate-100">
                  {swapBagi ? 'bagi(2, 10)' : 'bagi(10, 2)'}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <div className="text-slate-500 dark:text-slate-400 font-sans font-bold mb-1">Pemetaan Parameter:</div>
                <div className="font-bold text-indigo-700 dark:text-indigo-300">
                  {swapBagi ? 'a = 2,  b = 10' : 'a = 10,  b = 2'}
                </div>
              </div>
              <div
                className={`p-3 rounded-xl border ${
                  swapBagi
                    ? 'bg-rose-500/15 border-rose-500/40 text-rose-800 dark:text-rose-200'
                    : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-800 dark:text-emerald-200'
                }`}
              >
                <div className="font-sans font-bold mb-1">Hasil a / b:</div>
                <div className="font-black text-sm">{swapBagi ? '0.2  (Nilai Berbalik!)' : '5'}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* A.3 JUMLAH ARGUMEN DAN NILAI DEFAULT                                  */}
      {/* ===================================================================== */}
      {tab === 'default' && (
        <div className="space-y-5">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-3 font-bold">Situasi Pemanggilan</th>
                  <th className="p-3 font-bold">Python</th>
                  <th className="p-3 font-bold">JavaScript</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-950">
                <tr>
                  <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">Argumen kurang (tanpa default)</td>
                  <td className="p-3 font-mono text-rose-700 dark:text-rose-400 font-bold">Error: TypeError</td>
                  <td className="p-3 text-slate-700 dark:text-slate-300">Parameter bernilai <code className="font-mono font-bold text-amber-700 dark:text-amber-300">undefined</code></td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">Argumen berlebih</td>
                  <td className="p-3 font-mono text-rose-700 dark:text-rose-400 font-bold">Error: TypeError</td>
                  <td className="p-3 text-slate-700 dark:text-slate-300">Argumen lebih diabaikan oleh parameter</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="p-4 rounded-xl border-l-4 border-l-emerald-600 border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/70 space-y-1">
            <div className="text-xs font-black text-slate-900 dark:text-slate-100">
              Definisi — Parameter default
            </div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Parameter yang memiliki nilai cadangan, dipakai jika argumennya tidak diberikan saat pemanggilan.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/60 p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <ArrowUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Simulasi Pemanggilan: {lang === 'python' ? 'pangkat(x, n=2)' : 'pangkat(x, n = 2)'}</span>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setPangkatWithN(false)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                    !pangkatWithN
                      ? 'bg-emerald-600 text-white border-emerald-700'
                      : 'bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                  }`}
                >
                  pangkat(5) &rarr; Pakai Default
                </button>
                <button
                  type="button"
                  onClick={() => setPangkatWithN(true)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                    pangkatWithN
                      ? 'bg-indigo-600 text-white border-indigo-700'
                      : 'bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                  }`}
                >
                  pangkat(5, 3) &rarr; Timpa Default
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-8 overflow-x-auto">
                <svg viewBox="0 0 560 220" className="w-full h-auto min-w-[460px]">
                  <defs>
                    <marker id="def-x" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                      <polygon points="0 0, 8 4, 0 8" fill="#c2410c" />
                    </marker>
                    <marker id="def-n" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                      <polygon points="0 0, 8 4, 0 8" fill="#0284c7" />
                    </marker>
                  </defs>

                  <rect x="10" y="8" width="540" height="72" rx="12" className="fill-white dark:fill-slate-950 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
                  <text x="24" y="27" className="fill-slate-500 dark:fill-slate-400 font-bold text-[10px] uppercase">
                    DEFINISI &middot; {lang === 'python' ? 'Python' : 'JavaScript'}
                  </text>
                  <text x="220" y="57" textAnchor="end" className="fill-slate-900 dark:fill-slate-100 font-mono font-semibold text-[14.5px]">
                    {lang === 'python' ? 'def pangkat(' : 'function pangkat('}
                  </text>
                  <rect x="226" y="38" width="26" height="26" rx="7" className="fill-orange-50 dark:fill-orange-950/70 stroke-orange-600" strokeWidth="1.8" />
                  <text x="239" y="56" textAnchor="middle" className="fill-orange-800 dark:fill-orange-200 font-mono font-black text-[14px]">x</text>
                  <text x="258" y="57" className="fill-slate-900 dark:fill-slate-100 font-mono font-bold text-[14.5px]">,</text>

                  <rect x="274" y="38" width="54" height="26" rx="7" className="fill-sky-50 dark:fill-sky-950/70 stroke-sky-600" strokeWidth="1.8" />
                  <text x="301" y="56" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 font-mono font-black text-[14px]">n=2</text>
                  <text x="334" y="57" textAnchor="start" className="fill-slate-900 dark:fill-slate-100 font-mono font-semibold text-[14.5px]">
                    {lang === 'python' ? '): print(x ** n)' : ') { console.log(x ** n); }'}
                  </text>

                  <path d="M 239 170 L 239 67" fill="none" stroke="#c2410c" strokeWidth="2.3" markerEnd="url(#def-x)" />

                  {pangkatWithN ? (
                    <path d="M 284 170 L 284 118 L 301 118 L 301 67" fill="none" stroke="#0284c7" strokeWidth="2.3" markerEnd="url(#def-n)" />
                  ) : (
                    <g>
                      <rect x="280" y="96" width="128" height="22" rx="8" className="fill-amber-100 dark:fill-amber-950 stroke-amber-500" strokeWidth="1.2" />
                      <text x="344" y="110.5" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 font-mono font-bold text-[10px]">
                        Pakai Cadangan n = 2
                      </text>
                      <path d="M 301 96 L 301 68" fill="none" stroke="#d97706" strokeWidth="2.2" strokeDasharray="4 3" markerEnd="url(#def-n)" />
                    </g>
                  )}

                  <rect x="10" y="144" width="540" height="68" rx="12" className="fill-white dark:fill-slate-950 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
                  <text x="24" y="162" className="fill-slate-500 dark:fill-slate-400 font-bold text-[10px] uppercase">PEMANGGILAN</text>
                  <text x="220" y="191" textAnchor="end" className="fill-slate-900 dark:fill-slate-100 font-mono font-semibold text-[14.5px]">pangkat(</text>
                  <rect x="226" y="172" width="26" height="26" rx="7" className="fill-orange-50 dark:fill-orange-950/70 stroke-orange-600" strokeWidth="1.8" />
                  <text x="239" y="190" textAnchor="middle" className="fill-orange-800 dark:fill-orange-200 font-mono font-black text-[14px]">5</text>

                  {pangkatWithN ? (
                    <>
                      <text x="258" y="191" className="fill-slate-900 dark:fill-slate-100 font-mono font-bold text-[14.5px]">,</text>
                      <rect x="272" y="172" width="24" height="26" rx="7" className="fill-sky-50 dark:fill-sky-950/70 stroke-sky-600" strokeWidth="1.8" />
                      <text x="284" y="190" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 font-mono font-black text-[14px]">3</text>
                      <text x="302" y="191" className="fill-slate-900 dark:fill-slate-100 font-mono font-semibold text-[14.5px]">
                        {lang === 'python' ? ')' : ');'}
                      </text>
                    </>
                  ) : (
                    <text x="256" y="191" className="fill-slate-900 dark:fill-slate-100 font-mono font-semibold text-[14.5px]">
                      {lang === 'python' ? ')' : ');'}
                    </text>
                  )}
                </svg>
              </div>

              <div className="md:col-span-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 p-4 space-y-2">
                <div className="text-xs font-bold text-emerald-900 dark:text-emerald-200">Output Layar:</div>
                <div className="font-mono text-2xl font-black text-emerald-700 dark:text-emerald-300">
                  {pangkatWithN ? '125' : '25'}
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {pangkatWithN
                    ? 'Nilai cadangan n=2 digantikan oleh argumen 3 (5 ** 3 = 125).'
                    : 'Karena argumen ke-2 tidak diberikan, n memakai nilai cadangan 2 (5 ** 2 = 25).'}
                </p>
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-2.5 text-xs text-slate-800 dark:text-slate-200">
            <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong>Aturan Kanan Parameter Default:</strong> Parameter default wajib ditulis di <strong>sebelah kanan</strong> parameter wajib (misal <code className="font-mono font-bold">def pangkat(x, n=2):</code> benar; <code className="font-mono font-bold text-rose-700 dark:text-rose-400">def pangkat(n=2, x):</code> memicu <code className="font-mono font-bold">SyntaxError</code> di Python).
            </span>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* A.4 ARGUMEN BERNAMA & ARGUMEN BERJUMLAH BEBAS                         */}
      {/* ===================================================================== */}
      {tab === 'keyword-variadic' && (
        <div className="space-y-5">
          <div className="p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/80 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
            Python mendukung <strong>keyword argument</strong> secara langsung. JavaScript tidak memilikinya secara bawaan, tetapi dapat menirunya menggunakan <strong>destructuring objek</strong>. Keduanya juga dapat menampung argumen berjumlah bebas (<code className="font-mono font-bold">*angka</code> / <code className="font-mono font-bold">...angka</code>).
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/60 p-4 overflow-x-auto">
            <div className="min-w-[600px]">
              <svg viewBox="0 0 680 232" className="w-full max-w-[740px] mx-auto h-auto">
                <defs>
                  <marker id="kw-orange" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <polygon points="0 0, 8 4, 0 8" fill="#c2410c" />
                  </marker>
                  <marker id="kw-blue" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <polygon points="0 0, 8 4, 0 8" fill="#0284c7" />
                  </marker>
                </defs>

                <rect x="18" y="10" width="644" height="72" rx="12" className="fill-white dark:fill-slate-950 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
                <text x="34" y="29" className="fill-slate-500 dark:fill-slate-400 font-bold text-[10.5px] uppercase tracking-wider">
                  DEFINISI &middot; {lang === 'python' ? 'Python' : 'JavaScript (Destructuring Object)'}
                </text>
                <text x="278" y="59" textAnchor="end" className="fill-slate-900 dark:fill-slate-100 font-mono font-semibold text-[15px]">
                  {lang === 'python' ? 'def data(' : 'function data({ '}
                </text>
                <rect x="284" y="39" width="54" height="27" rx="9" className="fill-orange-50 dark:fill-orange-950/70 stroke-orange-600" strokeWidth="1.8" />
                <text x="311" y="57.5" textAnchor="middle" className="fill-orange-800 dark:fill-orange-200 font-mono font-black text-[14.5px]">nama</text>
                <text x="344" y="59" className="fill-slate-900 dark:fill-slate-100 font-mono font-bold text-[15px]">,</text>
                <rect x="358" y="39" width="54" height="27" rx="9" className="fill-sky-50 dark:fill-sky-950/70 stroke-sky-600" strokeWidth="1.8" />
                <text x="385" y="57.5" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 font-mono font-black text-[14.5px]">umur</text>
                <text x="418" y="59" className="fill-slate-900 dark:fill-slate-100 font-mono font-semibold text-[15px]">
                  {lang === 'python' ? '): ...' : ' }) { ... }'}
                </text>

                <path d="M 275 178 L 275 114 L 385 114 L 385 69" fill="none" stroke="#0284c7" strokeWidth="2.3" markerEnd="url(#kw-blue)" />
                <path d="M 398 178 L 398 132 L 311 132 L 311 69" fill="none" stroke="#c2410c" strokeWidth="2.3" markerEnd="url(#kw-orange)" />

                <rect x="18" y="150" width="644" height="72" rx="12" className="fill-white dark:fill-slate-950 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
                <text x="34" y="169" className="fill-slate-500 dark:fill-slate-400 font-bold text-[10.5px] uppercase tracking-wider">
                  PEMANGGILAN (URUTAN DIACAK TETAP AKURAT)
                </text>
                <text x="224" y="198" textAnchor="end" className="fill-slate-900 dark:fill-slate-100 font-mono font-semibold text-[14.5px]">
                  {lang === 'python' ? 'data(' : 'data({ '}
                </text>
                <rect x="230" y="179" width="90" height="26" rx="7" className="fill-sky-50 dark:fill-sky-950/70 stroke-sky-600" strokeWidth="1.8" />
                <text x="275" y="197" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 font-mono font-black text-[13.5px]">
                  {lang === 'python' ? 'umur=19' : 'umur: 19'}
                </text>
                <text x="326" y="198" className="fill-slate-900 dark:fill-slate-100 font-mono font-bold text-[14.5px]">,</text>
                <rect x="340" y="179" width="116" height="26" rx="7" className="fill-orange-50 dark:fill-orange-950/70 stroke-orange-600" strokeWidth="1.8" />
                <text x="398" y="197" textAnchor="middle" className="fill-orange-800 dark:fill-orange-200 font-mono font-black text-[13.5px]">
                  {lang === 'python' ? 'nama="Ani"' : 'nama: "Ani"'}
                </text>
                <text x="462" y="198" className="fill-slate-900 dark:fill-slate-100 font-mono font-semibold text-[14.5px]">
                  {lang === 'python' ? ')' : ' });'}
                </text>
              </svg>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-black text-indigo-700 dark:text-indigo-300">
                <Layers className="w-4 h-4" />
                <span>Python: Keyword &amp; Variadic (*angka)</span>
              </div>
              <pre className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 font-mono text-xs text-slate-900 dark:text-slate-100 overflow-x-auto leading-relaxed">
{`def data(nama, umur):
    print(nama, umur)
data(umur=19, nama="Ani")

def total(*angka):
    print(sum(angka))
total(1, 2, 3)   # 6`}
              </pre>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-black text-amber-700 dark:text-amber-300">
                <Layers className="w-4 h-4" />
                <span>JavaScript: Object &amp; Rest (...angka)</span>
              </div>
              <pre className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 font-mono text-xs text-slate-900 dark:text-slate-100 overflow-x-auto leading-relaxed">
{`function data({ nama, umur }) {
    console.log(nama, umur);
}
data({ umur: 19, nama: "Ani" });

function total(...angka) {
    console.log(angka.reduce((a, b) => a + b, 0));
}
total(1, 2, 3);  // 6`}
              </pre>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-2 text-xs font-semibold text-emerald-900 dark:text-emerald-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>
              Parameter variadic (<code className="font-mono font-bold">*angka</code> menjadi tuple di Python; <code className="font-mono font-bold">...angka</code> menjadi array di JS) menerima argumen dalam jumlah berapa pun secara fleksibel.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
