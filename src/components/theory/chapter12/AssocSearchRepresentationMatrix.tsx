"use client";

import React, { useState, useEffect, useRef } from 'react';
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

interface StudentRec {
  nim: string;
  nama: string;
  ipk: number;
}

const SAMPLE_RECORDS: StudentRec[] = [
  { nim: '1126001', nama: 'Rani', ipk: 3.85 },
  { nim: '1126002', nama: 'Bagas', ipk: 3.25 },
  { nim: '1126003', nama: 'Sinta', ipk: 3.72 },
  { nim: '1126004', nama: 'Doni', ipk: 3.4 },
];

export default function AssocSearchRepresentationMatrix() {
  const [viewMode, setViewMode] = useState<'matrix' | 'focus'>('matrix');
  const [algoMode, setAlgoMode] = useState<'traversal_filter' | 'dict_search'>('dict_search');
  const [focusTab, setFocusTab] = useState<'naratif' | 'flowchart' | 'pseudocode' | 'kode'>('flowchart');
  const [activeLang, setActiveLang] = useState<'python' | 'javascript'>('python');

  // Flowchart step simulation (0..6)
  const [simStep, setSimStep] = useState<number>(0);
  const [isSimPlaying, setIsSimPlaying] = useState<boolean>(false);

  // Code execution & RAM State
  const [targetNim, setTargetNim] = useState<string>('1126003');
  const [codeConsoleOutput, setCodeConsoleOutput] = useState<string[]>([]);
  const [isCodeRunning, setIsCodeRunning] = useState<boolean>(false);
  const [ramI, setRamI] = useState<number | null>(null);
  const [ramCount, setRamCount] = useState<number | null>(null);
  const [ramFound, setRamFound] = useState<boolean | null>(null);
  const [ramResultName, setRamResultName] = useState<string | null>(null);

  const simIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (simIntervalRef.current) clearInterval(simIntervalRef.current);
    };
  }, []);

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
    if (simIntervalRef.current) {
      clearInterval(simIntervalRef.current);
      simIntervalRef.current = null;
    }
    setIsCodeRunning(false);
    setCodeConsoleOutput([]);
    setRamI(null);
    setRamCount(null);
    setRamFound(null);
    setRamResultName(null);
  };

  const runCodeSimulation = () => {
    resetCodeSimulation();
    setIsCodeRunning(true);

    if (algoMode === 'traversal_filter') {
      let idx = 0;
      let passedCount = 0;
      const logs: string[] = ['=== FILTER MAHASISWA IPK >= 3.5 ==='];

      simIntervalRef.current = setInterval(() => {
        if (idx < SAMPLE_RECORDS.length) {
          const rec = SAMPLE_RECORDS[idx];
          setRamI(idx);
          if (rec.ipk >= 3.5) {
            passedCount++;
            setRamCount(passedCount);
            logs.push(`[${idx}] ${rec.nama} (IPK ${rec.ipk.toFixed(2)}) -> LOLOS | jumlah = ${passedCount}`);
          } else {
            logs.push(`[${idx}] ${rec.nama} (IPK ${rec.ipk.toFixed(2)}) -> Lewati`);
          }
          setCodeConsoleOutput([...logs]);
          idx++;
        } else {
          if (simIntervalRef.current) clearInterval(simIntervalRef.current);
          simIntervalRef.current = null;
          logs.push(`Total Lolos Filter = ${passedCount} mahasiswa`);
          setCodeConsoleOutput([...logs]);
          setIsCodeRunning(false);
        }
      }, 750);
    } else {
      let idx = 0;
      let found = false;
      const logs: string[] = [`=== PENCARIAN REKOR NIM "${targetNim}" (SESE) ===`];

      simIntervalRef.current = setInterval(() => {
        if (idx < SAMPLE_RECORDS.length && !found) {
          const rec = SAMPLE_RECORDS[idx];
          setRamI(idx);
          if (rec.nim === targetNim) {
            found = true;
            setRamFound(true);
            setRamResultName(rec.nama);
            logs.push(`Cek [${idx}]: nim == "${rec.nim}" -> COCOK! nama = "${rec.nama}"`);
            setCodeConsoleOutput([...logs]);
            if (simIntervalRef.current) clearInterval(simIntervalRef.current);
            simIntervalRef.current = null;
            logs.push(`Output: Ditemukan -> ${rec.nama} (IPK ${rec.ipk.toFixed(2)})`);
            setCodeConsoleOutput([...logs]);
            setIsCodeRunning(false);
          } else {
            setRamFound(false);
            logs.push(`Cek [${idx}]: "${rec.nim}" != "${targetNim}" -> geser i = ${idx + 1}`);
            setCodeConsoleOutput([...logs]);
            idx++;
          }
        } else {
          if (simIntervalRef.current) clearInterval(simIntervalRef.current);
          simIntervalRef.current = null;
          if (!found) {
            setRamFound(false);
            setRamResultName('-');
            logs.push(`Output: NIM "${targetNim}" tidak ditemukan.`);
            setCodeConsoleOutput([...logs]);
          }
          setIsCodeRunning(false);
        }
      }, 750);
    }
  };

  const getSimStepDescription = () => {
    if (algoMode === 'traversal_filter') {
      switch (simStep) {
        case 1:
          return {
            title: 'Langkah 1: Inisialisasi List of Dicts',
            desc: 'Menetapkan panjang n = 4 rekaman kamus dan jumlahLolos = 0.',
            badge: 'Setup Awal',
          };
        case 2:
          return {
            title: 'Langkah 2: Evaluasi FOR Hexagon (i = 0 TO n - 1)',
            desc: 'Selama indeks i masih di dalam rentang 0 s.d. n - 1, aliran turun ke tubuh filter.',
            badge: 'Hexagon FOR',
          };
        case 3:
          return {
            title: 'Langkah 3: Uji Kondisi daftarMhs[i]["ipk"] >= 3.5?',
            desc: 'Membaca nilai field "ipk" dari kamus ke-i (sisi RHS) lalu membandingkan >= 3.5.',
            badge: 'Filter Field Dict',
          };
        case 4:
          return {
            title: 'Langkah 4: Cabang Lolos -> Tambah Counter & Output Nama',
            desc: 'Jika True, jumlahLolos bertambah +1 dan field "nama" ditampilkan ke layar.',
            badge: '✓ Lolos Filter',
          };
        case 5:
          return {
            title: 'Langkah 5: Kembali Lewat Rel Bus Kiri (Next i)',
            desc: 'Alur dari merge node kembali ke sisi kiri Segi Enam untuk memeriksa rekaman berikutnya.',
            badge: 'Loopback Kiri',
          };
        case 6:
          return {
            title: 'Langkah 6: Keluar Sisi Kanan -> Output Total & SELESAI',
            desc: 'Setelah seluruh rekaman diperiksa, cetak total jumlahLolos lalu masuk SELESAI.',
            badge: 'SELESAI',
          };
        default:
          return {
            title: 'Mode Standby / Flowchart Filter List of Dicts',
            desc: 'Klik "Animasi Alur" untuk melihat cara kerja perulangan FOR + seleksi field Dictionary.',
            badge: 'Standby',
          };
      }
    } else {
      switch (simStep) {
        case 1:
          return {
            title: 'Langkah 1: Input targetNim & Inisialisasi Flag',
            desc: 'Menerima targetNim, menetapkan i = 0, ditemukan = False, dan hasilNama = "-".',
            badge: 'Inisialisasi',
          };
        case 2:
          return {
            title: 'Langkah 2: Uji Gerbang WHILE (i < n && ditemukan == False)',
            desc: 'Selama masih ada rekaman tersisa DAN belum ditemukan, loop berlanjut.',
            badge: 'Gerbang WHILE',
          };
        case 3:
          return {
            title: 'Langkah 3: Uji Kecocokan daftarMhs[i]["nim"] == targetNim?',
            desc: 'Mengakses kunci "nim" milik dictionary pada indeks ke-i lalu membandingkan nilainya.',
            badge: 'Cek Field Key',
          };
        case 4:
          return {
            title: 'Langkah 4: Cabang Tidak Cocok (i = i + 1)',
            desc: 'Jika belum cocok, indeks i bergeser maju dan kembali menguji syarat WHILE.',
            badge: 'Geser i + 1',
          };
        case 5:
          return {
            title: 'Langkah 5: Cabang Cocok -> ditemukan = True; hasilNama = ...',
            desc: 'Menyalakan flag ditemukan = True dan menyalin field "nama". Loop berhenti bersih tanpa break!',
            badge: 'ditemukan = True',
          };
        case 6:
          return {
            title: 'Langkah 6: Output Hasil Pencarian & SELESAI',
            desc: 'Keluar dari WHILE saat syarat False, lalu cetak hasilNama ke terminator SELESAI.',
            badge: 'SELESAI',
          };
        default:
          return {
            title: 'Mode Standby / Flowchart Search Record via Key (SESE)',
            desc: 'Klik "Animasi Alur" untuk menyimak pencarian terstruktur pada List of Dictionaries.',
            badge: 'Standby',
          };
      }
    }
  };

  const simInfo = getSimStepDescription();

  const pythonCodeText =
    algoMode === 'traversal_filter'
      ? `daftar_mhs = [
    {"nim": "1126001", "nama": "Rani", "ipk": 3.85},
    {"nim": "1126002", "nama": "Bagas", "ipk": 3.25},
    {"nim": "1126003", "nama": "Sinta", "ipk": 3.72},
    {"nim": "1126004", "nama": "Doni", "ipk": 3.40}
]
jumlah_lolos = 0

for i in range(len(daftar_mhs)):
    if daftar_mhs[i]["ipk"] >= 3.5:
        jumlah_lolos = jumlah_lolos + 1
        print("Cumlaude:", daftar_mhs[i]["nama"])

print("Total Lolos =", jumlah_lolos)`
      : `daftar_mhs = [
    {"nim": "1126001", "nama": "Rani", "ipk": 3.85},
    {"nim": "1126002", "nama": "Bagas", "ipk": 3.25},
    {"nim": "1126003", "nama": "Sinta", "ipk": 3.72},
    {"nim": "1126004", "nama": "Doni", "ipk": 3.40}
]
target_nim = "${targetNim}"
i = 0
ditemukan = False
hasil_nama = "-"

while i < len(daftar_mhs) and ditemukan == False:
    if daftar_mhs[i]["nim"] == target_nim:
        ditemukan = True
        hasil_nama = daftar_mhs[i]["nama"]
    else:
        i = i + 1

if ditemukan == True:
    print("Ditemukan:", hasil_nama)
else:
    print("NIM tidak ditemukan")`;

  const jsCodeText =
    algoMode === 'traversal_filter'
      ? `const daftarMhs = [
    { nim: "1126001", nama: "Rani", ipk: 3.85 },
    { nim: "1126002", nama: "Bagas", ipk: 3.25 },
    { nim: "1126003", nama: "Sinta", ipk: 3.72 },
    { nim: "1126004", nama: "Doni", ipk: 3.40 }
];
let jumlahLolos = 0;

for (let i = 0; i < daftarMhs.length; i++) {
    if (daftarMhs[i]["ipk"] >= 3.5) {
        jumlahLolos = jumlahLolos + 1;
        console.log("Cumlaude:", daftarMhs[i]["nama"]);
    }
}

console.log("Total Lolos =", jumlahLolos);`
      : `const daftarMhs = [
    { nim: "1126001", nama: "Rani", ipk: 3.85 },
    { nim: "1126002", nama: "Bagas", ipk: 3.25 },
    { nim: "1126003", nama: "Sinta", ipk: 3.72 },
    { nim: "1126004", nama: "Doni", ipk: 3.40 }
];
let targetNim = "${targetNim}";
let i = 0;
let ditemukan = false;
let hasilNama = "-";

while (i < daftarMhs.length && ditemukan === false) {
    if (daftarMhs[i]["nim"] === targetNim) {
        ditemukan = true;
        hasilNama = daftarMhs[i]["nama"];
    } else {
        i = i + 1;
    }
}

if (ditemukan === true) {
    console.log("Ditemukan:", hasilNama);
} else {
    console.log("NIM tidak ditemukan");
}`;

  const renderNaratifCard = () => (
    <div className="rounded-2xl border border-border/80 dark:border-slate-800 bg-card dark:bg-slate-950/90 p-5 flex flex-col justify-between shadow-xs space-y-4">
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-border/60 dark:border-slate-800 text-xs font-bold text-slate-900 dark:text-slate-100">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span className="text-sm">1. Algoritma Naratif ({algoMode === 'traversal_filter' ? 'Filter IPK' : 'Search NIM SESE'})</span>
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

        {algoMode === 'traversal_filter' ? (
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 font-mono text-xs sm:text-[13px] leading-relaxed space-y-2 select-text">
            <p className="text-slate-700 dark:text-slate-300">
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">1.</span> Tetapkan daftarMhs berisi 4 record Dictionary, n = 4, dan jumlahLolos = 0.
            </p>
            <p className="font-bold text-sky-700 dark:text-sky-400">
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">2.</span> Untuk setiap indeks i dari 0 sampai n - 1 lakukan:
            </p>
            <div className="pl-5 border-l-2 border-sky-500/50 ml-2 space-y-1.5 py-1 text-slate-700 dark:text-slate-300">
              <p className="font-semibold text-amber-700 dark:text-amber-300">a. Jika daftarMhs[i][&quot;ipk&quot;] &gt;= 3.5 maka:</p>
              <div className="pl-5 border-l-2 border-emerald-500/50 ml-2 space-y-1">
                <p>i. Hitung jumlahLolos = jumlahLolos + 1.</p>
                <p>ii. Tampilkan daftarMhs[i][&quot;nama&quot;] ke layar.</p>
              </div>
            </div>
            <p className="text-slate-700 dark:text-slate-300">
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">3.</span> Tampilkan jumlahLolos ke layar.
            </p>
            <p className="font-bold text-slate-900 dark:text-slate-100 pt-1">Selesai.</p>
          </div>
        ) : (
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 font-mono text-xs sm:text-[13px] leading-relaxed space-y-2 select-text">
            <p className="text-slate-700 dark:text-slate-300">
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">1.</span> Masukkan nilai targetNim yang dicari.
            </p>
            <p className="text-slate-700 dark:text-slate-300">
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">2.</span> Tetapkan daftarMhs (panjang n = 4), i = 0, ditemukan = False, dan hasilNama = &quot;-&quot;.
            </p>
            <p className="font-bold text-sky-700 dark:text-sky-400">
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">3.</span> Selama i &lt; n dan ditemukan == False lakukan:
            </p>
            <div className="pl-5 border-l-2 border-sky-500/50 ml-2 space-y-1.5 py-1 text-slate-700 dark:text-slate-300">
              <p className="font-semibold text-amber-700 dark:text-amber-300">a. Jika daftarMhs[i][&quot;nim&quot;] == targetNim maka:</p>
              <div className="pl-5 border-l-2 border-emerald-500/50 ml-2">
                <p>i. Tetapkan ditemukan = True dan hasilNama = daftarMhs[i][&quot;nama&quot;].</p>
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
              <p className="pl-6">Tampilkan &quot;Ditemukan:&quot;, hasilNama ke layar.</p>
              <p className="pl-3 font-bold text-amber-700 dark:text-amber-300">Selain itu:</p>
              <p className="pl-6">Tampilkan &quot;NIM tidak ditemukan&quot; ke layar.</p>
            </div>
            <p className="font-bold text-slate-900 dark:text-slate-100 pt-1">Selesai.</p>
          </div>
        )}

        <div className="p-3.5 rounded-xl bg-indigo-500/5 dark:bg-indigo-500/10 border border-indigo-500/20 text-xs text-slate-700 dark:text-slate-300 space-y-1.5">
          <div className="flex items-center gap-1.5 font-bold text-indigo-700 dark:text-indigo-300">
            <Info className="w-4 h-4 shrink-0" />
            <span>Kaidah Akses Berantai List + Dict:</span>
          </div>
          <p className="leading-relaxed">
            Perhatikan notasi akses ganda: <code className="font-mono font-bold">[i]</code> memilih <strong>baris rekaman</strong> di List, lalu <code className="font-mono font-bold">[&quot;nim&quot;]</code> atau <code className="font-mono font-bold">[&quot;ipk&quot;]</code> memilih <strong>kolom kunci</strong> pada Dictionary!
          </p>
        </div>
      </div>

      <div className="pt-3 border-t border-border/40 text-[11px] font-mono text-muted-foreground flex items-center justify-between">
        <span>Penomoran: Blok IF-ELSE 1 Nomor</span>
        <span className="text-emerald-700 dark:text-emerald-400 font-bold">✓ Terstandar</span>
      </div>
    </div>
  );

  const renderFlowchartCard = () => (
    <div className="rounded-2xl border border-border/80 dark:border-slate-800 bg-card dark:bg-slate-950/90 p-5 flex flex-col justify-between shadow-xs space-y-4">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border/60 dark:border-slate-800 text-xs font-bold text-slate-900 dark:text-slate-100">
          <div className="flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            <span className="text-sm">2. Flowchart ANSI/ISO ({algoMode === 'traversal_filter' ? 'Hexagon FOR' : 'SESE WHILE'})</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (simStep === 0 && !isSimPlaying) setSimStep(1);
                setIsSimPlaying(!isSimPlaying);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
                isSimPlaying
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm'
              }`}
            >
              {isSimPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isSimPlaying ? 'Jeda' : 'Animasi Alur'}</span>
            </button>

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
        </div>

        <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 text-xs">
          <div className="min-w-0">
            <div className="font-bold text-indigo-700 dark:text-indigo-300 truncate">{simInfo.title}</div>
            <div className="text-[11px] text-slate-600 dark:text-slate-400 truncate">{simInfo.desc}</div>
          </div>
          <span className="shrink-0 px-2.5 py-1 rounded-full bg-indigo-500/15 text-indigo-800 dark:text-indigo-300 font-mono font-bold text-[10px] border border-indigo-500/30">
            {simInfo.badge}
          </span>
        </div>

        <div className="w-full overflow-x-auto flex justify-center p-2 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800/80">
          {algoMode === 'traversal_filter' ? (
            <svg viewBox="0 0 460 400" className="w-full max-w-[460px] h-auto select-none">
              <defs>
                <marker id="m12f-arr-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
                </marker>
                <marker id="m12f-arr-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
                </marker>
              </defs>

              {/* MULAI */}
              <rect x="175" y="10" width="90" height="24" rx="12" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
              <text x="220" y="26" textAnchor="middle" fontSize="10" fontWeight="900" fill="#a7f3d0" fontFamily="monospace">MULAI</text>
              <line x1="220" y1="34" x2="220" y2="48" stroke="#475569" strokeWidth="2" markerEnd="url(#m12f-arr-slate)" />

              {/* Setup */}
              <rect
                x="110"
                y="50"
                width="220"
                height="26"
                rx="6"
                fill={simStep === 1 ? '#0284c7' : '#e0f2fe'}
                stroke="#0284c7"
                strokeWidth={simStep === 1 ? '3' : '2'}
                className="dark:fill-sky-950/80"
              />
              <text
                x="220"
                y="67"
                textAnchor="middle"
                fontSize="10"
                fontWeight="900"
                fill={simStep === 1 ? '#ffffff' : '#082f49'}
                className={simStep === 1 ? 'fill-white' : 'dark:fill-sky-200'}
                fontFamily="monospace"
              >
                n = 4; jumlahLolos = 0
              </text>
              <line x1="220" y1="76" x2="220" y2="92" stroke="#475569" strokeWidth="2" markerEnd="url(#m12f-arr-slate)" />

              {/* Hexagon FOR */}
              <polygon
                points="135,94 305,94 325,114 305,134 135,134 115,114"
                fill={simStep === 2 ? '#0369a1' : '#e0f2fe'}
                stroke={simStep === 2 ? '#fbbf24' : '#0284c7'}
                strokeWidth={simStep === 2 ? '3.5' : '2.5'}
                className="dark:fill-sky-950/90"
              />
              <text
                x="220"
                y="118"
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
              <text x="228" y="148" fontSize="8.5" fontWeight="900" fill="#059669" className="dark:fill-emerald-400">✓ Ulangi</text>
              <line
                x1="220"
                y1="134"
                x2="220"
                y2="160"
                stroke={simStep >= 2 && simStep <= 5 ? '#10b981' : '#475569'}
                strokeWidth={simStep >= 2 && simStep <= 5 ? '3' : '2'}
                markerEnd={simStep >= 2 && simStep <= 5 ? 'url(#m12f-arr-emerald)' : 'url(#m12f-arr-slate)'}
              />

              {/* Diamond IF ipk >= 3.5 */}
              <polygon
                points="220,162 325,190 220,218 115,190"
                fill="#451a03"
                stroke={simStep === 3 ? '#10b981' : '#f59e0b'}
                strokeWidth={simStep === 3 ? '3.5' : '2.5'}
              />
              <text x="220" y="187" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#fde68a" fontFamily="monospace">
                daftarMhs[i][&quot;ipk&quot;]
              </text>
              <text x="220" y="200" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#fde68a" fontFamily="monospace">
                &gt;= 3.5 ?
              </text>

              {/* Cabang Ya (Kiri) */}
              <path
                d="M 115 190 L 95 190 L 95 232"
                fill="none"
                stroke={simStep === 4 ? '#10b981' : '#059669'}
                strokeWidth={simStep === 4 ? '3.5' : '2'}
                markerEnd="url(#m12f-arr-emerald)"
              />
              <text x="102" y="182" fontSize="8.5" fontWeight="900" fill="#059669" className="dark:fill-emerald-400">✓ Ya</text>

              <rect
                x="35"
                y="234"
                width="140"
                height="24"
                rx="5"
                fill={simStep === 4 ? '#6d28d9' : '#f5f3ff'}
                stroke="#7c3aed"
                strokeWidth={simStep === 4 ? '3' : '2'}
                className="dark:fill-purple-950/80"
              />
              <text
                x="105"
                y="250"
                textAnchor="middle"
                fontSize="8.5"
                fontWeight="900"
                fill={simStep === 4 ? '#ffffff' : '#3b0764'}
                className={simStep === 4 ? 'fill-white' : 'dark:fill-purple-200'}
                fontFamily="monospace"
              >
                jumlahLolos = jumlahLolos + 1
              </text>
              <line x1="105" y1="258" x2="105" y2="270" stroke={simStep === 4 ? '#10b981' : '#059669'} strokeWidth="2" markerEnd="url(#m12f-arr-emerald)" />

              {/* Output Parallelogram luas */}
              <polygon
                points="40,272 195,272 180,302 25,302"
                fill={simStep === 4 ? '#059669' : '#ecfdf5'}
                stroke="#059669"
                strokeWidth={simStep === 4 ? '3' : '2'}
                className="dark:fill-emerald-950/80"
              />
              <text
                x="110"
                y="291"
                textAnchor="middle"
                fontSize="8.5"
                fontWeight="900"
                fill={simStep === 4 ? '#ffffff' : '#064e3b'}
                className={simStep === 4 ? 'fill-white' : 'dark:fill-emerald-200'}
                fontFamily="monospace"
              >
                output(daftarMhs[i][&quot;nama&quot;])
              </text>

              {/* Cabang Tidak (Kanan Bypass) */}
              <path
                d="M 325 190 L 340 190 L 340 318 L 220 318"
                fill="none"
                stroke="#64748b"
                strokeWidth="1.5"
                strokeDasharray="4,3"
                opacity="0.55"
              />
              <text x="348" y="210" fontSize="8" fontWeight="900" fill="#e11d48" className="dark:fill-rose-400">✗ Tidak</text>

              {/* Merge + Loopback Kiri Next i */}
              <path d="M 110 302 L 110 318 L 220 318" fill="none" stroke={simStep === 4 || simStep === 5 ? '#10b981' : '#64748b'} strokeWidth={simStep === 4 || simStep === 5 ? '3' : '1.5'} />
              <circle cx="220" cy="318" r="5" fill="#0284c7" />
              <path
                d="M 215 318 L 16 318 L 16 114 L 113 114"
                fill="none"
                stroke={simStep === 5 ? '#10b981' : '#94a3b8'}
                strokeWidth={simStep === 5 ? '3.5' : '1.5'}
                markerEnd="url(#m12f-arr-emerald)"
              />
              <text x="26" y="138" fontSize="8" fontWeight="900" fill="#059669" className="dark:fill-emerald-400">Next i</text>

              {/* Exit Sisi Kanan Selesai */}
              <path
                d="M 325 114 L 425 114 L 425 348 L 325 348"
                fill="none"
                stroke={simStep === 6 ? '#10b981' : '#475569'}
                strokeWidth={simStep === 6 ? '3.5' : '2'}
                markerEnd={simStep === 6 ? 'url(#m12f-arr-emerald)' : 'url(#m12f-arr-slate)'}
              />
              <text x="378" y="106" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#e11d48" className="dark:fill-rose-400">Selesai</text>

              {/* Final Output Parallelogram */}
              <polygon
                points="115,333 335,333 315,363 95,363"
                fill={simStep === 6 ? '#059669' : '#ecfdf5'}
                stroke="#059669"
                strokeWidth={simStep === 6 ? '3' : '2'}
                className="dark:fill-emerald-950/80"
              />
              <text
                x="215"
                y="352"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="900"
                fill={simStep === 6 ? '#ffffff' : '#064e3b'}
                className={simStep === 6 ? 'fill-white' : 'dark:fill-emerald-200'}
                fontFamily="monospace"
              >
                output(&quot;Total Lolos =&quot;, jumlahLolos)
              </text>
              <line x1="215" y1="363" x2="215" y2="375" stroke="#10b981" strokeWidth="2.5" markerEnd="url(#m12f-arr-emerald)" />

              {/* SELESAI */}
              <rect x="170" y="376" width="90" height="22" rx="11" fill="#4c0519" stroke="#e11d48" strokeWidth="2" />
              <text x="215" y="391" textAnchor="middle" fontSize="10" fontWeight="900" fill="#fecdd3" fontFamily="monospace">SELESAI</text>
            </svg>
          ) : (
            <svg viewBox="0 0 460 405" className="w-full max-w-[460px] h-auto select-none">
              <defs>
                <marker id="m12s-arr-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
                </marker>
                <marker id="m12s-arr-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
                </marker>
                <marker id="m12s-arr-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#e11d48" />
                </marker>
              </defs>

              {/* MULAI */}
              <rect x="175" y="8" width="90" height="22" rx="11" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
              <text x="220" y="23" textAnchor="middle" fontSize="10" fontWeight="900" fill="#a7f3d0" fontFamily="monospace">MULAI</text>
              <line x1="220" y1="30" x2="220" y2="42" stroke="#475569" strokeWidth="2" markerEnd="url(#m12s-arr-slate)" />

              {/* Input targetNim */}
              <polygon
                points="125,44 335,44 315,70 105,70"
                fill={simStep === 1 ? '#0284c7' : '#e0f2fe'}
                stroke="#0284c7"
                strokeWidth={simStep === 1 ? '3' : '2'}
                className="dark:fill-sky-950/80"
              />
              <text
                x="220"
                y="61"
                textAnchor="middle"
                fontSize="10"
                fontWeight="900"
                fill={simStep === 1 ? '#ffffff' : '#082f49'}
                className={simStep === 1 ? 'fill-white' : 'dark:fill-sky-200'}
                fontFamily="monospace"
              >
                input(targetNim)
              </text>
              <line x1="220" y1="70" x2="220" y2="80" stroke="#475569" strokeWidth="2" markerEnd="url(#m12s-arr-slate)" />

              {/* Init flags */}
              <rect
                x="85"
                y="82"
                width="270"
                height="24"
                rx="5"
                fill={simStep === 1 ? '#6d28d9' : '#f5f3ff'}
                stroke="#7c3aed"
                strokeWidth={simStep === 1 ? '3' : '2'}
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
                i = 0; ditemukan = False; hasilNama = &quot;-&quot;
              </text>
              <line x1="220" y1="106" x2="220" y2="122" stroke="#475569" strokeWidth="2" markerEnd="url(#m12s-arr-slate)" />

              {/* Outer Diamond WHILE */}
              <polygon
                points="220,124 335,152 220,180 105,152"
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

              {/* WHILE Ya */}
              <text x="228" y="192" fontSize="8.5" fontWeight="900" fill="#059669" className="dark:fill-emerald-400">✓ Ya</text>
              <line
                x1="220"
                y1="180"
                x2="220"
                y2="202"
                stroke={simStep >= 2 && simStep <= 5 ? '#10b981' : '#475569'}
                strokeWidth={simStep >= 2 && simStep <= 5 ? '3' : '2'}
                markerEnd="url(#m12s-arr-emerald)"
              />

              {/* Inner Diamond: daftarMhs[i]["nim"] == targetNim? */}
              <polygon
                points="220,204 330,231 220,258 110,231"
                fill="#451a03"
                stroke={simStep === 3 ? '#10b981' : '#f59e0b'}
                strokeWidth={simStep === 3 ? '3.5' : '2.5'}
              />
              <text x="220" y="229" textAnchor="middle" fontSize="9" fontWeight="900" fill="#fde68a" fontFamily="monospace">
                daftarMhs[i][&quot;nim&quot;]
              </text>
              <text x="220" y="241" textAnchor="middle" fontSize="9" fontWeight="900" fill="#fde68a" fontFamily="monospace">
                == targetNim?
              </text>

              {/* Ya -> ditemukan = True */}
              <path
                d="M 110 231 L 78 231 L 78 272"
                fill="none"
                stroke={simStep === 5 ? '#10b981' : '#059669'}
                strokeWidth={simStep === 5 ? '3.5' : '2'}
                markerEnd="url(#m12s-arr-emerald)"
              />
              <text x="90" y="224" textAnchor="middle" fontSize="8" fontWeight="900" fill="#059669" className="dark:fill-emerald-400">✓ Ya</text>

              <rect
                x="18"
                y="274"
                width="162"
                height="26"
                rx="5"
                fill={simStep === 5 ? '#059669' : '#ecfdf5'}
                stroke="#059669"
                strokeWidth={simStep === 5 ? '3' : '2'}
                className="dark:fill-emerald-950/80"
              />
              <text
                x="99"
                y="291"
                textAnchor="middle"
                fontSize="8"
                fontWeight="900"
                fill={simStep === 5 ? '#ffffff' : '#064e3b'}
                className={simStep === 5 ? 'fill-white' : 'dark:fill-emerald-200'}
                fontFamily="monospace"
              >
                ditemukan=True; hasilNama=...
              </text>

              {/* Tidak -> i = i + 1 */}
              <path
                d="M 330 231 L 348 231 L 348 272"
                fill="none"
                stroke={simStep === 4 ? '#10b981' : '#e11d48'}
                strokeWidth={simStep === 4 ? '3' : '2'}
                markerEnd="url(#m12s-arr-slate)"
              />
              <text x="345" y="224" textAnchor="middle" fontSize="8" fontWeight="900" fill="#e11d48" className="dark:fill-rose-400">✗ Tidak</text>

              <rect
                x="305"
                y="274"
                width="82"
                height="26"
                rx="5"
                fill={simStep === 4 ? '#0284c7' : '#e0f2fe'}
                stroke="#0284c7"
                strokeWidth={simStep === 4 ? '3' : '2'}
                className="dark:fill-sky-950/80"
              />
              <text
                x="346"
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

              {/* Merge + Loopback */}
              <path d="M 99 300 L 99 316 L 220 316" fill="none" stroke={simStep === 5 ? '#10b981' : '#64748b'} strokeWidth={simStep === 5 ? '3' : '1.5'} />
              <path d="M 346 300 L 346 316 L 220 316" fill="none" stroke={simStep === 4 ? '#10b981' : '#64748b'} strokeWidth={simStep === 4 ? '3' : '1.5'} />
              <circle cx="220" cy="316" r="5" fill="#0284c7" />
              <path
                d="M 215 316 L 10 316 L 10 114 L 218 114"
                fill="none"
                stroke={simStep === 4 || simStep === 5 ? '#10b981' : '#94a3b8'}
                strokeWidth={simStep === 4 || simStep === 5 ? '3' : '1.5'}
                markerEnd="url(#m12s-arr-emerald)"
              />
              <text x="26" y="212" fontSize="8" fontWeight="900" fill="#059669" className="dark:fill-emerald-400">Loop</text>

              {/* WHILE False -> Output */}
              <path
                d="M 335 152 L 430 152 L 430 348 L 325 348"
                fill="none"
                stroke={simStep === 6 ? '#10b981' : '#e11d48'}
                strokeWidth={simStep === 6 ? '3.5' : '2'}
                markerEnd={simStep === 6 ? 'url(#m12s-arr-emerald)' : 'url(#m12s-arr-rose)'}
              />
              <text x="385" y="145" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#e11d48" className="dark:fill-rose-400">✗ False</text>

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
                output(hasilNama)
              </text>
              <line x1="215" y1="362" x2="215" y2="375" stroke="#10b981" strokeWidth="2.5" markerEnd="url(#m12s-arr-emerald)" />

              {/* SELESAI */}
              <rect x="170" y="376" width="90" height="22" rx="11" fill="#4c0519" stroke="#e11d48" strokeWidth="2" />
              <text x="215" y="391" textAnchor="middle" fontSize="10" fontWeight="900" fill="#fecdd3" fontFamily="monospace">SELESAI</text>
            </svg>
          )}
        </div>
      </div>

      <div className="pt-2 border-t border-border/40 text-[11px] text-muted-foreground flex items-center justify-between">
        <span>{algoMode === 'traversal_filter' ? 'Simbol FOR: Preparation Hexagon' : 'Kontrol Pencarian: SESE WHILE (Tanpa break)'}</span>
        <span className="font-bold text-indigo-700 dark:text-indigo-400">✓ ANSI / ISO Standard</span>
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

        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 font-mono text-xs leading-relaxed space-y-3 overflow-x-auto">
          <div>
            <span className="text-blue-700 dark:text-sky-400 font-bold">PROGRAM</span>{' '}
            <span className="text-emerald-700 dark:text-emerald-300 font-black">
              {algoMode === 'traversal_filter' ? 'FilterMahasiswaIPK' : 'CariMahasiswaViaNIM'}
            </span>
          </div>

          <div>
            <div className="text-purple-700 dark:text-purple-400 font-bold">KAMUS:</div>
            {algoMode === 'traversal_filter' ? (
              <div className="pl-4 text-slate-700 dark:text-slate-300 space-y-0.5">
                <div>daftarMhs : <span className="text-amber-700 dark:text-amber-300 font-bold">list of dict</span></div>
                <div>indeks, panjangData, jumlahLolos : <span className="text-amber-700 dark:text-amber-300 font-bold">integer</span></div>
              </div>
            ) : (
              <div className="pl-4 text-slate-700 dark:text-slate-300 space-y-0.5">
                <div>daftarMhs : <span className="text-amber-700 dark:text-amber-300 font-bold">list of dict</span></div>
                <div>targetNim, hasilNama : <span className="text-amber-700 dark:text-amber-300 font-bold">string</span></div>
                <div>indeks, panjangData : <span className="text-amber-700 dark:text-amber-300 font-bold">integer</span></div>
                <div>ditemukan : <span className="text-amber-700 dark:text-amber-300 font-bold">boolean</span></div>
              </div>
            )}
          </div>

          <div>
            <div className="text-purple-700 dark:text-purple-400 font-bold">ALGORITMA:</div>
            {algoMode === 'traversal_filter' ? (
              <div className="pl-4 text-slate-800 dark:text-slate-200 space-y-0.5">
                <div>panjangData <span className="text-rose-600 dark:text-rose-400 font-bold">=</span> 4</div>
                <div>jumlahLolos <span className="text-rose-600 dark:text-rose-400 font-bold">=</span> 0</div>
                <div className="text-blue-700 dark:text-sky-400 font-bold">for indeks = 0 to panjangData - 1 do</div>
                <div className="pl-4">
                  <div className="text-blue-700 dark:text-sky-400 font-bold">if daftarMhs[indeks][&quot;ipk&quot;] &gt;= 3.5 then</div>
                  <div className="pl-4">
                    <div>jumlahLolos <span className="text-rose-600 dark:text-rose-400 font-bold">=</span> jumlahLolos + 1</div>
                    <div><span className="text-amber-800 dark:text-amber-300 font-bold">output</span>(daftarMhs[indeks][&quot;nama&quot;])</div>
                  </div>
                  <div className="text-blue-700 dark:text-sky-400 font-bold">endif</div>
                </div>
                <div className="text-blue-700 dark:text-sky-400 font-bold">endfor</div>
                <div>
                  <span className="text-amber-800 dark:text-amber-300 font-bold">output</span>(<span className="text-emerald-700 dark:text-emerald-300">&quot;Total Lolos =&quot;</span>, jumlahLolos)
                </div>
              </div>
            ) : (
              <div className="pl-4 text-slate-800 dark:text-slate-200 space-y-0.5">
                <div><span className="text-amber-800 dark:text-amber-300 font-bold">input</span>(targetNim)</div>
                <div>panjangData <span className="text-rose-600 dark:text-rose-400 font-bold">=</span> 4</div>
                <div>indeks <span className="text-rose-600 dark:text-rose-400 font-bold">=</span> 0</div>
                <div>ditemukan <span className="text-rose-600 dark:text-rose-400 font-bold">=</span> false</div>
                <div>hasilNama <span className="text-rose-600 dark:text-rose-400 font-bold">=</span> <span className="text-emerald-700 dark:text-emerald-300">&quot;-&quot;</span></div>
                <div className="text-blue-700 dark:text-sky-400 font-bold">while indeks &lt; panjangData and ditemukan == false do</div>
                <div className="pl-4">
                  <div className="text-blue-700 dark:text-sky-400 font-bold">
                    if daftarMhs[indeks][&quot;nim&quot;] == targetNim then
                  </div>
                  <div className="pl-4">
                    <div>ditemukan <span className="text-rose-600 dark:text-rose-400 font-bold">=</span> true</div>
                    <div>hasilNama <span className="text-rose-600 dark:text-rose-400 font-bold">=</span> daftarMhs[indeks][&quot;nama&quot;]</div>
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
                  <span className="text-amber-800 dark:text-amber-300 font-bold">output</span>(<span className="text-emerald-700 dark:text-emerald-300">&quot;Ditemukan:&quot;</span>, hasilNama)
                </div>
                <div className="text-blue-700 dark:text-sky-400 font-bold">else</div>
                <div className="pl-4">
                  <span className="text-amber-800 dark:text-amber-300 font-bold">output</span>(<span className="text-emerald-700 dark:text-emerald-300">&quot;NIM tidak ditemukan&quot;</span>)
                </div>
                <div className="text-blue-700 dark:text-sky-400 font-bold">endif</div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="pt-3 border-t border-border/40 text-[11px] font-mono text-muted-foreground flex items-center justify-between">
        <span>Standar: CLRS 3 Blok (I/O Universal)</span>
        <span className="text-emerald-700 dark:text-emerald-400 font-bold">✓ Tanpa break &amp; f-string</span>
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
                className={`px-2.5 py-1 rounded-md font-bold cursor-pointer ${
                  activeLang === 'python' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Python
              </button>
              <button
                type="button"
                onClick={() => setActiveLang('javascript')}
                className={`px-2.5 py-1 rounded-md font-bold cursor-pointer ${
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

        {algoMode === 'dict_search' && (
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs">
            <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <Search className="w-3.5 h-3.5 text-indigo-600" />
              <span>Target NIM:</span>
            </span>
            <div className="flex flex-wrap gap-1.5">
              {['1126001', '1126003', '1126004', '1126999'].map((nim) => (
                <button
                  type="button"
                  key={nim}
                  onClick={() => {
                    setTargetNim(nim);
                    resetCodeSimulation();
                  }}
                  className={`px-2.5 py-1 rounded-lg font-mono font-bold text-[11px] cursor-pointer transition-all ${
                    targetNim === nim
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {nim}
                </button>
              ))}
            </div>
          </div>
        )}

        <pre className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-900 dark:text-slate-100 overflow-x-auto leading-relaxed">
          {activeLang === 'python' ? pythonCodeText : jsCodeText}
        </pre>

        {/* Kontrol & Terminal Output + State Memory RAM Live */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={runCodeSimulation}
              disabled={isCodeRunning}
              className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Play className="w-3.5 h-3.5" />
              <span>{isCodeRunning ? 'Menjalankan...' : 'Jalankan Simulasi & Lacak RAM'}</span>
            </button>
            <button
              type="button"
              onClick={resetCodeSimulation}
              className="p-2 rounded-xl border border-border bg-secondary/50 hover:bg-secondary text-slate-700 dark:text-slate-300 cursor-pointer"
              title="Reset Output"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-slate-900 text-emerald-300 font-mono text-[11px] min-h-[100px] space-y-1 border border-slate-800">
              <div className="flex items-center gap-1.5 text-slate-400 font-bold border-b border-slate-800 pb-1 mb-1">
                <Terminal className="w-3.5 h-3.5" />
                <span>Console Output</span>
              </div>
              {codeConsoleOutput.length === 0 ? (
                <div className="text-slate-500 italic">Klik tombol Jalankan untuk melihat trace output...</div>
              ) : (
                codeConsoleOutput.map((line, i) => <div key={i}>{line}</div>)
              )}
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-border font-mono text-[11px] min-h-[100px] space-y-1">
              <div className="text-purple-700 dark:text-purple-400 font-bold border-b border-border pb-1 mb-1">
                STATE MEMORY RAM (LIVE)
              </div>
              {ramI === null ? (
                <div className="text-slate-500 italic">Variabel RAM tampil saat eksekusi berjalan.</div>
              ) : algoMode === 'traversal_filter' ? (
                <div className="space-y-1">
                  <div><span className="text-purple-600 dark:text-purple-400">i</span>: <span className="text-emerald-700 dark:text-emerald-400 font-bold">{ramI}</span></div>
                  <div><span className="text-purple-600 dark:text-purple-400">rekaman[i]</span>: <span className="text-sky-700 dark:text-sky-300 font-bold">{SAMPLE_RECORDS[ramI]?.nama}</span></div>
                  <div><span className="text-purple-600 dark:text-purple-400">jumlah_lolos</span>: <span className="text-emerald-700 dark:text-emerald-400 font-bold">{ramCount ?? 0}</span></div>
                </div>
              ) : (
                <div className="space-y-1">
                  <div><span className="text-purple-600 dark:text-purple-400">i</span>: <span className="text-emerald-700 dark:text-emerald-400 font-bold">{ramI}</span></div>
                  <div><span className="text-purple-600 dark:text-purple-400">ditemukan</span>: <span className="text-amber-700 dark:text-amber-300 font-bold">{String(ramFound)}</span></div>
                  <div><span className="text-purple-600 dark:text-purple-400">hasil_nama</span>: <span className="text-emerald-700 dark:text-emerald-400 font-bold">{ramResultName ?? '"-"'}</span></div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="space-y-5"
    >
      {/* Toolbar Selektor Mode Algoritma + Layout Matrix vs Focus */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-border">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 mr-1">
            <Layers className="w-4 h-4 text-indigo-600" />
            <span>Pilih Studi Kasus List of Dicts:</span>
          </span>
          <button
            type="button"
            onClick={() => {
              setAlgoMode('dict_search');
              setSimStep(0);
              setIsSimPlaying(false);
              resetCodeSimulation();
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all ${
              algoMode === 'dict_search' ? 'bg-indigo-600 text-white shadow-xs' : 'bg-white dark:bg-slate-950 border border-border text-slate-700 dark:text-slate-300'
            }`}
          >
            Pencarian Rekor via NIM (SESE WHILE)
          </button>
          <button
            type="button"
            onClick={() => {
              setAlgoMode('traversal_filter');
              setSimStep(0);
              setIsSimPlaying(false);
              resetCodeSimulation();
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all ${
              algoMode === 'traversal_filter' ? 'bg-purple-600 text-white shadow-xs' : 'bg-white dark:bg-slate-950 border border-border text-slate-700 dark:text-slate-300'
            }`}
          >
            Filter IPK &amp; Hitung Jumlah (FOR)
          </button>
        </div>

        <div className="flex items-center p-1 rounded-xl bg-white dark:bg-slate-950 border border-border text-xs font-bold">
          <button
            type="button"
            onClick={() => setViewMode('matrix')}
            className={`px-2.5 py-1 rounded-lg flex items-center gap-1 cursor-pointer ${
              viewMode === 'matrix' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Matriks 2-Kolom</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('focus')}
            className={`px-2.5 py-1 rounded-lg flex items-center gap-1 cursor-pointer ${
              viewMode === 'focus' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Fokus Penuh</span>
          </button>
        </div>
      </div>

      {/* Grid 2 Kolom Responsif (Aturan 38) */}
      {viewMode === 'matrix' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {renderNaratifCard()}
          {renderFlowchartCard()}
          {renderPseudocodeCard()}
          {renderCodeCard()}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'naratif', label: '1. Naratif' },
              { id: 'flowchart', label: '2. Flowchart' },
              { id: 'pseudocode', label: '3. Pseudocode' },
              { id: 'kode', label: '4. Kode & RAM' },
            ].map((t) => (
              <button
                type="button"
                key={t.id}
                onClick={() => setFocusTab(t.id as typeof focusTab)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                  focusTab === t.id ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300'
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
    </motion.div>
  );
}
