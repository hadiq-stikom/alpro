"use client";

import React, { useState, useEffect } from 'react';
import {
  Layers,
  FileText,
  GitBranch,
  Sparkles,
  Code2,
  Terminal,
  Play,
  Pause,
  RotateCcw,
  LayoutGrid,
  Maximize2,
  ChevronRight,
  Info,
  Search
} from 'lucide-react';
import { motion } from 'framer-motion';

const SAMPLE_LIST = [75, 88, 62, 95, 80];

export default function ListSearchRepresentationMatrix() {
  const [viewMode, setViewMode] = useState<'matrix' | 'focus'>('matrix');
  const [algoMode, setAlgoMode] = useState<'traversal' | 'search'>('search');
  const [focusTab, setFocusTab] = useState<'naratif' | 'flowchart' | 'pseudocode' | 'kode'>('flowchart');
  const [activeLang, setActiveLang] = useState<'python' | 'javascript'>('python');

  // State simulasi alur flowchart (simStep: 0..6)
  const [simStep, setSimStep] = useState<number>(0);
  const [isSimPlaying, setIsSimPlaying] = useState<boolean>(false);

  // State simulasi eksekusi kode & RAM
  const [targetSearch, setTargetSearch] = useState<number>(95);
  const [codeConsoleOutput, setCodeConsoleOutput] = useState<string[]>([]);
  const [isCodeRunning, setIsCodeRunning] = useState<boolean>(false);
  const [ramI, setRamI] = useState<number | null>(null);
  const [ramTotal, setRamTotal] = useState<number | null>(null);
  const [ramFound, setRamFound] = useState<boolean | null>(null);
  const [ramPos, setRamPos] = useState<number | null>(null);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isSimPlaying) {
      timer = setTimeout(() => {
        setSimStep((prev) => {
          if (prev >= 6) {
            setIsSimPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1900);
    }
    return () => clearTimeout(timer);
  }, [isSimPlaying, simStep]);

  const resetCodeSimulation = () => {
    setIsCodeRunning(false);
    setCodeConsoleOutput([]);
    setRamI(null);
    setRamTotal(null);
    setRamFound(null);
    setRamPos(null);
  };

  const runCodeSimulation = () => {
    resetCodeSimulation();
    setIsCodeRunning(true);

    if (algoMode === 'traversal') {
      let idx = 0;
      let runningTotal = 0;
      const logs: string[] = ['=== AKUMULASI ELEMEN LIST ==='];

      const timer = setInterval(() => {
        if (idx < SAMPLE_LIST.length) {
          const val = SAMPLE_LIST[idx];
          runningTotal += val;
          setRamI(idx);
          setRamTotal(runningTotal);
          logs.push(`Indeks [${idx}] -> nilai = ${val} | total = ${runningTotal}`);
          setCodeConsoleOutput([...logs]);
          idx++;
        } else {
          clearInterval(timer);
          logs.push(`Total Akumulasi = ${runningTotal}`);
          setCodeConsoleOutput([...logs]);
          setIsCodeRunning(false);
        }
      }, 450);
    } else {
      let idx = 0;
      let found = false;
      let pos = -1;
      const logs: string[] = [`Mencari nilai target: ${targetSearch}`];
      setRamI(0);
      setRamFound(false);
      setRamPos(-1);

      const timer = setInterval(() => {
        if (idx < SAMPLE_LIST.length && !found) {
          const current = SAMPLE_LIST[idx];
          setRamI(idx);
          if (current === targetSearch) {
            found = true;
            pos = idx;
            setRamFound(true);
            setRamPos(idx);
            logs.push(`Indeks [${idx}]: ${current} == ${targetSearch} -> ditemukan = True, posisi = ${idx}`);
          } else {
            logs.push(`Indeks [${idx}]: ${current} != ${targetSearch} -> geser i = ${idx + 1}`);
            idx++;
          }
          setCodeConsoleOutput([...logs]);
        } else {
          clearInterval(timer);
          if (found) {
            logs.push(`HASIL: Data ${targetSearch} DITEMUKAN pada indeks ${pos}`);
          } else {
            logs.push(`HASIL: Data ${targetSearch} TIDAK DITEMUKAN di dalam list.`);
          }
          setCodeConsoleOutput([...logs]);
          setIsCodeRunning(false);
        }
      }, 500);
    }
  };

  const getSimStepDescription = () => {
    if (algoMode === 'traversal') {
      switch (simStep) {
        case 1:
          return {
            title: 'Langkah 1: Inisialisasi List & total = 0',
            desc: 'List daftarNilai berkapasitas 5 elemen dan akumulator total = 0 disiapkan di RAM.',
            badge: 'total = 0',
          };
        case 2:
          return {
            title: 'Langkah 2: Segi Enam Preparation (i = 0 TO n - 1)',
            desc: 'Pencacah indeks i dimulai dari 0 dan akan bergerak hingga n - 1 (indeks 4).',
            badge: 'i = 0 TO 4',
          };
        case 3:
          return {
            title: 'Langkah 3: Akumulasi total = total + daftarNilai[i]',
            desc: 'Elemen pada alamat indeks [i] diambil lalu dijumlahkan ke akumulator total.',
            badge: 'Baca daftarNilai[i]',
          };
        case 4:
          return {
            title: 'Langkah 4: Tampilkan Elemen & Loopback Next i',
            desc: 'Nilai elemen dicetak ke layar, lalu aliran memutar kembali ke kiri menuju Hexagon (Next i).',
            badge: 'Next i',
          };
        case 5:
          return {
            title: 'Langkah 5: Keluar Loop & output("Total:", total)',
            desc: 'Setelah indeks 4 selesai diproses, aliran keluar dari port kanan menuju cetak total akhir.',
            badge: 'output(total)',
          };
        case 6:
          return {
            title: 'Langkah 6: Terminator SELESAI',
            desc: 'Seluruh elemen list selesai ditelusuri dan diakumulasikan dengan aman.',
            badge: 'SELESAI',
          };
        default:
          return {
            title: 'Mode Standby / Diagram ANSI Traversal List',
            desc: 'Klik "Animasi Alur" untuk melihat perjalanan indeks i menelusuri list satu per satu.',
            badge: 'Standby',
          };
      }
    } else {
      switch (simStep) {
        case 1:
          return {
            title: 'Langkah 1: input(target) & Inisialisasi Flag SESE',
            desc: 'Menerima target pencarian, lalu menetapkan i = 0, ditemukan = False, dan posisi = -1.',
            badge: 'ditemukan = False',
          };
        case 2:
          return {
            title: 'Langkah 2: Uji Kondisi Majemuk WHILE',
            desc: 'Menguji i < n AND ditemukan == False? Karena True, alur masuk ke pemeriksaan elemen.',
            badge: 'WHILE True',
          };
        case 3:
          return {
            title: 'Langkah 3: Evaluasi Kecocokan daftarNilai[i] == target?',
            desc: 'Membandingkan isi loker ke-i dengan nilai target yang dicari pengguna.',
            badge: 'Uji Cocok',
          };
        case 4:
          return {
            title: 'Langkah 4: Cabang Tidak Cocok (i = i + 1) & Loopback',
            desc: 'Jika belum cocok, indeks digeser (+1) dan aliran kembali menguji syarat WHILE.',
            badge: 'Geser i + 1',
          };
        case 5:
          return {
            title: 'Langkah 5: Cabang Cocok (ditemukan = True) -> Keluar Loop',
            desc: 'Saat cocok, bendera ditemukan diubah ke True. Kondisi WHILE otomatis False di uji berikutnya (SESE tanpa break!).',
            badge: 'ditemukan = True',
          };
        case 6:
          return {
            title: 'Langkah 6: Seleksi Hasil Akhir & SELESAI',
            desc: 'Cabang akhir menampilkan indeks temuan atau pesan tidak ditemukan, lalu masuk ke SELESAI.',
            badge: 'SELESAI',
          };
        default:
          return {
            title: 'Mode Standby / Flowchart Linear Search (SESE)',
            desc: 'Klik "Animasi Alur" untuk menyimak alur pencarian terstruktur tanpa pernyataan break.',
            badge: 'Standby',
          };
      }
    }
  };

  const simInfo = getSimStepDescription();

  const pythonCodeText =
    algoMode === 'traversal'
      ? `daftar_nilai = [75, 88, 62, 95, 80]
panjang_data = len(daftar_nilai)
total = 0

for i in range(panjang_data):
    total = total + daftar_nilai[i]
    print("Indeks", i, "=", daftar_nilai[i])

print("Total =", total)`
      : `daftar_nilai = [75, 88, 62, 95, 80]
panjang_data = len(daftar_nilai)
target = ${targetSearch}
i = 0
ditemukan = False
posisi = -1

while i < panjang_data and ditemukan == False:
    if daftar_nilai[i] == target:
        ditemukan = True
        posisi = i
    else:
        i = i + 1

if ditemukan == True:
    print("Ditemukan pada indeks", posisi)
else:
    print("Data tidak ditemukan")`;

  const jsCodeText =
    algoMode === 'traversal'
      ? `let daftarNilai = [75, 88, 62, 95, 80];
let panjangData = daftarNilai.length;
let total = 0;

for (let i = 0; i < panjangData; i++) {
    total = total + daftarNilai[i];
    console.log("Indeks", i, "=", daftarNilai[i]);
}

console.log("Total =", total);`
      : `let daftarNilai = [75, 88, 62, 95, 80];
let panjangData = daftarNilai.length;
let target = ${targetSearch};
let i = 0;
let ditemukan = false;
let posisi = -1;

while (i < panjangData && ditemukan === false) {
    if (daftarNilai[i] === target) {
        ditemukan = true;
        posisi = i;
    } else {
        i = i + 1;
    }
}

if (ditemukan === true) {
    console.log("Ditemukan pada indeks", posisi);
} else {
    console.log("Data tidak ditemukan");
}`;

  const renderNaratifCard = () => (
    <div className="rounded-2xl border border-border/80 dark:border-slate-800 bg-card dark:bg-slate-950/90 p-5 flex flex-col justify-between shadow-xs space-y-4">
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-border/60 dark:border-slate-800 text-xs font-bold text-slate-900 dark:text-slate-100">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <span className="text-sm">1. Algoritma Naratif ({algoMode === 'traversal' ? 'FOR Traversal' : 'Linear Search SESE'})</span>
          </div>
          {viewMode === 'matrix' && (
            <button
              type="button"
              onClick={() => {
                setViewMode('focus');
                setFocusTab('naratif');
              }}
              className="text-[11px] font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 flex items-center gap-1 cursor-pointer transition-colors"
            >
              <span>Fokus</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {algoMode === 'traversal' ? (
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 font-mono text-xs sm:text-[13px] leading-relaxed space-y-2 select-text">
            <p className="text-slate-700 dark:text-slate-300">
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">1.</span> Tetapkan daftarNilai = [75, 88, 62, 95, 80], panjangData = 5, dan total = 0.
            </p>
            <p className="font-bold text-sky-700 dark:text-sky-400">
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">2.</span> Untuk setiap indeks i dari 0 sampai panjangData - 1 lakukan:
            </p>
            <div className="pl-5 border-l-2 border-sky-500/50 ml-2 space-y-1.5 py-1 text-slate-700 dark:text-slate-300">
              <p>a. Hitung total = total + daftarNilai[i].</p>
              <p>b. Tampilkan nilai daftarNilai[i] ke layar.</p>
            </div>
            <p className="text-slate-700 dark:text-slate-300">
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">3.</span> Tampilkan total ke layar.
            </p>
            <p className="font-bold text-slate-900 dark:text-slate-100 pt-1">Selesai.</p>
          </div>
        ) : (
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 font-mono text-xs sm:text-[13px] leading-relaxed space-y-2 select-text">
            <p className="text-slate-700 dark:text-slate-300">
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">1.</span> Masukkan nilai target pencarian.
            </p>
            <p className="text-slate-700 dark:text-slate-300">
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">2.</span> Tetapkan daftarNilai = [75, 88, 62, 95, 80], panjangData = 5, i = 0, ditemukan = False, dan posisi = -1.
            </p>
            <p className="font-bold text-sky-700 dark:text-sky-400">
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">3.</span> Selama i &lt; panjangData dan ditemukan == False lakukan:
            </p>
            <div className="pl-5 border-l-2 border-sky-500/50 ml-2 space-y-1.5 py-1 text-slate-700 dark:text-slate-300">
              <p className="font-semibold text-amber-700 dark:text-amber-300">a. Jika daftarNilai[i] == target maka:</p>
              <div className="pl-5 border-l-2 border-emerald-500/50 ml-2">
                <p>i. Tetapkan ditemukan = True dan posisi = i.</p>
              </div>
              <p className="font-semibold text-amber-700 dark:text-amber-300">Selain itu:</p>
              <div className="pl-5 border-l-2 border-rose-500/50 ml-2">
                <p>i. Hitung i = i + 1.</p>
              </div>
            </div>
            <div className="space-y-1 text-slate-700 dark:text-slate-300">
              <p className="font-bold text-amber-700 dark:text-amber-300">
                <span className="text-emerald-700 dark:text-emerald-400 font-bold">4.</span> Jika ditemukan == True maka:
              </p>
              <p className="pl-6">Tampilkan &quot;Ditemukan di indeks&quot;, posisi ke layar.</p>
              <p className="pl-3 font-bold text-amber-700 dark:text-amber-300">Selain itu:</p>
              <p className="pl-6">Tampilkan &quot;Data tidak ditemukan&quot; ke layar.</p>
            </div>
            <p className="font-bold text-slate-900 dark:text-slate-100 pt-1">Selesai.</p>
          </div>
        )}

        <div className="p-3.5 rounded-xl bg-sky-500/5 dark:bg-sky-500/10 border border-sky-500/20 text-xs text-slate-700 dark:text-slate-300 space-y-1.5">
          <div className="flex items-center gap-1.5 font-bold text-sky-700 dark:text-sky-300">
            <Info className="w-3.5 h-3.5 shrink-0" />
            <span>Kaidah Baku Naratif &amp; Prinsip SESE:</span>
          </div>
          <ul className="space-y-1 pl-4 list-disc text-slate-600 dark:text-slate-400 leading-relaxed text-[11.5px]">
            <li>Blok <strong>Jika ... Selain itu:</strong> berada dalam satu nomor urut yang sama (<code>Selain itu:</code> dilarang diberi nomor baru).</li>
            <li>Pencarian Linear menggunakan penanda eksplisit <code>ditemukan == False</code> tanpa kata kunci <code>break</code> (Aturan 41 &amp; 42).</li>
            <li>Baris penutup <code>Selesai.</code> wajib tanpa nomor urut.</li>
          </ul>
        </div>
      </div>

      <div className="pt-3 border-t border-border/40 text-[11px] font-mono text-muted-foreground flex items-center justify-between">
        <span>Model: Atomic Block Narrative</span>
        <span className="text-sky-700 dark:text-sky-400 font-bold">✓ Sesuai Konvensi</span>
      </div>
    </div>
  );

  const renderFlowchartCard = () => (
    <div className="rounded-2xl border-2 border-sky-500/40 bg-card dark:bg-slate-950 p-5 flex flex-col justify-between shadow-xs space-y-4 relative overflow-hidden">
      <div className="space-y-3">
        <div className="flex items-center justify-between pb-3 border-b border-border/60 dark:border-slate-800 text-xs font-bold text-slate-900 dark:text-slate-100">
          <div className="flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <span className="text-sm">2. Flowchart ANSI / ISO ({algoMode === 'traversal' ? 'Preparation FOR' : 'SESE WHILE'})</span>
          </div>
          {viewMode === 'matrix' && (
            <button
              type="button"
              onClick={() => {
                setViewMode('focus');
                setFocusTab('flowchart');
              }}
              className="text-[11px] font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 flex items-center gap-1 cursor-pointer transition-colors"
            >
              <span>Fokus</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Status Simulator */}
        <div className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-border/70 dark:border-slate-800 flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <span className={`w-2 h-2 rounded-full shrink-0 ${isSimPlaying ? 'bg-amber-400 animate-ping' : 'bg-sky-500'}`} />
            <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">{simInfo.title}</span>
          </div>
          <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 shrink-0">
            {simInfo.badge}
          </span>
        </div>

        {/* SVG Diagram */}
        <div className="flex items-center justify-center py-2 bg-slate-50/70 dark:bg-slate-900/40 rounded-xl border border-border/60 overflow-x-auto">
          {algoMode === 'traversal' ? (
            <svg viewBox="0 0 420 360" className="w-full max-w-[380px] h-auto overflow-visible select-none">
              <defs>
                <marker id="m11-arr-slate" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#475569" className="dark:fill-slate-400" />
                </marker>
                <marker id="m11-arr-emerald" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#10b981" />
                </marker>
                <marker id="m11-arr-rose" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#e11d48" />
                </marker>
              </defs>

              {/* MULAI */}
              <rect x="160" y="6" width="100" height="24" rx="12" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
              <text x="210" y="22" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#6ee7b7" fontFamily="monospace">MULAI</text>
              <line x1="210" y1="30" x2="210" y2="48" stroke="#475569" strokeWidth="2" markerEnd="url(#m11-arr-slate)" />

              {/* Inisialisasi */}
              <rect
                x="110"
                y="50"
                width="200"
                height="28"
                rx="6"
                fill={simStep === 1 ? '#0369a1' : '#f0f9ff'}
                stroke="#0284c7"
                strokeWidth={simStep === 1 ? '3' : '2'}
                className="dark:fill-sky-950/80"
              />
              <text
                x="210"
                y="68"
                textAnchor="middle"
                fontSize="10"
                fontWeight="900"
                fill={simStep === 1 ? '#ffffff' : '#082f49'}
                className={simStep === 1 ? 'fill-white' : 'dark:fill-sky-200'}
                fontFamily="monospace"
              >
                n = 5; total = 0
              </text>
              <line x1="210" y1="78" x2="210" y2="96" stroke="#475569" strokeWidth="2" markerEnd="url(#m11-arr-slate)" />

              {/* Preparation Hexagon */}
              <polygon
                points="125,98 295,98 315,118 295,138 125,138 105,118"
                fill={simStep === 2 ? '#0369a1' : '#e0f2fe'}
                stroke={simStep === 2 ? '#fbbf24' : '#0284c7'}
                strokeWidth={simStep === 2 ? '3.5' : '2.5'}
                className="dark:fill-sky-950/90"
              />
              <text
                x="210"
                y="122"
                textAnchor="middle"
                fontSize="11"
                fontWeight="900"
                fill={simStep === 2 ? '#ffffff' : '#0c4a6e'}
                className={simStep === 2 ? 'fill-white' : 'dark:fill-sky-200'}
                fontFamily="monospace"
              >
                i = 0 TO n - 1
              </text>

              {/* Port Bawah Ulangi */}
              <text x="218" y="152" fontSize="9" fontWeight="900" fill="#059669" className="dark:fill-emerald-400">✓ Ulangi</text>
              <line
                x1="210"
                y1="138"
                x2="210"
                y2="164"
                stroke={simStep >= 2 && simStep <= 4 ? '#10b981' : '#475569'}
                strokeWidth={simStep >= 2 && simStep <= 4 ? '3' : '2'}
                markerEnd={simStep >= 2 && simStep <= 4 ? 'url(#m11-arr-emerald)' : 'url(#m11-arr-slate)'}
              />

              {/* Process: total += daftarNilai[i] */}
              <rect
                x="90"
                y="166"
                width="240"
                height="28"
                rx="6"
                fill={simStep === 3 ? '#6d28d9' : '#f5f3ff'}
                stroke="#7c3aed"
                strokeWidth={simStep === 3 ? '3' : '2'}
                className="dark:fill-purple-950/80"
              />
              <text
                x="210"
                y="184"
                textAnchor="middle"
                fontSize="10"
                fontWeight="900"
                fill={simStep === 3 ? '#ffffff' : '#3b0764'}
                className={simStep === 3 ? 'fill-white' : 'dark:fill-purple-200'}
                fontFamily="monospace"
              >
                total = total + daftarNilai[i]
              </text>
              <line x1="210" y1="194" x2="210" y2="212" stroke="#475569" strokeWidth="2" markerEnd="url(#m11-arr-slate)" />

              {/* Parallelogram Output lebar anti-clipping */}
              <polygon
                points="100,214 340,214 320,248 80,248"
                fill={simStep === 4 ? '#059669' : '#ecfdf5'}
                stroke="#059669"
                strokeWidth={simStep === 4 ? '3' : '2'}
                className="dark:fill-emerald-950/80"
              />
              <text
                x="210"
                y="235"
                textAnchor="middle"
                fontSize="10"
                fontWeight="900"
                fill={simStep === 4 ? '#ffffff' : '#064e3b'}
                className={simStep === 4 ? 'fill-white' : 'dark:fill-emerald-200'}
                fontFamily="monospace"
              >
                output(daftarNilai[i])
              </text>

              {/* Loopback Kiri (Next i) bebas tubrukan */}
              <path
                d="M 88 231 L 42 231 L 42 118 L 103 118"
                fill="none"
                stroke={simStep === 4 ? '#10b981' : '#94a3b8'}
                strokeWidth={simStep === 4 ? '3.5' : '1.5'}
                markerEnd="url(#m11-arr-emerald)"
              />
              <text x="36" y="176" textAnchor="middle" fontSize="9" fontWeight="900" fill="#059669" className="dark:fill-emerald-400">Next i</text>

              {/* Exit Kanan -> output total -> SELESAI */}
              <path
                d="M 315 118 L 385 118 L 385 282 L 326 282"
                fill="none"
                stroke={simStep >= 5 ? '#10b981' : '#e11d48'}
                strokeWidth={simStep >= 5 ? '3.5' : '2'}
                markerEnd={simStep >= 5 ? 'url(#m11-arr-emerald)' : 'url(#m11-arr-rose)'}
              />
              <text x="352" y="110" textAnchor="middle" fontSize="9" fontWeight="900" fill="#e11d48" className="dark:fill-rose-400">Selesai</text>

              {/* Parallelogram Output Total */}
              <polygon
                points="100,266 340,266 320,298 80,298"
                fill={simStep === 5 ? '#059669' : '#ecfdf5'}
                stroke="#059669"
                strokeWidth={simStep === 5 ? '3' : '2'}
                className="dark:fill-emerald-950/80"
              />
              <text
                x="210"
                y="286"
                textAnchor="middle"
                fontSize="10"
                fontWeight="900"
                fill={simStep === 5 ? '#ffffff' : '#064e3b'}
                className={simStep === 5 ? 'fill-white' : 'dark:fill-emerald-200'}
                fontFamily="monospace"
              >
                output(&quot;Total:&quot;, total)
              </text>

              <line
                x1="210"
                y1="298"
                x2="210"
                y2="318"
                stroke={simStep === 6 ? '#10b981' : '#475569'}
                strokeWidth={simStep === 6 ? '3.5' : '2'}
                markerEnd={simStep === 6 ? 'url(#m11-arr-emerald)' : 'url(#m11-arr-slate)'}
              />

              {/* SELESAI */}
              <rect x="160" y="320" width="100" height="24" rx="12" fill="#4c0519" stroke="#e11d48" strokeWidth="2" />
              <text x="210" y="336" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#fecdd3" fontFamily="monospace">SELESAI</text>
            </svg>
          ) : (
            <svg viewBox="0 0 460 400" className="w-full max-w-[420px] h-auto overflow-visible select-none">
              <defs>
                <marker id="m11s-arr-slate" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#475569" className="dark:fill-slate-400" />
                </marker>
                <marker id="m11s-arr-emerald" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#10b981" />
                </marker>
                <marker id="m11s-arr-rose" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#e11d48" />
                </marker>
              </defs>

              {/* MULAI */}
              <rect x="175" y="4" width="90" height="22" rx="11" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
              <text x="220" y="19" textAnchor="middle" fontSize="10" fontWeight="900" fill="#6ee7b7" fontFamily="monospace">MULAI</text>
              <line x1="220" y1="26" x2="220" y2="38" stroke="#475569" strokeWidth="2" markerEnd="url(#m11s-arr-slate)" />

              {/* Input(target) Jajar Genjang Lebar */}
              <polygon
                points="125,40 335,40 315,68 105,68"
                fill={simStep === 1 ? '#1d4ed8' : '#eff6ff'}
                stroke="#2563eb"
                strokeWidth="2"
                className="dark:fill-blue-950/80"
              />
              <text
                x="220"
                y="58"
                textAnchor="middle"
                fontSize="10"
                fontWeight="900"
                fill={simStep === 1 ? '#ffffff' : '#1e3a8a'}
                className={simStep === 1 ? 'fill-white' : 'dark:fill-blue-200'}
                fontFamily="monospace"
              >
                input(target)
              </text>
              <line x1="220" y1="68" x2="220" y2="80" stroke="#475569" strokeWidth="2" markerEnd="url(#m11s-arr-slate)" />

              {/* Process: i=0, ditemukan=False, posisi=-1 */}
              <rect
                x="95"
                y="82"
                width="250"
                height="24"
                rx="5"
                fill={simStep === 1 ? '#6d28d9' : '#f5f3ff'}
                stroke="#7c3aed"
                strokeWidth="1.8"
                className="dark:fill-purple-950/80"
              />
              <text
                x="220"
                y="98"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="900"
                fill={simStep === 1 ? '#ffffff' : '#3b0764'}
                className={simStep === 1 ? 'fill-white' : 'dark:fill-purple-200'}
                fontFamily="monospace"
              >
                i = 0; ditemukan = False; posisi = -1
              </text>
              <line x1="220" y1="106" x2="220" y2="122" stroke="#475569" strokeWidth="2" markerEnd="url(#m11s-arr-slate)" />

              {/* Outer Diamond: i < n && ditemukan == False? */}
              <polygon
                points="220,124 330,152 220,180 110,152"
                fill="#451a03"
                stroke={simStep === 2 ? '#10b981' : '#f59e0b'}
                strokeWidth={simStep === 2 ? '3.5' : '2.5'}
              />
              <text x="220" y="150" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#fde68a" fontFamily="monospace">
                i &lt; n &amp;&amp;
              </text>
              <text x="220" y="162" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#fde68a" fontFamily="monospace">
                ditemukan == False?
              </text>

              {/* WHILE True ke bawah */}
              <text x="228" y="192" fontSize="8.5" fontWeight="900" fill="#059669" className="dark:fill-emerald-400">✓ Ya</text>
              <line
                x1="220"
                y1="180"
                x2="220"
                y2="202"
                stroke={simStep >= 2 && simStep <= 5 ? '#10b981' : '#475569'}
                strokeWidth={simStep >= 2 && simStep <= 5 ? '3' : '2'}
                markerEnd="url(#m11s-arr-emerald)"
              />

              {/* Inner Diamond: daftarNilai[i] == target? */}
              <polygon
                points="220,204 315,230 220,256 125,230"
                fill="#451a03"
                stroke={simStep === 3 ? '#10b981' : '#f59e0b'}
                strokeWidth={simStep === 3 ? '3.5' : '2.5'}
              />
              <text x="220" y="233" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#fde68a" fontFamily="monospace">
                daftarNilai[i] == target?
              </text>

              {/* Cabang Ya (Kiri Bawah): ditemukan = True; posisi = i */}
              <path
                d="M 125 230 L 80 230 L 80 272"
                fill="none"
                stroke={simStep === 5 ? '#10b981' : '#059669'}
                strokeWidth={simStep === 5 ? '3.5' : '2'}
                markerEnd="url(#m11s-arr-emerald)"
              />
              <text x="95" y="224" textAnchor="middle" fontSize="8" fontWeight="900" fill="#059669" className="dark:fill-emerald-400">✓ Ya</text>

              <rect
                x="24"
                y="274"
                width="126"
                height="26"
                rx="5"
                fill={simStep === 5 ? '#059669' : '#ecfdf5'}
                stroke="#059669"
                strokeWidth={simStep === 5 ? '3' : '2'}
                className="dark:fill-emerald-950/80"
              />
              <text
                x="87"
                y="291"
                textAnchor="middle"
                fontSize="8.5"
                fontWeight="900"
                fill={simStep === 5 ? '#ffffff' : '#064e3b'}
                className={simStep === 5 ? 'fill-white' : 'dark:fill-emerald-200'}
                fontFamily="monospace"
              >
                ditemukan=True; posisi=i
              </text>

              {/* Cabang Tidak (Kanan Bawah): i = i + 1 */}
              <path
                d="M 315 230 L 340 230 L 340 272"
                fill="none"
                stroke={simStep === 4 ? '#10b981' : '#e11d48'}
                strokeWidth={simStep === 4 ? '3' : '2'}
                markerEnd="url(#m11s-arr-slate)"
              />
              <text x="334" y="224" textAnchor="middle" fontSize="8" fontWeight="900" fill="#e11d48" className="dark:fill-rose-400">✗ Tidak</text>

              <rect
                x="295"
                y="274"
                width="80"
                height="26"
                rx="5"
                fill={simStep === 4 ? '#0284c7' : '#e0f2fe'}
                stroke="#0284c7"
                strokeWidth={simStep === 4 ? '3' : '2'}
                className="dark:fill-sky-950/80"
              />
              <text
                x="335"
                y="291"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="900"
                fill={simStep === 4 ? '#ffffff' : '#0369a1'}
                className={simStep === 4 ? 'fill-white' : 'dark:fill-sky-200'}
                fontFamily="monospace"
              >
                i = i + 1
              </text>

              {/* Merge + Loopback ke atas Outer Diamond */}
              <path d="M 87 300 L 87 316 L 220 316" fill="none" stroke={simStep === 5 ? '#10b981' : '#64748b'} strokeWidth={simStep === 5 ? '3' : '1.5'} />
              <path d="M 335 300 L 335 316 L 220 316" fill="none" stroke={simStep === 4 ? '#10b981' : '#64748b'} strokeWidth={simStep === 4 ? '3' : '1.5'} />
              <circle cx="220" cy="316" r="5" fill="#0284c7" />
              <path
                d="M 215 316 L 12 316 L 12 114 L 218 114"
                fill="none"
                stroke={simStep === 4 || simStep === 5 ? '#10b981' : '#94a3b8'}
                strokeWidth={simStep === 4 || simStep === 5 ? '3' : '1.5'}
                markerEnd="url(#m11s-arr-emerald)"
              />
              <text x="34" y="212" fontSize="8" fontWeight="900" fill="#059669" className="dark:fill-emerald-400">Loop</text>

              {/* WHILE False -> Output hasil akhir -> SELESAI */}
              <path
                d="M 330 152 L 420 152 L 420 348 L 325 348"
                fill="none"
                stroke={simStep === 6 ? '#10b981' : '#e11d48'}
                strokeWidth={simStep === 6 ? '3.5' : '2'}
                markerEnd={simStep === 6 ? 'url(#m11s-arr-emerald)' : 'url(#m11s-arr-rose)'}
              />
              <text x="378" y="145" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#e11d48" className="dark:fill-rose-400">✗ False</text>

              {/* Output hasil akhir */}
              <polygon
                points="115,332 335,332 315,362 95,362"
                fill={simStep === 6 ? '#059669' : '#ecfdf5'}
                stroke="#059669"
                strokeWidth={simStep === 6 ? '3' : '2'}
                className="dark:fill-emerald-950/80"
              />
              <text
                x="215"
                y="351"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="900"
                fill={simStep === 6 ? '#ffffff' : '#064e3b'}
                className={simStep === 6 ? 'fill-white' : 'dark:fill-emerald-200'}
                fontFamily="monospace"
              >
                output(hasil, posisi)
              </text>
              <line x1="215" y1="362" x2="215" y2="375" stroke="#10b981" strokeWidth="2.5" markerEnd="url(#m11s-arr-emerald)" />

              {/* SELESAI */}
              <rect x="170" y="376" width="90" height="22" rx="11" fill="#4c0519" stroke="#e11d48" strokeWidth="2" />
              <text x="215" y="391" textAnchor="middle" fontSize="10" fontWeight="900" fill="#fecdd3" fontFamily="monospace">SELESAI</text>
            </svg>
          )}
        </div>
      </div>

      <div className="pt-2 border-t border-border/40 text-[11px] text-muted-foreground flex items-center justify-between">
        <span>{algoMode === 'traversal' ? 'Simbol FOR: Preparation Hexagon' : 'Kontrol Pencarian: SESE WHILE (Tanpa break)'}</span>
        <span className="font-bold text-sky-700 dark:text-sky-400">✓ ANSI / ISO Standard</span>
      </div>
    </div>
  );

  const renderPseudocodeCard = () => (
    <div className="rounded-2xl border border-border/80 dark:border-slate-800 bg-card dark:bg-slate-950/90 p-5 flex flex-col justify-between shadow-xs space-y-4">
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-border/60 dark:border-slate-800 text-xs font-bold text-slate-900 dark:text-slate-100">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span className="text-sm">3. Pseudocode Standar CLRS (3 Blok)</span>
          </div>
          {viewMode === 'matrix' && (
            <button
              type="button"
              onClick={() => {
                setViewMode('focus');
                setFocusTab('pseudocode');
              }}
              className="text-[11px] font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 flex items-center gap-1 cursor-pointer transition-colors"
            >
              <span>Fokus</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 font-mono text-xs leading-relaxed overflow-x-auto space-y-2 select-text">
          <div>
            <span className="text-blue-700 dark:text-sky-400 font-bold">PROGRAM</span>{' '}
            <span className="text-slate-900 dark:text-slate-100 font-bold">
              {algoMode === 'traversal' ? 'AkumulasiListNilai' : 'PencarianLinearTerstruktur'}
            </span>{' '}
            <span className="text-slate-500 italic text-[11px]">
              {algoMode === 'traversal' ? '// Jumlahkan semua elemen list' : '// Cari indeks nilai secara SESE'}
            </span>
          </div>

          <div className="pt-1">
            <div className="text-blue-700 dark:text-sky-400 font-bold">KAMUS:</div>
            <div className="pl-4 text-slate-800 dark:text-slate-200 space-y-0.5">
              <div>
                daftarNilai : <span className="text-purple-700 dark:text-violet-400 font-bold">list of integer</span>
              </div>
              {algoMode === 'traversal' ? (
                <div>
                  panjangData, indeks, total : <span className="text-purple-700 dark:text-violet-400 font-bold">integer</span>
                </div>
              ) : (
                <>
                  <div>
                    panjangData, target, indeks, posisi : <span className="text-purple-700 dark:text-violet-400 font-bold">integer</span>
                  </div>
                  <div>
                    ditemukan : <span className="text-purple-700 dark:text-violet-400 font-bold">boolean</span>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="pt-1">
            <div className="text-blue-700 dark:text-sky-400 font-bold">ALGORITMA:</div>
            {algoMode === 'traversal' ? (
              <div className="pl-4 space-y-1 text-slate-800 dark:text-slate-200">
                <div>daftarNilai <span className="text-rose-600 dark:text-rose-400 font-bold">=</span> [75, 88, 62, 95, 80]</div>
                <div>panjangData <span className="text-rose-600 dark:text-rose-400 font-bold">=</span> 5</div>
                <div>total <span className="text-rose-600 dark:text-rose-400 font-bold">=</span> 0</div>
                <div className="text-blue-700 dark:text-sky-400 font-bold">
                  for indeks = 0 to panjangData - 1 do
                </div>
                <div className="pl-4">
                  <div>total <span className="text-rose-600 dark:text-rose-400 font-bold">=</span> total + daftarNilai[indeks]</div>
                  <div><span className="text-amber-800 dark:text-amber-300 font-bold">output</span>(<span className="text-emerald-700 dark:text-emerald-300">&quot;Nilai:&quot;</span>, daftarNilai[indeks])</div>
                </div>
                <div className="text-blue-700 dark:text-sky-400 font-bold">endfor</div>
                <div><span className="text-amber-800 dark:text-amber-300 font-bold">output</span>(<span className="text-emerald-700 dark:text-emerald-300">&quot;Total:&quot;</span>, total)</div>
              </div>
            ) : (
              <div className="pl-4 space-y-1 text-slate-800 dark:text-slate-200">
                <div><span className="text-amber-800 dark:text-amber-300 font-bold">input</span>(target)</div>
                <div>daftarNilai <span className="text-rose-600 dark:text-rose-400 font-bold">=</span> [75, 88, 62, 95, 80]</div>
                <div>panjangData <span className="text-rose-600 dark:text-rose-400 font-bold">=</span> 5</div>
                <div>indeks <span className="text-rose-600 dark:text-rose-400 font-bold">=</span> 0</div>
                <div>ditemukan <span className="text-rose-600 dark:text-rose-400 font-bold">=</span> false</div>
                <div>posisi <span className="text-rose-600 dark:text-rose-400 font-bold">=</span> -1</div>
                <div className="text-blue-700 dark:text-sky-400 font-bold">
                  while indeks &lt; panjangData and ditemukan == false do
                </div>
                <div className="pl-4 space-y-0.5">
                  <div className="text-blue-700 dark:text-sky-400 font-bold">
                    if daftarNilai[indeks] == target then
                  </div>
                  <div className="pl-4">
                    <div>ditemukan <span className="text-rose-600 dark:text-rose-400 font-bold">=</span> true</div>
                    <div>posisi <span className="text-rose-600 dark:text-rose-400 font-bold">=</span> indeks</div>
                  </div>
                  <div className="text-blue-700 dark:text-sky-400 font-bold">else</div>
                  <div className="pl-4">
                    <div>indeks <span className="text-rose-600 dark:text-rose-400 font-bold">=</span> indeks + 1</div>
                  </div>
                  <div className="text-blue-700 dark:text-sky-400 font-bold">endif</div>
                </div>
                <div className="text-blue-700 dark:text-sky-400 font-bold">endwhile</div>
                <div className="text-blue-700 dark:text-sky-400 font-bold">if ditemukan == true then</div>
                <div className="pl-4">
                  <span className="text-amber-800 dark:text-amber-300 font-bold">output</span>(<span className="text-emerald-700 dark:text-emerald-300">&quot;Ditemukan di indeks&quot;</span>, posisi)
                </div>
                <div className="text-blue-700 dark:text-sky-400 font-bold">else</div>
                <div className="pl-4">
                  <span className="text-amber-800 dark:text-amber-300 font-bold">output</span>(<span className="text-emerald-700 dark:text-emerald-300">&quot;Data tidak ditemukan&quot;</span>)
                </div>
                <div className="text-blue-700 dark:text-sky-400 font-bold">endif</div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="pt-3 border-t border-border/40 text-[11px] font-mono text-muted-foreground flex items-center justify-between">
        <span>Standar: CLRS 3 Blok (I/O Universal)</span>
        <span className="text-emerald-700 dark:text-emerald-400 font-bold">✓ Variabel Deskriptif</span>
      </div>
    </div>
  );

  const renderCodeCard = () => (
    <div className="rounded-2xl border border-border/80 dark:border-slate-800 bg-card dark:bg-slate-950/90 p-5 flex flex-col justify-between shadow-xs space-y-4">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border/60 dark:border-slate-800 text-xs font-bold text-slate-900 dark:text-slate-100">
          <div className="flex items-center gap-2">
            <Code2 className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span className="text-sm">4. Kode Program Dwibahasa</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex p-0.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px]">
              <button
                type="button"
                onClick={() => setActiveLang('python')}
                className={`px-2.5 py-1 rounded-md font-bold transition-all cursor-pointer ${
                  activeLang === 'python' ? 'bg-sky-600 text-white' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Python
              </button>
              <button
                type="button"
                onClick={() => setActiveLang('javascript')}
                className={`px-2.5 py-1 rounded-md font-bold transition-all cursor-pointer ${
                  activeLang === 'javascript' ? 'bg-amber-600 text-white' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                JavaScript
              </button>
            </div>

            {viewMode === 'matrix' && (
              <button
                type="button"
                onClick={() => {
                  setViewMode('focus');
                  setFocusTab('kode');
                }}
                className="text-[11px] font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 flex items-center gap-1 cursor-pointer transition-colors"
              >
                <span>Fokus</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {algoMode === 'search' && (
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs">
            <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <Search className="w-3.5 h-3.5 text-sky-600" />
              <span>Pilih Target Pencarian:</span>
            </span>
            <div className="flex flex-wrap gap-1.5">
              {[75, 62, 95, 40].map((val) => (
                <button
                  type="button"
                  key={val}
                  onClick={() => {
                    setTargetSearch(val);
                    resetCodeSimulation();
                  }}
                  className={`px-2.5 py-1 rounded-lg font-mono font-bold text-[11px] cursor-pointer transition-all ${
                    targetSearch === val
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {val} {val === 40 ? '(Tidak Ada)' : ''}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Code Viewer Dual-Mode */}
        <pre className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-900 dark:text-slate-100 leading-relaxed overflow-x-auto">
          {activeLang === 'python' ? pythonCodeText : jsCodeText}
        </pre>

        {/* Controls & Mini RAM */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={isCodeRunning}
            onClick={runCodeSimulation}
            className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{isCodeRunning ? 'Menjalankan...' : 'Simulasikan Eksekusi'}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
            {ramI !== null && (
              <span className="px-2 py-0.5 rounded bg-sky-500/15 text-sky-800 dark:text-sky-300 border border-sky-500/30 font-bold">
                i: {ramI}
              </span>
            )}
            {algoMode === 'traversal' && ramTotal !== null && (
              <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30 font-bold">
                total: {ramTotal}
              </span>
            )}
            {algoMode === 'search' && ramFound !== null && (
              <span className="px-2 py-0.5 rounded bg-purple-500/15 text-purple-800 dark:text-purple-300 border border-purple-500/30 font-bold">
                ditemukan: {String(ramFound)} | pos: {ramPos}
              </span>
            )}
          </div>
        </div>

        {/* Mini Console Output */}
        <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 font-mono text-[11px] min-h-[82px] max-h-[140px] overflow-y-auto space-y-0.5">
          <div className="text-slate-600 dark:text-slate-400 text-[10px] flex items-center gap-1 pb-1 border-b border-slate-200 dark:border-slate-800 mb-1">
            <Terminal className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
            <span>Output Terminal:</span>
          </div>
          {codeConsoleOutput.length === 0 ? (
            <span className="text-slate-500 italic">Tekan &quot;Simulasikan Eksekusi&quot; untuk melihat jejak langkah...</span>
          ) : (
            codeConsoleOutput.map((line, i) => (
              <div key={i} className="text-emerald-800 dark:text-emerald-300 font-semibold">
                {line}
              </div>
            ))
          )}
        </div>
      </div>

      <div className="pt-3 border-t border-border/40 text-[11px] font-mono text-muted-foreground flex items-center justify-between">
        <span>Bahasa: {activeLang === 'python' ? 'Python 3' : 'JavaScript ES6+'}</span>
        <span className="text-amber-700 dark:text-amber-400 font-bold">✓ Dual-Language</span>
      </div>
    </div>
  );

  return (
    <div className="w-full my-8 space-y-6">
      {/* ─── HEADER TOOLBAR ─── */}
      <div className="p-4 md:p-6 rounded-2xl bg-card border border-border/80 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
            <Layers className="w-5 h-5 md:w-6 md:h-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                Matriks 4 Representasi Baku (Aturan 38, 41 &amp; 42)
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                Traversal FOR &amp; Linear Search SESE
              </span>
            </div>
            <h3 className="text-lg md:text-xl font-black text-slate-900 dark:text-slate-100">
              Komparasi 4 Representasi Algoritma Pemrosesan List
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Switcher Algoritma */}
          <div className="flex items-center p-1 rounded-xl bg-sky-500/10 border border-sky-500/30 text-xs font-bold">
            <button
              type="button"
              onClick={() => {
                setAlgoMode('traversal');
                setSimStep(0);
                setIsSimPlaying(false);
                resetCodeSimulation();
              }}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                algoMode === 'traversal' ? 'bg-sky-600 text-white shadow-xs' : 'text-sky-800 dark:text-sky-300'
              }`}
            >
              Traversal (FOR)
            </button>
            <button
              type="button"
              onClick={() => {
                setAlgoMode('search');
                setSimStep(0);
                setIsSimPlaying(false);
                resetCodeSimulation();
              }}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                algoMode === 'search' ? 'bg-sky-600 text-white shadow-xs' : 'text-sky-800 dark:text-sky-300'
              }`}
            >
              Linear Search (WHILE)
            </button>
          </div>

          {/* Toggle Matriks vs Fokus */}
          <div className="flex items-center p-1 rounded-xl bg-secondary/60 border border-border/70 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setViewMode('matrix')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'matrix' ? 'bg-background text-sky-700 dark:text-sky-300 font-bold shadow-xs' : 'text-muted-foreground'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Matriks 2 Kolom</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('focus')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'focus' ? 'bg-background text-sky-700 dark:text-sky-300 font-bold shadow-xs' : 'text-muted-foreground'
              }`}
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Fokus Terpisah</span>
            </button>
          </div>

          {/* Tombol Animasi Alur Flowchart */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                if (isSimPlaying) {
                  setIsSimPlaying(false);
                } else {
                  if (simStep === 0) setSimStep(1);
                  setIsSimPlaying(true);
                }
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                isSimPlaying ? 'bg-amber-500 text-white animate-pulse' : 'bg-sky-600 hover:bg-sky-700 text-white'
              }`}
            >
              {isSimPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isSimPlaying ? 'Jeda' : 'Animasi Alur'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setIsSimPlaying(false);
                setSimStep(0);
              }}
              className="p-1.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-secondary cursor-pointer"
              title="Reset Simulasi Flowchart"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* ─── KONTEN MATRIKS 2 KOLOM ATAU FOKUS ─── */}
      {viewMode === 'matrix' ? (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch"
        >
          {renderNaratifCard()}
          {renderFlowchartCard()}
          {renderPseudocodeCard()}
          {renderCodeCard()}
        </motion.div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {([
              { key: 'naratif', label: '1. Naratif' },
              { key: 'flowchart', label: '2. Flowchart' },
              { key: 'pseudocode', label: '3. Pseudocode' },
              { key: 'kode', label: '4. Kode Program' },
            ] as const).map((t) => (
              <button
                type="button"
                key={t.key}
                onClick={() => setFocusTab(t.key)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer transition-all ${
                  focusTab === t.key
                    ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                    : 'bg-card text-slate-700 dark:text-slate-300 border-border'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {focusTab === 'naratif' && renderNaratifCard()}
          {focusTab === 'flowchart' && renderFlowchartCard()}
          {focusTab === 'pseudocode' && renderPseudocodeCard()}
          {focusTab === 'kode' && renderCodeCard()}
        </div>
      )}
    </div>
  );
}
