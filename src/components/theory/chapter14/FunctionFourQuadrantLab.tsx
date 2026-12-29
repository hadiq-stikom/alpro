'use client';

import React, { useState } from 'react';
import {
  CornerDownLeft,
  AlertTriangle,
  CheckCircle2,
  Terminal,
  ShieldCheck,
  GitBranch,
} from 'lucide-react';

type Lang = 'python' | 'javascript';

export default function FunctionFourQuadrantLab() {
  const [lang, setLang] = useState<Lang>('python');
  const [returnMode, setReturnMode] = useState<'print' | 'return'>('print');
  const [valA, setValA] = useState<number>(5);
  const [valB, setValB] = useState<number>(3);
  const [b2Mode, setB2Mode] = useState<'early' | 'sese'>('early');
  const [scoreInput, setScoreInput] = useState<number>(75);

  const sumVal = valA + valB;
  const prodVal = valA * valB;

  return (
    <div className="space-y-6">
      {/* Header Bilingual Bagian B */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-slate-50/80 dark:bg-slate-900/80 p-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300">
            <CornerDownLeft className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-slate-100">
              Bagian B: Return Value (Nilai Kembalian) &amp; Alur Nilai Keluar
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Nilai yang dikirim function kepada pemanggilnya melalui pernyataan <code className="font-mono font-bold">return</code>.
            </p>
          </div>
        </div>

        <div className="flex items-center rounded-xl bg-white dark:bg-slate-950 p-1 border border-slate-200 dark:border-slate-800 text-xs font-bold">
          <button
            type="button"
            onClick={() => setLang('python')}
            className={`px-3 py-1.5 rounded-lg cursor-pointer transition-all ${
              lang === 'python' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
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

      {/* ===================================================================== */}
      {/* DIAGRAM RETURN VALUE PERSIS PDF: DEFINISI (ATAS) -> PEMANGGILAN (BAWAH) */}
      {/* ===================================================================== */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4 sm:p-5 space-y-4">
        <div className="p-3.5 rounded-xl border-l-4 border-l-emerald-600 border border-slate-200 dark:border-slate-800 bg-emerald-50/50 dark:bg-emerald-950/20 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
          <strong>Definisi — Return value (nilai kembalian):</strong> nilai yang dikirim function kepada pemanggilnya melalui pernyataan <code className="font-mono font-bold">return</code>. Eksekusi function berakhir saat <code className="font-mono font-bold">return</code> dijalankan.
        </div>

        <div className="rounded-xl bg-slate-50/70 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-4 overflow-x-auto">
          <div className="min-w-[580px]">
            <svg viewBox="0 0 680 245" className="w-full max-w-[740px] mx-auto h-auto">
              <defs>
                <marker id="ret-green" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                  <polygon points="0 0, 8 4, 0 8" fill="#15803d" />
                </marker>
              </defs>

              {/* KOTAK ATAS: DEFINISI FUNCTION */}
              <rect x="18" y="8" width="644" height="92" rx="12" className="fill-white dark:fill-slate-950 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
              <text x="34" y="27" className="fill-slate-500 dark:fill-slate-400 font-bold text-[10.5px] uppercase tracking-wider">
                DEFINISI &middot; {lang === 'python' ? 'Python' : 'JavaScript'}
              </text>

              <text x="155" y="50" textAnchor="start" className="fill-slate-900 dark:fill-slate-100 font-mono font-semibold text-[15px]">
                {lang === 'python' ? 'def tambah(a, b):' : 'function tambah(a, b) {'}
              </text>
              <text x="255" y="79" textAnchor="end" className="fill-slate-900 dark:fill-slate-100 font-mono font-semibold text-[15px]">
                return
              </text>
              {/* Kotak [a + b] */}
              <rect x="262" y="60" width="62" height="25" rx="6" className="fill-emerald-50 dark:fill-emerald-950/70 stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.8" />
              <text x="293" y="77.5" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-200 font-mono font-black text-[14px]">
                a + b
              </text>
              {lang === 'javascript' && (
                <>
                  <text x="328" y="79" className="fill-slate-900 dark:fill-slate-100 font-mono font-semibold text-[15px]">;</text>
                  <text x="155" y="95" className="fill-slate-900 dark:fill-slate-100 font-mono font-semibold text-[14px]">{'}'}</text>
                </>
              )}

              {/* GARIS ORTOGONAL HIJAU: [a + b] -> kanan -> turun -> kiri -> [hasil] */}
              <path
                d="M 324 72 L 560 72 L 560 132 L 194 132 L 194 180"
                fill="none"
                stroke="#15803d"
                strokeWidth="2.5"
                markerEnd="url(#ret-green)"
              />
              {/* Label nilai kembalian */}
              <rect x="315" y="109" width="160" height="20" rx="6" className="fill-emerald-50 dark:fill-emerald-950/90" />
              <text x="395" y="123" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-sans font-extrabold text-[12.5px]">
                nilai kembalian: {sumVal}
              </text>

              {/* KOTAK BAWAH: PEMANGGILAN */}
              <rect x="18" y="156" width="644" height="76" rx="12" className="fill-white dark:fill-slate-950 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
              <text x="34" y="175" className="fill-slate-500 dark:fill-slate-400 font-bold text-[10.5px] uppercase tracking-wider">
                PEMANGGILAN
              </text>

              {lang === 'javascript' && (
                <text x="156" y="206" textAnchor="end" className="fill-slate-900 dark:fill-slate-100 font-mono font-semibold text-[15px]">
                  let
                </text>
              )}

              {/* Kotak [hasil] */}
              <rect x="164" y="185" width="60" height="27" rx="6" className="fill-emerald-50 dark:fill-emerald-950/70 stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.8" />
              <text x="194" y="203.5" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-200 font-mono font-black text-[14.5px]">
                hasil
              </text>
              <text x="230" y="204.5" textAnchor="start" className="fill-slate-900 dark:fill-slate-100 font-mono font-semibold text-[15px]">
                {`= tambah(${valA}, ${valB})${lang === 'javascript' ? ';' : ''}`}
              </text>
            </svg>
          </div>
          <p className="text-center text-xs text-slate-600 dark:text-slate-400 italic mt-2">
            Gambar 2. Nilai dari ekspresi <code className="font-mono font-bold">return</code> mengalir dari definisi (atas) kembali ke pemanggil lalu disimpan pada variabel <code className="font-mono font-bold">hasil</code> (bawah).
          </p>
        </div>

        {/* ===================================================================== */}
        {/* B.1 MENAMPILKAN BERBEDA DENGAN MENGEMBALIKAN                         */}
        {/* ===================================================================== */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/60 p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h5 className="font-extrabold text-sm text-slate-900 dark:text-slate-100">
                B.1 Menampilkan Berbeda dengan Mengembalikan (<code className="font-mono text-rose-600 dark:text-rose-400">{lang === 'python' ? 'print' : 'console.log'}</code> vs <code className="font-mono text-emerald-700 dark:text-emerald-400">return</code>)
              </h5>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Function tanpa <code className="font-mono font-bold">return</code> menghasilkan <code className="font-mono font-bold">None</code> (Python) atau <code className="font-mono font-bold">undefined</code> (JavaScript).
              </p>
            </div>

            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setReturnMode('print')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                  returnMode === 'print'
                    ? 'bg-rose-600 text-white border-rose-700'
                    : 'bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                }`}
              >
                1. Pakai {lang === 'python' ? 'print()' : 'console.log()'}
              </button>
              <button
                type="button"
                onClick={() => setReturnMode('return')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                  returnMode === 'return'
                    ? 'bg-emerald-600 text-white border-emerald-700'
                    : 'bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                }`}
              >
                2. Pakai return
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
            <div className="flex items-center gap-1.5">
              <span>Nilai a:</span>
              {[5, 10].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setValA(v)}
                  className={`px-2 py-0.5 rounded font-mono border cursor-pointer ${
                    valA === v ? 'bg-indigo-600 text-white border-indigo-700' : 'bg-white dark:bg-slate-950 border-border'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <span>Nilai b:</span>
              {[3, 4].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setValB(v)}
                  className={`px-2 py-0.5 rounded font-mono border cursor-pointer ${
                    valB === v ? 'bg-indigo-600 text-white border-indigo-700' : 'bg-white dark:bg-slate-950 border-border'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <pre className="lg:col-span-6 p-3.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-900 dark:text-slate-100 leading-relaxed overflow-x-auto">
              {lang === 'python'
                ? returnMode === 'print'
                  ? `def tampil(a, b):\n    print(a + b)\n\nx = tampil(${valA}, ${valB})   # layar: ${sumVal}\nprint(x)           # None\ntotal = x * 2      # TypeError!`
                  : `def tambah(a, b):\n    return a + b\n\nx = tambah(${valA}, ${valB})   # x menyimpan ${sumVal}\ntotal = x * 2      # ${sumVal * 2} (Berhasil!)`
                : returnMode === 'print'
                ? `function tampil(a, b) {\n    console.log(a + b);\n}\n\nlet x = tampil(${valA}, ${valB}); // layar: ${sumVal}\nconsole.log(x);        // undefined\nlet total = x * 2;     // NaN!`
                : `function tambah(a, b) {\n    return a + b;\n}\n\nlet x = tambah(${valA}, ${valB}); // x menyimpan ${sumVal}\nlet total = x * 2;     // ${sumVal * 2} (Berhasil!)`}
            </pre>

            <div className="lg:col-span-6 space-y-2.5">
              <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-slate-600 dark:text-slate-400 mb-1">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Tampilan Layar (Stdout):</span>
                </div>
                <div className="font-mono font-bold text-slate-900 dark:text-slate-100">
                  {returnMode === 'print' ? `${sumVal}` : '(Tidak mencetak sebelum print(total))'}
                </div>
              </div>

              <div
                className={`p-3 rounded-xl border text-xs ${
                  returnMode === 'print'
                    ? 'bg-rose-50/80 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800'
                    : 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800'
                }`}
              >
                <div className="flex items-center gap-1.5 font-bold mb-1 text-slate-900 dark:text-slate-100">
                  {returnMode === 'print' ? (
                    <AlertTriangle className="w-4 h-4 text-rose-600" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  )}
                  <span>Isi Variabel x &amp; total = x * 2:</span>
                </div>
                <div className="font-mono font-black">
                  {returnMode === 'print'
                    ? lang === 'python'
                      ? 'x = None  ->  x * 2 memicu TypeError!'
                      : 'x = undefined  ->  x * 2 menjadi NaN!'
                    : `x = ${sumVal}  ->  total = ${sumVal * 2}`}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* B.2 RETURN MENGHENTIKAN FUNCTION (+ HARMONISASI SESE)                 */}
      {/* ===================================================================== */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-0.5">
            <h5 className="font-extrabold text-sm text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-violet-600 dark:text-violet-400" />
              <span>B.2 <code className="font-mono">return</code> Menghentikan Function &amp; Standar SESE</span>
            </h5>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Begitu <code className="font-mono font-bold">return</code> dieksekusi, eksekusi function seketika berakhir dan baris di bawahnya tidak dijalankan lagi.
            </p>
          </div>

          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold">
            <button
              type="button"
              onClick={() => setB2Mode('early')}
              className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                b2Mode === 'early' ? 'bg-violet-600 text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Fakta Bahasa (Early Return)
            </button>
            <button
              type="button"
              onClick={() => setB2Mode('sese')}
              className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                b2Mode === 'sese' ? 'bg-emerald-600 text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Standar SESE (Flowchart/CLRS)
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs font-semibold">
          <span>Uji Nilai:</span>
          {[75, 45].map((sc) => (
            <button
              key={sc}
              type="button"
              onClick={() => setScoreInput(sc)}
              className={`px-2.5 py-1 rounded-lg font-mono border cursor-pointer ${
                scoreInput === sc ? 'bg-violet-600 text-white border-violet-700' : 'bg-slate-50 dark:bg-slate-900 border-border'
              }`}
            >
              status({sc})
            </button>
          ))}
          <span className="ml-auto font-mono font-black px-3 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-200">
            Hasil: {scoreInput >= 60 ? '"Lulus"' : '"Belum lulus"'}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <pre className="lg:col-span-7 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-900 dark:text-slate-100 overflow-x-auto leading-relaxed">
            {b2Mode === 'early'
              ? lang === 'python'
                ? `def status(nilai):\n    if nilai >= 60:\n        return "Lulus"      # Langsung keluar bila >= 60!\n    return "Belum lulus"    # Hanya jalan bila < 60`
                : `function status(nilai) {\n    if (nilai >= 60) {\n        return "Lulus";     // Langsung keluar bila >= 60!\n    }\n    return "Belum lulus";   // Hanya jalan bila < 60\n}`
              : lang === 'python'
              ? `def status(nilai):\n    if nilai >= 60:\n        hasil = "Lulus"\n    else:\n        hasil = "Belum lulus"\n    return hasil            # Standar SESE: 1 pintu keluar di akhir`
              : `function status(nilai) {\n    let hasil = "Belum lulus";\n    if (nilai >= 60) {\n        hasil = "Lulus";\n    }\n    return hasil;           // Standar SESE: 1 pintu keluar di akhir\n}`}
          </pre>

          <div className="lg:col-span-5 p-3.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 text-xs text-slate-800 dark:text-slate-200 space-y-2 leading-relaxed">
            <div className="font-bold text-indigo-900 dark:text-indigo-200 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>{b2Mode === 'early' ? 'Mengapa Baris Bawah Tidak Jalan?' : 'Kapan Memakai Pola SESE?'}</span>
            </div>
            <p>
              {b2Mode === 'early'
                ? `Saat status(${scoreInput}) memicu return "Lulus", kontrol program langsung pulang ke pemanggil — baris return "Belum lulus" tidak disentuh sama sekali.`
                : 'Saat menggambar Flowchart ANSI dan menulis Pseudocode CLRS di perkuliahan Alpro, gunakan 1 variabel penampung (hasil) dan 1 return di akhir agar diagram tetap Single-Entry Single-Exit (SESE).'}
            </p>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* B.3 MENGEMBALIKAN LEBIH DARI SATU DATA                                */}
      {/* ===================================================================== */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4 sm:p-5 space-y-3">
        <div className="space-y-1">
          <h5 className="font-extrabold text-sm text-slate-900 dark:text-slate-100">
            B.3 Mengembalikan Lebih dari Satu Data (Tuple / Array Unpacking)
          </h5>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Secara teknis tetap <strong>satu paket nilai</strong> yang dikembalikan: <code className="font-mono font-bold">tuple</code> di Python atau <code className="font-mono font-bold">array/object</code> di JavaScript, lalu langsung diurai (*unpacking*).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
            <div className="text-xs font-black text-indigo-700 dark:text-indigo-300">Python (Tuple Unpacking)</div>
            <pre className="font-mono text-xs text-slate-900 dark:text-slate-100 overflow-x-auto leading-relaxed">
{`def hitung(a, b):
    return a + b, a * b   # Otomatis jadi tuple

jml, kali = hitung(${valA}, ${valB})
# jml = ${sumVal}, kali = ${prodVal}`}
            </pre>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
            <div className="text-xs font-black text-amber-700 dark:text-amber-300">JavaScript (Array Destructuring)</div>
            <pre className="font-mono text-xs text-slate-900 dark:text-slate-100 overflow-x-auto leading-relaxed">
{`function hitung(a, b) {
    return [a + b, a * b]; // Paket array
}
const [jml, kali] = hitung(${valA}, ${valB});
// jml = ${sumVal}, kali = ${prodVal}`}
            </pre>
          </div>
        </div>
      </div>

    </div>
  );
}
