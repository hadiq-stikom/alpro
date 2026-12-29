'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  ClipboardList,
  Sparkles,
} from 'lucide-react';

interface ExerciseItem {
  num: number;
  prompt: string;
  pyAnswer: string;
  jsAnswer: string;
  explanation: string;
  hasDiagram?: boolean;
}

const EXERCISES: ExerciseItem[] = [
  {
    num: 1,
    prompt: 'Pada def kurang(a, b): return a - b, tentukan hasil kurang(3, 10) dan amati garis pemetaannya.',
    pyAnswer: `def kurang(a, b):\n    return a - b\n\nhasil = kurang(3, 10)   # a = 3, b = 10 -> 3 - 10 = -7\nprint(hasil)            # -7`,
    jsAnswer: `function kurang(a, b) {\n    return a - b;\n}\n\nlet hasil = kurang(3, 10); // a = 3, b = 10 -> -7\nconsole.log(hasil);`,
    explanation: 'Urutan posisi menentukan pemetaan: argumen pertama (3) masuk ke a dan kedua (10) masuk ke b. Sehingga 3 - 10 = -7 (bukan 7!).',
    hasDiagram: true,
  },
  {
    num: 2,
    prompt: 'Buat function rata_rata dengan tiga parameter yang mengembalikan nilai rata-rata, dalam Python dan JavaScript.',
    pyAnswer: `def rata_rata(a, b, c):\n    return (a + b + c) / 3\n\nprint(rata_rata(80, 90, 85))  # 85.0`,
    jsAnswer: `function rataRata(a, b, c) {\n    return (a + b + c) / 3;\n}\n\nconsole.log(rataRata(80, 90, 85)); // 85`,
    explanation: 'Gunakan tanda kurung (a + b + c) / 3 agar penjumlahan diselesaikan lebih dahulu sebelum dibagi 3, lalu kembalikan dengan return.',
  },
  {
    num: 3,
    prompt: 'Jelaskan perbedaan keluaran jika return pada soal 1 diganti dengan print, lalu hasilnya dikalikan 2.',
    pyAnswer: `def kurang(a, b):\n    print(a - b)  # Cetak -7 ke layar, return None\n\nhasil = kurang(3, 10) * 2  # TypeError: NoneType * int`,
    jsAnswer: `function kurang(a, b) {\n    console.log(a - b); // Cetak -7 ke layar, return undefined\n}\n\nlet hasil = kurang(3, 10) * 2; // NaN (undefined * 2)`,
    explanation: 'Layar memang mencetak -7, tetapi karena fungsi tidak memiliki return, nilai baliknya adalah None (Python) atau undefined (JS). Saat dikali 2, Python crash dengan TypeError dan JS menghasilkan NaN.',
  },
  {
    num: 4,
    prompt: 'Buat function diskon dengan parameter default 10 persen yang mengembalikan harga akhir.',
    pyAnswer: `def diskon(harga, persen=10):\n    potongan = harga * (persen / 100)\n    return harga - potongan\n\nprint(diskon(100000))      # 90000.0 (pakai default 10%)\nprint(diskon(100000, 25))  # 75000.0 (timpa jadi 25%)`,
    jsAnswer: `function diskon(harga, persen = 10) {\n    const potongan = harga * (persen / 100);\n    return harga - potongan;\n}\n\nconsole.log(diskon(100000));     // 90000\nconsole.log(diskon(100000, 25)); // 75000`,
    explanation: 'Parameter wajib (harga) diletakkan di kiri dan parameter default (persen = 10) di kanan. Jika dipanggil 1 argumen, otomatis berlaku diskon 10%.',
  },
];

export default function FunctionPracticeExercises() {
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [lang, setLang] = useState<'python' | 'javascript'>('python');

  const toggleReveal = (num: number) => {
    setRevealed((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  return (
    <div className="rounded-2xl border border-indigo-200 dark:border-indigo-800/80 bg-white dark:bg-slate-950 p-5 space-y-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
            <ClipboardList className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-slate-100">
              Latihan Mandiri (4 Soal Pemahaman Parameter &amp; Return Value)
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Coba prediksi di kertas terlebih dahulu, lalu klik tombol pembahasan untuk memverifikasi.
            </p>
          </div>
        </div>

        <div className="flex items-center rounded-xl bg-slate-100 dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-800 text-xs font-bold">
          <button
            type="button"
            onClick={() => setLang('python')}
            className={`px-3 py-1 rounded-lg cursor-pointer ${
              lang === 'python' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Python
          </button>
          <button
            type="button"
            onClick={() => setLang('javascript')}
            className={`px-3 py-1 rounded-lg cursor-pointer ${
              lang === 'javascript' ? 'bg-amber-600 text-white' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            JavaScript
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {EXERCISES.map((ex) => {
          const isShown = Boolean(revealed[ex.num]);
          return (
            <div
              key={ex.num}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 p-4 space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 leading-relaxed">
                  <span className="inline-block px-2 py-0.5 mr-2 rounded bg-indigo-600 text-white text-xs font-black">
                    #{ex.num}
                  </span>
                  {ex.prompt}
                </p>

                <button
                  type="button"
                  onClick={() => toggleReveal(ex.num)}
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border border-indigo-300 dark:border-indigo-700 bg-white dark:bg-slate-950 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 cursor-pointer"
                >
                  {isShown ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{isShown ? 'Tutup Pembahasan' : 'Lihat Pembahasan'}</span>
                </button>
              </div>

              {isShown && (
                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
                  {ex.hasDiagram && (
                    <div className="rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 overflow-x-auto">
                      <svg viewBox="0 0 560 185" className="w-full max-w-[540px] mx-auto h-auto">
                        <defs>
                          <marker id="lat-or" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                            <polygon points="0 0, 7 3.5, 0 7" fill="#c2410c" />
                          </marker>
                          <marker id="lat-bl" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                            <polygon points="0 0, 7 3.5, 0 7" fill="#0284c7" />
                          </marker>
                          <marker id="lat-gr" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                            <polygon points="0 0, 7 3.5, 0 7" fill="#15803d" />
                          </marker>
                        </defs>

                        {/* Definisi Atas */}
                        <rect x="12" y="6" width="536" height="58" rx="10" className="fill-slate-50 dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.2" />
                        <text x="155" y="40" textAnchor="end" className="fill-slate-900 dark:fill-slate-100 font-mono font-bold text-[13px]">def kurang(</text>
                        <rect x="160" y="24" width="22" height="22" rx="6" className="fill-orange-50 dark:fill-orange-950 stroke-orange-600" strokeWidth="1.5" />
                        <text x="171" y="39" textAnchor="middle" className="fill-orange-800 dark:fill-orange-200 font-mono font-black text-[13px]">a</text>
                        <text x="186" y="40" className="fill-slate-900 dark:fill-slate-100 font-mono font-bold text-[13px]">,</text>
                        <rect x="196" y="24" width="22" height="22" rx="6" className="fill-sky-50 dark:fill-sky-950 stroke-sky-600" strokeWidth="1.5" />
                        <text x="207" y="39" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 font-mono font-black text-[13px]">b</text>
                        <text x="223" y="40" className="fill-slate-900 dark:fill-slate-100 font-mono font-bold text-[13px]">): return</text>
                        <rect x="304" y="24" width="48" height="22" rx="5" className="fill-emerald-50 dark:fill-emerald-950 stroke-emerald-600" strokeWidth="1.5" />
                        <text x="328" y="39" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-200 font-mono font-black text-[12px]">a - b</text>

                        {/* Naik 3 -> a, 10 -> b */}
                        <path d="M 183 136 L 183 92 L 171 92 L 171 49" fill="none" stroke="#c2410c" strokeWidth="2" markerEnd="url(#lat-or)" />
                        <path d="M 218 136 L 218 100 L 207 100 L 207 49" fill="none" stroke="#0284c7" strokeWidth="2" markerEnd="url(#lat-bl)" />
                        {/* Turun return -7 -> hasil */}
                        <path d="M 352 35 L 480 35 L 480 105 L 70 105 L 70 135" fill="none" stroke="#15803d" strokeWidth="2" markerEnd="url(#lat-gr)" />
                        <rect x="315" y="88" width="110" height="17" rx="5" className="fill-emerald-50 dark:fill-emerald-950" />
                        <text x="370" y="100" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-bold text-[10.5px]">nilai kembalian: -7</text>

                        {/* Pemanggilan Bawah */}
                        <rect x="12" y="124" width="536" height="52" rx="10" className="fill-slate-50 dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.2" />
                        <rect x="44" y="138" width="52" height="23" rx="6" className="fill-emerald-50 dark:fill-emerald-950 stroke-emerald-600" strokeWidth="1.5" />
                        <text x="70" y="153.5" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-200 font-mono font-black text-[12.5px]">hasil</text>
                        <text x="102" y="154" className="fill-slate-900 dark:fill-slate-100 font-mono font-bold text-[13px]">= kurang(</text>
                        <rect x="172" y="138" width="22" height="23" rx="6" className="fill-orange-50 dark:fill-orange-950 stroke-orange-600" strokeWidth="1.5" />
                        <text x="183" y="153.5" textAnchor="middle" className="fill-orange-800 dark:fill-orange-200 font-mono font-black text-[12.5px]">3</text>
                        <text x="198" y="154" className="fill-slate-900 dark:fill-slate-100 font-mono font-bold text-[13px]">,</text>
                        <rect x="206" y="138" width="26" height="23" rx="6" className="fill-sky-50 dark:fill-sky-950 stroke-sky-600" strokeWidth="1.5" />
                        <text x="219" y="153.5" textAnchor="middle" className="fill-sky-800 dark:fill-sky-200 font-mono font-black text-[12.5px]">10</text>
                        <text x="236" y="154" className="fill-slate-900 dark:fill-slate-100 font-mono font-bold text-[13px]">)</text>
                      </svg>
                    </div>
                  )}

                  <pre className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-900 dark:text-slate-100 overflow-x-auto leading-relaxed">
                    {lang === 'python' ? ex.pyAnswer : ex.jsAnswer}
                  </pre>

                  <div className="flex items-start gap-2 text-xs text-emerald-900 dark:text-emerald-200 bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-3 rounded-xl">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{ex.explanation}</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Rangkuman Akhir Bab 14 */}
      <div className="rounded-xl bg-fuchsia-50/80 dark:bg-fuchsia-950/30 border border-fuchsia-200 dark:border-fuchsia-800 p-4 flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
        <Sparkles className="w-4 h-4 text-fuchsia-600 dark:text-fuchsia-400 shrink-0 mt-0.5" />
        <div>
          <strong className="text-fuchsia-900 dark:text-fuchsia-200">Rangkuman: </strong>
          Argumen mengirim data <strong>masuk</strong> ke parameter (secara bawaan menurut posisi, ditunjukkan panah naik dari pemanggilan ke definisi). <code className="font-mono font-bold">return value</code> mengirim hasil <strong>keluar</strong> ke pemanggil (panah turun ke variabel penerima). Function yang mengembalikan nilai jauh lebih mudah dipakai ulang daripada function yang hanya mencetak ke layar.
        </div>
      </div>
    </div>
  );
}
