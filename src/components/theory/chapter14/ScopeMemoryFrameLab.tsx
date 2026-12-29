'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield,
  Sparkles,
  Play,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Layers,
  Info,
} from 'lucide-react';

type ScopeScenario = 'mutability' | 'rebinding' | 'isolation' | 'shadowing';

export default function ScopeMemoryFrameLab() {
  const [scenario, setScenario] = useState<ScopeScenario>('mutability');
  const [langTab, setLangTab] = useState<'python' | 'javascript'>('python');
  const [step, setStep] = useState<number>(0);

  const scenarios: Record<
    ScopeScenario,
    {
      title: string;
      pyLines: string[];
      jsLines: string[];
      steps: {
        lineIdx: number;
        globalVars: { name: string; val: string }[];
        localVars: { name: string; val: string }[] | null;
        frameStatus: string;
        consoleLine: string;
        isError?: boolean;
        note: string;
      }[];
    }
  > = {
    mutability: {
      title: '1. Kasus Dokumen: ubah(x, daftar) — Angka vs List',
      pyLines: [
        'def ubah(x, daftar):',
        '    x = 99',
        '    daftar.append(99)',
        'a = 1',
        'b = [1]',
        'ubah(a, b)',
        'print(a, b)  # 1 [1, 99]',
      ],
      jsLines: [
        'function ubah(x, daftar) {',
        '    x = 99;',
        '    daftar.push(99);',
        '}',
        'let a = 1;',
        'let b = [1];',
        'ubah(a, b);',
        'console.log(a, b); // 1 [1, 99]',
      ],
      steps: [
        {
          lineIdx: -1,
          globalVars: [],
          localVars: null,
          frameStatus: 'Standby',
          consoleLine: 'Klik "Langkah Berikutnya" untuk melacak efek pada a dan b...',
          note: 'Python memakai pass by object reference; JavaScript memakai pass by value (untuk array/object yang disalin adalah referensinya).',
        },
        {
          lineIdx: langTab === 'python' ? 4 : 5,
          globalVars: [
            { name: 'a', val: '1' },
            { name: 'b', val: '[1] (@objB)' },
          ],
          localVars: null,
          frameStatus: 'Variabel Asal Di Luar Function',
          consoleLine: '(a menunjuk 1, b menunjuk list @objB berisi [1])',
          note: 'Dua variabel global a dan b terbentuk sebelum ubah(a, b) dipanggil.',
        },
        {
          lineIdx: 2,
          globalVars: [
            { name: 'a', val: '1 (Aman!)' },
            { name: 'b', val: '[1, 99] (@objB)' },
          ],
          localVars: [
            { name: 'x', val: '99 (dipindah ke objek baru)' },
            { name: 'daftar', val: '@objB -> sama dengan b!' },
          ],
          frameStatus: 'Frame Lokal AKTIF (ubah)',
          consoleLine: '(x dipindah ke 99; daftar memodifikasi isi @objB yang sama dengan b!)',
          note: 'x = 99 hanya memindahkan label x lokal ke nilai baru. Sebaliknya, daftar.append/push(99) memutasi objek @objB yang juga dirujuk b!',
        },
        {
          lineIdx: langTab === 'python' ? 6 : 7,
          globalVars: [
            { name: 'a', val: '1 (Tetap!)' },
            { name: 'b', val: '[1, 99] (Ikut berubah!)' },
          ],
          localVars: null,
          frameStatus: 'Frame Lokal Dihapus (Popped)',
          consoleLine: '1 [1, 99]',
          note: 'Terbukti: a tetap 1, sedangkan b ikut berubah menjadi [1, 99] karena daftar merujuk ke objek yang sama dengan b.',
        },
      ],
    },
    rebinding: {
      title: '2. Jika Ditulis daftar = [0] (Re-binding Lokal)',
      pyLines: [
        'def ganti_baru(daftar):',
        '    daftar = [0]   # Re-binding ke objek baru!',
        'b = [1]',
        'ganti_baru(b)',
        'print(b)           # Tetap [1]!',
      ],
      jsLines: [
        'function gantiBaru(daftar) {',
        '    daftar = [0];  // Re-binding parameter ke array baru!',
        '}',
        'let b = [1];',
        'gantiBaru(b);',
        'console.log(b);    // Tetap [1]!',
      ],
      steps: [
        {
          lineIdx: langTab === 'python' ? 2 : 3,
          globalVars: [{ name: 'b', val: '[1] (@objB)' }],
          localVars: null,
          frameStatus: 'Sebelum Pemanggilan',
          consoleLine: '(b menunjuk objek [1] di @objB)',
          note: 'Variabel asal b menyimpan daftar [1].',
        },
        {
          lineIdx: 1,
          globalVars: [{ name: 'b', val: '[1] (@objB — aman!)' }],
          localVars: [{ name: 'daftar', val: '[0] (@objBaru!)' }],
          frameStatus: 'Frame Lokal AKTIF (ganti_baru)',
          consoleLine: '(daftar digeser menunjuk objek baru @objBaru, @objB tidak disentuh)',
          note: 'Karena memakai assignment (=) bukan mutasi (.append/.push), parameter lokal daftar hanya berpindah menunjuk objek baru [0].',
        },
        {
          lineIdx: langTab === 'python' ? 4 : 5,
          globalVars: [{ name: 'b', val: '[1]' }],
          localVars: null,
          frameStatus: 'Selesai',
          consoleLine: '[1]',
          note: 'Ketika function selesai, b di luar tetap [1] dan tidak berubah!',
        },
      ],
    },
    isolation: {
      title: '3. Isolasi Stack Frame Lokal (Akses dari Luar Gagal)',
      pyLines: [
        'def buat_voucher():',
        '    kode = "DISC-50"',
        '    return True',
        'buat_voucher()',
        'print(kode)  # Coba baca variabel lokal dari luar!',
      ],
      jsLines: [
        'function buatVoucher() {',
        '    let kode = "DISC-50";',
        '    return true;',
        '}',
        'buatVoucher();',
        'console.log(kode); // Coba baca variabel lokal dari luar!',
      ],
      steps: [
        {
          lineIdx: 1,
          globalVars: [{ name: 'buat_voucher', val: '<function>' }],
          localVars: [{ name: 'kode', val: '"DISC-50"' }],
          frameStatus: 'Frame Lokal AKTIF (buat_voucher)',
          consoleLine: '(kode hidup sementara di dalam Stack Frame buat_voucher)',
          note: 'Saat function berjalan, RAM membuat Stack Frame sementara untuk menampung variabel lokal "kode".',
        },
        {
          lineIdx: 3,
          globalVars: [{ name: 'buat_voucher', val: '<function>' }],
          localVars: null,
          frameStatus: 'Frame Lokal DIHANCURKAN (Popped!)',
          consoleLine: '(Function selesai -> Stack Frame lokal dibersihkan dari RAM)',
          note: 'Begitu function berakhir/return, seluruh variabel lokal di dalamnya otomatis musnah.',
        },
        {
          lineIdx: langTab === 'python' ? 4 : 5,
          globalVars: [{ name: 'buat_voucher', val: '<function>' }],
          localVars: null,
          frameStatus: 'ERROR Akses Ilegal!',
          consoleLine:
            langTab === 'python'
              ? "NameError: name 'kode' is not defined"
              : 'ReferenceError: kode is not defined',
          isError: true,
          note: 'Program luar tidak bisa membaca variabel lokal yang sudah musnah. Data keluar harus lewat return.',
        },
      ],
    },
    shadowing: {
      title: '4. Variable Shadowing (Nama Sama, Loker Beda)',
      pyLines: [
        'skor = 100  # Global',
        'def latihan():',
        '    skor = 0  # Lokal (Shadowing)',
        'latihan()',
        'print("Skor Global Tetap:", skor)',
      ],
      jsLines: [
        'let skor = 100; // Global',
        'function latihan() {',
        '    let skor = 0; // Lokal (Shadowing)',
        '}',
        'latihan();',
        'console.log("Skor Global Tetap:", skor);',
      ],
      steps: [
        {
          lineIdx: 0,
          globalVars: [{ name: 'skor', val: '100' }],
          localVars: null,
          frameStatus: 'Global skor = 100',
          consoleLine: '(Variabel Global skor bernilai 100)',
          note: 'skor = 100 tersimpan di ruang Global RAM.',
        },
        {
          lineIdx: 2,
          globalVars: [{ name: 'skor', val: '100' }],
          localVars: [{ name: 'skor', val: '0' }],
          frameStatus: 'Frame Lokal AKTIF (latihan)',
          consoleLine: '(Di dalam latihan(), skor lokal = 0; Global.skor tetap 100)',
          note: 'Mengisi variabel bernama sama di dalam function menciptakan loker lokal baru tanpa mengubah variabel global.',
        },
        {
          lineIdx: langTab === 'python' ? 4 : 5,
          globalVars: [{ name: 'skor', val: '100' }],
          localVars: null,
          frameStatus: 'Selesai',
          consoleLine: 'Skor Global Tetap: 100',
          note: 'Setelah function selesai, skor lokal musnah dan Global.skor tetap 100.',
        },
      ],
    },
  };

  const active = scenarios[scenario];
  const lines = langTab === 'python' ? active.pyLines : active.jsLines;
  const currentStep = active.steps[Math.min(step, active.steps.length - 1)];

  return (
    <div className="space-y-6">
      <div className="w-full rounded-3xl border-2 border-sky-500/30 dark:border-sky-500/20 bg-card dark:bg-slate-950 p-5 md:p-7 shadow-lg dark:shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-border/70">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 text-sky-700 dark:text-sky-400 font-mono text-xs font-bold border border-sky-500/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>A.5 Referensi Objek &amp; Isolasi Scope Memori RAM</span>
            </div>
            <h3 className="text-lg md:text-2xl font-black text-slate-900 dark:text-slate-100">
              Apakah Variabel Asal Bisa Berubah?
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 max-w-2xl">
              Python memakai <em>pass by object reference</em> (<em>pass by assignment</em>): parameter menjadi nama baru untuk objek yang sama. JavaScript selalu <em>pass by value</em>; untuk objek dan array, nilai yang disalin adalah referensinya.
            </p>
          </div>

          <div className="flex items-center rounded-xl bg-slate-100 dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-800 text-xs font-bold">
            <button
              type="button"
              onClick={() => {
                setLangTab('python');
                setStep(0);
              }}
              className={`px-3 py-1.5 rounded-lg cursor-pointer transition-all ${
                langTab === 'python' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Python
            </button>
            <button
              type="button"
              onClick={() => {
                setLangTab('javascript');
                setStep(0);
              }}
              className={`px-3 py-1.5 rounded-lg cursor-pointer transition-all ${
                langTab === 'javascript' ? 'bg-amber-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              JavaScript
            </button>
          </div>
        </div>

        {/* Scenario Picker + Stepper */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(Object.keys(scenarios) as ScopeScenario[]).map((scKey) => (
              <button
                key={scKey}
                type="button"
                onClick={() => {
                  setScenario(scKey);
                  setStep(0);
                }}
                className={`px-3 py-2 rounded-xl text-xs font-bold cursor-pointer border transition-all ${
                  scenario === scKey
                    ? 'bg-sky-600 text-white border-sky-500 shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-border hover:border-sky-400'
                }`}
              >
                {scenarios[scKey].title}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setStep((prev) => (prev + 1) % active.steps.length)}
              className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Langkah ({step + 1}/{active.steps.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setStep(0)}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-border text-slate-700 dark:text-slate-300 cursor-pointer"
              title="Reset"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Code + Visual RAM Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-6 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-border space-y-2">
            <div className="text-xs font-extrabold text-slate-700 dark:text-slate-300">
              Eksekusi Baris Demi Baris:
            </div>
            <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-border font-mono text-xs space-y-1">
              {lines.map((line, i) => (
                <div
                  key={i}
                  className={`px-2.5 py-1.5 rounded-lg transition-all flex items-center gap-2 ${
                    currentStep.lineIdx === i
                      ? 'bg-sky-500/20 border-l-4 border-sky-500 font-black text-slate-900 dark:text-white'
                      : 'text-slate-700 dark:text-slate-300 border-l-4 border-transparent'
                  }`}
                >
                  <span className="select-none text-[10px] w-4 text-slate-400">{i + 1}</span>
                  <span className="whitespace-pre">{line}</span>
                </div>
              ))}
            </div>

            <div
              className={`p-3 rounded-xl border text-xs font-mono font-bold flex items-center gap-2 ${
                currentStep.isError
                  ? 'bg-rose-500/15 border-rose-500/40 text-rose-800 dark:text-rose-200'
                  : 'bg-slate-100 dark:bg-slate-900 border-border text-slate-800 dark:text-slate-200'
              }`}
            >
              {currentStep.isError ? <AlertTriangle className="w-4 h-4 shrink-0" /> : <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
              <span>{currentStep.consoleLine}</span>
            </div>
          </div>

          <div className="lg:col-span-6 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-border flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-extrabold text-slate-800 dark:text-slate-200">
                <Cpu className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                <span>Peta Memori RAM (Live)</span>
              </span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border ${
                  currentStep.isError
                    ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30'
                    : currentStep.localVars
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                    : 'bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-border'
                }`}
              >
                {currentStep.frameStatus}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
              <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border-2 border-indigo-500/30 space-y-2">
                <div className="text-[11px] font-mono font-black uppercase text-indigo-700 dark:text-indigo-300">
                  GLOBAL SCOPE (Di Luar)
                </div>
                {currentStep.globalVars.length === 0 ? (
                  <div className="text-xs italic text-slate-400">(Kosong)</div>
                ) : (
                  currentStep.globalVars.map((v) => (
                    <div key={v.name} className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 font-mono text-xs flex justify-between gap-1">
                      <span className="font-bold text-indigo-800 dark:text-indigo-200">{v.name}</span>
                      <span className="font-black text-emerald-700 dark:text-emerald-300 text-right">{v.val}</span>
                    </div>
                  ))
                )}
              </div>

              <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border-2 border-dashed border-fuchsia-500/40 space-y-2">
                <div className="text-[11px] font-mono font-black uppercase text-fuchsia-700 dark:text-fuchsia-300 flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5" />
                  <span>LOCAL STACK FRAME</span>
                </div>
                <AnimatePresence mode="wait">
                  {currentStep.localVars ? (
                    <motion.div
                      key="local-active"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.92 }}
                      className="space-y-1.5"
                    >
                      {currentStep.localVars.map((v) => (
                        <div key={v.name} className="p-2 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/25 font-mono text-xs flex justify-between gap-1">
                          <span className="font-bold text-fuchsia-800 dark:text-fuchsia-200">{v.name}</span>
                          <span className="font-black text-amber-700 dark:text-amber-300 text-right">{v.val}</span>
                        </div>
                      ))}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="local-empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-3 rounded-lg bg-slate-100 dark:bg-slate-900 text-xs text-slate-500 dark:text-slate-400 italic flex items-center gap-1.5"
                    >
                      <Layers className="w-3.5 h-3.5 shrink-0" />
                      <span>Tidak ada Stack Frame lokal aktif</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/25 text-xs text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
              {currentStep.note}
            </div>
          </div>
        </div>
      </div>

      {/* Tabel Ringkasan Dokumen: Saat function berjalan (Angka vs List/Array) */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="bg-slate-900 text-white">
              <th className="p-3 font-bold">Saat function berjalan</th>
              <th className="p-3 font-bold">Di luar function</th>
              <th className="p-3 font-bold">Di dalam function</th>
              <th className="p-3 font-bold">Akibat</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-950">
            <tr>
              <td className="p-3 font-semibold text-sky-800 dark:text-sky-300">Angka (Immutable)</td>
              <td className="p-3 font-mono text-slate-800 dark:text-slate-200">a &rarr; 1</td>
              <td className="p-3 text-slate-700 dark:text-slate-300">
                <code className="font-mono font-bold">x &rarr; 99</code> (dipindah ke nilai baru)
              </td>
              <td className="p-3 font-bold text-emerald-700 dark:text-emerald-400">a tetap 1</td>
            </tr>
            <tr>
              <td className="p-3 font-semibold text-rose-700 dark:text-rose-400">List / Array (Mutable)</td>
              <td className="p-3 font-mono text-slate-800 dark:text-slate-200">b &rarr; [1, 99]</td>
              <td className="p-3 text-slate-700 dark:text-slate-300">
                <code className="font-mono font-bold">daftar</code> &rarr; objek yang sama dengan <code className="font-mono font-bold">b</code>
              </td>
              <td className="p-3 font-bold text-rose-700 dark:text-rose-400">b ikut berubah</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-2.5 text-xs text-slate-800 dark:text-slate-200">
        <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <span>
          Jika di dalam function ditulis <code className="font-mono font-bold">daftar = [0]</code> (assignment ulang), parameter lokal hanya menunjuk ke objek baru dan <code className="font-mono font-bold">b</code> di luar tetap tidak berubah. Gunakan salinan (<code className="font-mono font-bold">b.copy()</code> / <code className="font-mono font-bold">[...b]</code>) bila mutasi list perlu dicegah.
        </span>
      </div>
    </div>
  );
}
