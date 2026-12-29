'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertOctagon,
  CheckCircle2,
  Bug,
  Wrench,
  Terminal,
  Lightbulb,
} from 'lucide-react';

type TrapId = 'void-trap' | 'mutable-default' | 'dead-code';
type Lang = 'python' | 'javascript';

interface TrapMeta {
  id: TrapId;
  badge: string;
  title: string;
  subtitle: string;
  pythonBug: string;
  pythonFix: string;
  jsBug: string;
  jsFix: string;
  bugResultPy: string;
  fixResultPy: string;
  bugResultJs: string;
  fixResultJs: string;
  whyLesson: string;
}

const TRAPS: TrapMeta[] = [
  {
    id: 'void-trap',
    badge: 'Jebakan #1',
    title: 'Void Trap (print Dikira return)',
    subtitle: 'Fungsi mencetak hasil ke layar, tetapi nilai baliknya None/undefined saat dipakai menghitung.',
    pythonBug: `def kali_dua(x):
    print(x * 2)

hasil = kali_dua(5) + 3`,
    pythonFix: `def kali_dua(x):
    return x * 2

hasil = kali_dua(5) + 3
print(hasil)`,
    jsBug: `function kaliDua(x) {
    console.log(x * 2);
}

const hasil = kaliDua(5) + 3;`,
    jsFix: `function kaliDua(x) {
    return x * 2;
}

const hasil = kaliDua(5) + 3;
console.log(hasil);`,
    bugResultPy: 'Konsol: 10\nError: TypeError: unsupported operand type(s) for +: \'NoneType\' and \'int\'',
    fixResultPy: 'Output Bersih:\n13',
    bugResultJs: 'Konsol: 10\nhasil bernilai NaN (undefined + 3)!',
    fixResultJs: 'Output Bersih:\n13',
    whyLesson:
      'print() / console.log() hanya menampilkan teks ke mata manusia, sedangkan return mengirim nilai aktual ke program pemanggil.',
  },
  {
    id: 'mutable-default',
    badge: 'Jebakan #2',
    title: 'Mutable Default Argument',
    subtitle: 'List/Object yang dijadikan parameter default menyimpan sisa data panggilan sebelumnya!',
    pythonBug: `def tambah(item, keranjang=[]):
    keranjang.append(item)
    return keranjang

print(tambah("Buku"))
print(tambah("Pena"))  # Terbawa "Buku"!`,
    pythonFix: `def tambah(item, keranjang=None):
    if keranjang is None:
        keranjang = []
    keranjang.append(item)
    return keranjang

print(tambah("Buku"))
print(tambah("Pena"))`,
    jsBug: `// Hindari variabel default bersama di luar fungsi!
const keranjangShared = [];
function tambah(item, list = keranjangShared) {
    list.push(item);
    return list;
}
console.log(tambah("Buku"));
console.log(tambah("Pena")); // Ikut terbawa!`,
    jsFix: `// Di JS, [] di parameter dievaluasi ulang tiap call
function tambah(item, list = []) {
    list.push(item);
    return list;
}
console.log(tambah("Buku"));
console.log(tambah("Pena"));`,
    bugResultPy: '["Buku"]\n["Buku", "Pena"]  <-- Bocor antar-panggilan!',
    fixResultPy: '["Buku"]\n["Pena"]  <-- List baru & bersih!',
    bugResultJs: '["Buku"]\n["Buku", "Pena"]  <-- Objek bersama ikut termutasi!',
    fixResultJs: '["Buku"]\n["Pena"]  <-- Array baru & aman!',
    whyLesson:
      'Di Python, nilai default dibuat SEKALI saat def dibaca, bukan saat fungsi dipanggil. Gunakan = None lalu inisialisasi ulang di dalam fungsi.',
  },
  {
    id: 'dead-code',
    badge: 'Jebakan #3',
    title: 'Kode Mati (Unreachable) Setelah return',
    subtitle: 'Semua baris di bawah pernyataan return tidak akan pernah dieksekusi oleh CPU.',
    pythonBug: `def cek_lulus(nilai):
    if nilai >= 70:
        return "Lulus"
        print("Selamat!")  # TIDAK PERNAH JALAN!
    return "Mengulang"`,
    pythonFix: `def cek_lulus(nilai):
    if nilai >= 70:
        print("Selamat!")  # Jalankan SEBELUM return
        return "Lulus"
    return "Mengulang"`,
    jsBug: `function cekLulus(nilai) {
    if (nilai >= 70) {
        return "Lulus";
        console.log("Selamat!"); // TIDAK JALAN!
    }
    return "Mengulang";
}`,
    jsFix: `function cekLulus(nilai) {
    if (nilai >= 70) {
        console.log("Selamat!"); // Jalankan SEBELUM return
        return "Lulus";
    }
    return "Mengulang";
}`,
    bugResultPy: 'Fungsi langsung keluar di baris return "Lulus"; teks "Selamat!" dilewati total.',
    fixResultPy: 'Selamat!\nNilai kembali: "Lulus"',
    bugResultJs: 'Fungsi langsung keluar di baris return "Lulus"; console.log dilewati total.',
    fixResultJs: 'Selamat!\nNilai kembali: "Lulus"',
    whyLesson:
      'Pernyataan return berfungsi sebagai pintu keluar seketika: begitu dieksekusi, kontrol program langsung melompat pulang ke pemanggil.',
  },
];

export default function FunctionAdvancedPitfallLab() {
  const [selectedTrap, setSelectedTrap] = useState<TrapId>('void-trap');
  const [lang, setLang] = useState<Lang>('python');
  const [isFixed, setIsFixed] = useState<boolean>(false);

  const trap = TRAPS.find((t) => t.id === selectedTrap) || TRAPS[0];
  const code =
    lang === 'python'
      ? isFixed
        ? trap.pythonFix
        : trap.pythonBug
      : isFixed
      ? trap.jsFix
      : trap.jsBug;
  const resultText =
    lang === 'python'
      ? isFixed
        ? trap.fixResultPy
        : trap.bugResultPy
      : isFixed
      ? trap.fixResultJs
      : trap.bugResultJs;

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden shadow-sm">
      {/* Header & Controls */}
      <div className="px-4 py-3.5 bg-slate-100/90 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <AlertOctagon className="w-5 h-5 text-rose-600 dark:text-rose-400" />
          <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm sm:text-base">
            Klinik Debugging: 3 Jebakan Klasik Parameter &amp; Return
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-white dark:bg-slate-950 p-1 rounded-lg border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setLang('python')}
              className={`px-2.5 py-1 rounded text-xs font-bold ${
                lang === 'python' ? 'bg-violet-600 text-white' : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              Python
            </button>
            <button
              type="button"
              onClick={() => setLang('javascript')}
              className={`px-2.5 py-1 rounded text-xs font-bold ${
                lang === 'javascript' ? 'bg-amber-600 text-white' : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              JavaScript
            </button>
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-5 space-y-5">
        {/* Trap Selector Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {TRAPS.map((item) => {
            const active = item.id === selectedTrap;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedTrap(item.id);
                  setIsFixed(false);
                }}
                className={`text-left p-3.5 rounded-xl border transition-all ${
                  active
                    ? 'bg-rose-50/80 dark:bg-rose-950/40 border-rose-500 ring-2 ring-rose-400/25'
                    : 'bg-slate-50/70 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900'
                }`}
              >
                <div className="text-[11px] font-black uppercase tracking-wider text-rose-700 dark:text-rose-400 mb-1">
                  {item.badge}
                </div>
                <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">{item.title}</div>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-2">{item.subtitle}</p>
              </button>
            );
          })}
        </div>

        {/* Toggle Buggy vs Fixed */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 dark:bg-slate-900/70 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
            {isFixed ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <Bug className="w-4 h-4 text-rose-600 dark:text-rose-400" />
            )}
            <span>{isFixed ? 'Status: Versi Perbaikan (Aman & Presisi)' : 'Status: Kode Bermasalah (Bug Aktif)'}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsFixed(false)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border flex items-center gap-1.5 ${
                !isFixed
                  ? 'bg-rose-600 text-white border-rose-700'
                  : 'bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
              }`}
            >
              <Bug className="w-3.5 h-3.5" />
              <span>Lihat Bug</span>
            </button>
            <button
              type="button"
              onClick={() => setIsFixed(true)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border flex items-center gap-1.5 ${
                isFixed
                  ? 'bg-emerald-600 text-white border-emerald-700'
                  : 'bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
              }`}
            >
              <Wrench className="w-3.5 h-3.5" />
              <span>Terapkan Solusi</span>
            </button>
          </div>
        </div>

        {/* Code + Output Diagnosis */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${trap.id}-${lang}-${isFixed}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-4"
          >
            <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-4 overflow-x-auto">
              <div className="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 mb-2">
                Kode {lang === 'python' ? 'Python' : 'JavaScript'} ({isFixed ? 'Solusi' : 'Buggy'})
              </div>
              <pre className="font-mono text-xs sm:text-sm text-slate-900 dark:text-slate-100 leading-relaxed whitespace-pre">
                {code}
              </pre>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between gap-3">
              <div
                className={`rounded-xl border p-4 ${
                  isFixed
                    ? 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800'
                    : 'bg-rose-50/80 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800'
                }`}
              >
                <div className="flex items-center gap-1.5 text-xs font-bold mb-2 text-slate-900 dark:text-slate-100">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Hasil Eksekusi</span>
                </div>
                <pre
                  className={`font-mono text-xs whitespace-pre-wrap leading-relaxed font-semibold ${
                    isFixed ? 'text-emerald-800 dark:text-emerald-300' : 'text-rose-800 dark:text-rose-300'
                  }`}
                >
                  {resultText}
                </pre>
              </div>

              <div className="rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/80 p-3.5 text-xs text-slate-800 dark:text-slate-200 leading-relaxed flex gap-2">
                <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Prinsip Penting: </span>
                  {trap.whyLesson}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
