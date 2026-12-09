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
  SlidersHorizontal
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProcedureRepresentationMatrix() {
  const [viewMode, setViewMode] = useState<'matrix' | 'focus'>('matrix');
  const [algoMode, setAlgoMode] = useState<'modular_menu' | 'if_proc'>('modular_menu');
  const [focusTab, setFocusTab] = useState<'naratif' | 'flowchart' | 'pseudocode' | 'kode'>('flowchart');
  const [activeLang, setActiveLang] = useState<'python' | 'javascript'>('python');

  // Flowchart step simulation (0..5)
  const [simStep, setSimStep] = useState<number>(0);
  const [isSimPlaying, setIsSimPlaying] = useState<boolean>(false);

  // Code execution & Call Stack trace
  const [kodeAksi, setKodeAksi] = useState<number>(1);
  const [codeConsoleOutput, setCodeConsoleOutput] = useState<string[]>([]);
  const [isCodeRunning, setIsCodeRunning] = useState<boolean>(false);
  const [activeProcName, setActiveProcName] = useState<string | null>(null);
  const [callDepth, setCallDepth] = useState<string>('Standby');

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
          if (prev >= 5) {
            setIsSimPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1850);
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
    setActiveProcName(null);
    setCallDepth('Standby');
  };

  const runCodeSimulation = () => {
    resetCodeSimulation();
    setIsCodeRunning(true);

    if (algoMode === 'modular_menu') {
      const events = [
        { proc: 'tampil_header()', depth: 'Main -> tampil_header()', line: '=== PORTAL KAMPUS TI ===' },
        { proc: 'tampil_menu()', depth: 'Main -> tampil_menu()', line: '1. Jadwal | 2. Nilai | 3. Keluar' },
        { proc: 'tampil_header()', depth: 'Main -> tampil_header() (DRY)', line: '=== PORTAL KAMPUS TI ===' },
      ];
      let idx = 0;
      const logs: string[] = ['=== EKSEKUSI MODULAR CALL-AND-RETURN ==='];

      simIntervalRef.current = setInterval(() => {
        if (idx < events.length) {
          const ev = events[idx];
          setActiveProcName(ev.proc);
          setCallDepth(ev.depth);
          logs.push(`[Call #${idx + 1}] ${ev.line}`);
          setCodeConsoleOutput([...logs]);
          idx++;
        } else {
          if (simIntervalRef.current) clearInterval(simIntervalRef.current);
          simIntervalRef.current = null;
          setActiveProcName(null);
          setCallDepth('Main (Selesai)');
          logs.push('Eksekusi kembali tuntas ke Program Utama.');
          setCodeConsoleOutput([...logs]);
          setIsCodeRunning(false);
        }
      }, 850);
    } else {
      const isOk = kodeAksi === 1;
      const proc = isOk ? 'tampil_sukses()' : 'tampil_peringatan()';
      const outMsg = isOk ? '[OK] Data Mahasiswa Valid!' : '[PERINGATAN] Kode Aksi Tidak Dikenal!';
      const logs: string[] = [`=== EVALUASI kode_aksi = ${kodeAksi} ===`];
      setCodeConsoleOutput([...logs]);
      setActiveProcName('Evaluasi IF...');
      setCallDepth(`Cek kondisi kode_aksi == 1 (${isOk})`);

      let phase = 0;
      simIntervalRef.current = setInterval(() => {
        phase++;
        if (phase === 1) {
          setActiveProcName(proc);
          setCallDepth(`Main -> ${proc}`);
          logs.push(`Memanggil ${proc}...`);
          logs.push(outMsg);
          setCodeConsoleOutput([...logs]);
        } else {
          if (simIntervalRef.current) clearInterval(simIntervalRef.current);
          simIntervalRef.current = null;
          setActiveProcName(null);
          setCallDepth('Main (Return Selesai)');
          setIsCodeRunning(false);
        }
      }, 900);
    }
  };

  const getSimStepDescription = () => {
    if (algoMode === 'modular_menu') {
      switch (simStep) {
        case 1:
          return {
            title: 'Langkah 1: Predefined Process | tampilHeader() |',
            desc: 'Alur utama memanggil prosedur tampilHeader() melalui kotak bergaris ganda.',
            badge: 'Call #1',
          };
        case 2:
          return {
            title: 'Langkah 2: Eksekusi Sub-Prosedur tampilHeader() -> KEMBALI',
            desc: 'Mencetak judul portal, lalu mencapai terminator KEMBALI menuju garis alur utama.',
            badge: 'Return #1',
          };
        case 3:
          return {
            title: 'Langkah 3: Predefined Process | tampilMenu() |',
            desc: 'Alur berlanjut memanggil prosedur kedua tampilMenu() dan kembali ke alur utama.',
            badge: 'Call & Return #2',
          };
        case 4:
          return {
            title: 'Langkah 4: Panggil Ulang | tampilHeader() | (Prinsip DRY)',
            desc: 'Prosedur yang sama dipanggil ulang sebagai penutup tanpa menulis kode berulang.',
            badge: 'Call #3 (DRY)',
          };
        case 5:
          return {
            title: 'Langkah 5: Terminator SELESAI',
            desc: 'Seluruh panggilan prosedur selesai; program utama masuk ke terminator SELESAI.',
            badge: 'SELESAI',
          };
        default:
          return {
            title: 'Mode Standby / Simbol Predefined Process',
            desc: 'Klik "Animasi Alur" untuk melihat lompatan Call-and-Return antara Program Utama dan Prosedur.',
            badge: 'Standby',
          };
      }
    } else {
      switch (simStep) {
        case 1:
          return {
            title: 'Langkah 1: Input kodeAksi',
            desc: 'Membaca masukan bilangan kodeAksi sebelum masuk ke percabangan.',
            badge: 'input(kodeAksi)',
          };
        case 2:
          return {
            title: 'Langkah 2: Evaluasi Belah Ketupat (kodeAksi == 1?)',
            desc: 'Menguji apakah kodeAksi bernilai 1 untuk menentukan prosedur mana yang dipanggil.',
            badge: 'Evaluasi Kondisi',
          };
        case 3:
          return {
            title: 'Langkah 3: Cabang True -> | tampilSukses() |',
            desc: 'Jika True, alur memanggil Predefined Process tampilSukses() dan melompat ke sub-prosedur.',
            badge: '✓ Call Sukses',
          };
        case 4:
          return {
            title: 'Langkah 4: Cabang False -> | tampilPeringatan() |',
            desc: 'Jika False, alur memanggil Predefined Process tampilPeringatan().',
            badge: '✗ Call Peringatan',
          };
        case 5:
          return {
            title: 'Langkah 5: Merge Node -> SELESAI',
            desc: 'Kedua jalur cabang menyatu kembali di konektor biru menuju terminator SELESAI.',
            badge: 'SELESAI',
          };
        default:
          return {
            title: 'Mode Standby / Percabangan Pemanggil Prosedur',
            desc: 'Klik "Animasi Alur" untuk mengamati bagaimana IF-ELSE memanggil Predefined Process.',
            badge: 'Standby',
          };
      }
    }
  };

  const simInfo = getSimStepDescription();

  const pythonCodeText =
    algoMode === 'modular_menu'
      ? `# Sub-program TANPA parameter & TANPA return
def tampil_header():
    print("=== PORTAL KAMPUS TI ===")

def tampil_menu():
    print("1. Jadwal | 2. Nilai | 3. Keluar")

# Program Utama
tampil_header()
tampil_menu()
tampil_header()`
      : `# Sub-program TANPA parameter & TANPA return
def tampil_sukses():
    print("[OK] Data Mahasiswa Valid!")

def tampil_peringatan():
    print("[PERINGATAN] Kode Aksi Tidak Dikenal!")

# Program Utama
kode_aksi = ${kodeAksi}
if kode_aksi == 1:
    tampil_sukses()
else:
    tampil_peringatan()`;

  const jsCodeText =
    algoMode === 'modular_menu'
      ? `// Sub-program TANPA parameter & TANPA return
function tampilHeader() {
    console.log("=== PORTAL KAMPUS TI ===");
}

function tampilMenu() {
    console.log("1. Jadwal | 2. Nilai | 3. Keluar");
}

// Program Utama
tampilHeader();
tampilMenu();
tampilHeader();`
      : `// Sub-program TANPA parameter & TANPA return
function tampilSukses() {
    console.log("[OK] Data Mahasiswa Valid!");
}

function tampilPeringatan() {
    console.log("[PERINGATAN] Kode Aksi Tidak Dikenal!");
}

// Program Utama
let kodeAksi = ${kodeAksi};
if (kodeAksi === 1) {
    tampilSukses();
} else {
    tampilPeringatan();
}`;

  const renderNaratifCard = () => (
    <div className="rounded-2xl border border-border/80 dark:border-slate-800 bg-card dark:bg-slate-950/90 p-5 flex flex-col justify-between shadow-xs space-y-4">
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-border/60 dark:border-slate-800 text-xs font-bold text-slate-900 dark:text-slate-100">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            <span className="text-sm">1. Algoritma Naratif ({algoMode === 'modular_menu' ? 'Modular DRY' : 'IF-ELSE Prosedur'})</span>
          </div>
          {viewMode === 'matrix' && (
            <button
              type="button"
              onClick={() => {
                setViewMode('focus');
                setFocusTab('naratif');
              }}
              className="text-[11px] font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 flex items-center gap-1 cursor-pointer"
            >
              <span>Fokus</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {algoMode === 'modular_menu' ? (
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 font-mono text-xs leading-relaxed space-y-2.5 select-text">
            <div className="text-purple-700 dark:text-purple-300 font-black">A. Algoritma Utama:</div>
            <p className="text-slate-700 dark:text-slate-300">
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">1.</span> Panggil prosedur tampilHeader().
            </p>
            <p className="text-slate-700 dark:text-slate-300">
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">2.</span> Panggil prosedur tampilMenu().
            </p>
            <p className="text-slate-700 dark:text-slate-300">
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">3.</span> Panggil ulang prosedur tampilHeader().
            </p>
            <p className="font-bold text-slate-900 dark:text-slate-100">Selesai.</p>

            <div className="pt-2 border-t border-border/60 text-indigo-700 dark:text-indigo-300 font-black">
              B. Rincian Sub-Prosedur:
            </div>
            <p className="text-slate-700 dark:text-slate-300">
              • <strong>Prosedur tampilHeader():</strong> Tampilkan &quot;=== PORTAL KAMPUS TI ===&quot; ke layar, lalu kembali.
            </p>
            <p className="text-slate-700 dark:text-slate-300">
              • <strong>Prosedur tampilMenu():</strong> Tampilkan &quot;1. Jadwal | 2. Nilai | 3. Keluar&quot; ke layar, lalu kembali.
            </p>
          </div>
        ) : (
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 font-mono text-xs leading-relaxed space-y-2 select-text">
            <div className="text-purple-700 dark:text-purple-300 font-black">A. Algoritma Utama:</div>
            <p className="text-slate-700 dark:text-slate-300">
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">1.</span> Masukkan nilai kodeAksi.
            </p>
            <div className="space-y-1 text-slate-700 dark:text-slate-300">
              <p className="font-bold text-amber-700 dark:text-amber-300">
                <span className="text-emerald-700 dark:text-emerald-400 font-bold">2.</span> Jika kodeAksi == 1 maka:
              </p>
              <p className="pl-6">Panggil prosedur tampilSukses().</p>
              <p className="pl-3 font-bold text-amber-700 dark:text-amber-300">Selain itu:</p>
              <p className="pl-6">Panggil prosedur tampilPeringatan().</p>
            </div>
            <p className="font-bold text-slate-900 dark:text-slate-100">Selesai.</p>

            <div className="pt-2 border-t border-border/60 text-indigo-700 dark:text-indigo-300 font-black">
              B. Rincian Sub-Prosedur:
            </div>
            <p className="text-slate-700 dark:text-slate-300">
              • <strong>Prosedur tampilSukses():</strong> Tampilkan &quot;[OK] Data Mahasiswa Valid!&quot;, lalu kembali.
            </p>
            <p className="text-slate-700 dark:text-slate-300">
              • <strong>Prosedur tampilPeringatan():</strong> Tampilkan &quot;[PERINGATAN] Kode Aksi Tidak Dikenal!&quot;, lalu kembali.
            </p>
          </div>
        )}

        <div className="p-3.5 rounded-xl bg-purple-500/5 dark:bg-purple-500/10 border border-purple-500/20 text-xs text-slate-700 dark:text-slate-300 space-y-1.5">
          <div className="flex items-center gap-1.5 font-bold text-purple-700 dark:text-purple-300">
            <Info className="w-4 h-4 shrink-0" />
            <span>Kaidah Penulisan Naratif Modular:</span>
          </div>
          <p className="leading-relaxed">
            Algoritma utama tetap ringkas menggunakan kata kerja <strong>&ldquo;Panggil prosedur ...&rdquo;</strong>, sedangkan rincian aksinya dijelaskan terpisah di bagian Sub-Prosedur.
          </p>
        </div>
      </div>

      <div className="pt-3 border-t border-border/40 text-[11px] font-mono text-muted-foreground flex items-center justify-between">
        <span>Pemisahan: Utama vs Prosedur</span>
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
            <span className="text-sm">2. Flowchart ANSI: Predefined Process</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (simStep === 0 && !isSimPlaying) setSimStep(1);
                setIsSimPlaying(!isSimPlaying);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                isSimPlaying ? 'bg-amber-600 text-white shadow-sm' : 'bg-purple-600 text-white hover:bg-purple-700 shadow-sm'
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
                className="text-[11px] font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 flex items-center gap-1 cursor-pointer"
              >
                <span>Fokus</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 text-xs">
          <div className="min-w-0">
            <div className="font-bold text-purple-700 dark:text-purple-300 truncate">{simInfo.title}</div>
            <div className="text-[11px] text-slate-600 dark:text-slate-400 truncate">{simInfo.desc}</div>
          </div>
          <span className="shrink-0 px-2.5 py-1 rounded-full bg-purple-500/15 text-purple-800 dark:text-purple-300 font-mono font-bold text-[10px] border border-purple-500/30">
            {simInfo.badge}
          </span>
        </div>

        <div className="w-full overflow-x-auto flex justify-center p-2 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800/80">
          {algoMode === 'modular_menu' ? (
            <svg viewBox="0 0 470 360" className="w-full max-w-[470px] h-auto select-none">
              <defs>
                <marker id="m13a-arr-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
                </marker>
                <marker id="m13a-arr-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
                </marker>
              </defs>

              {/* Judul Kolom SVG */}
              <text x="112" y="16" textAnchor="middle" fontSize="9.5" fontWeight="900" className="fill-purple-700 dark:fill-purple-300" fontFamily="sans-serif">
                PROGRAM UTAMA
              </text>
              <text x="355" y="16" textAnchor="middle" fontSize="9.5" fontWeight="900" className="fill-indigo-700 dark:fill-indigo-300" fontFamily="sans-serif">
                SUB-PROSEDUR (ANSI/ISO)
              </text>
              <line x1="226" y1="8" x2="226" y2="350" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4,4" opacity="0.5" />

              {/* MULAI */}
              <rect x="67" y="28" width="90" height="24" rx="12" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
              <text x="112" y="44" textAnchor="middle" fontSize="10" fontWeight="900" fill="#a7f3d0" fontFamily="monospace">MULAI</text>
              <line x1="112" y1="52" x2="112" y2="74" stroke="#475569" strokeWidth="2" markerEnd="url(#m13a-arr-slate)" />

              {/* Predefined Process 1: | tampilHeader() | */}
              <g>
                <rect
                  x="27"
                  y="76"
                  width="170"
                  height="38"
                  rx="4"
                  fill={simStep === 1 || simStep === 2 ? '#6d28d9' : '#f5f3ff'}
                  stroke={simStep === 1 || simStep === 2 ? '#10b981' : '#7c3aed'}
                  strokeWidth={simStep === 1 || simStep === 2 ? '3' : '2'}
                  className="dark:fill-purple-950/80"
                />
                {/* Garis vertikal ganda Predefined Process */}
                <line x1="39" y1="76" x2="39" y2="114" stroke={simStep === 1 || simStep === 2 ? '#fde68a' : '#7c3aed'} strokeWidth="2" />
                <line x1="185" y1="76" x2="185" y2="114" stroke={simStep === 1 || simStep === 2 ? '#fde68a' : '#7c3aed'} strokeWidth="2" />
                <text
                  x="112"
                  y="99"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="900"
                  fill={simStep === 1 || simStep === 2 ? '#ffffff' : '#3b0764'}
                  className={simStep === 1 || simStep === 2 ? 'fill-white' : 'dark:fill-purple-200'}
                  fontFamily="monospace"
                >
                  tampilHeader()
                </text>
              </g>
              <line x1="112" y1="114" x2="112" y2="152" stroke="#475569" strokeWidth="2" markerEnd="url(#m13a-arr-slate)" />

              {/* Predefined Process 2: | tampilMenu() | */}
              <g>
                <rect
                  x="27"
                  y="154"
                  width="170"
                  height="38"
                  rx="4"
                  fill={simStep === 3 ? '#6d28d9' : '#f5f3ff'}
                  stroke={simStep === 3 ? '#10b981' : '#7c3aed'}
                  strokeWidth={simStep === 3 ? '3' : '2'}
                  className="dark:fill-purple-950/80"
                />
                <line x1="39" y1="154" x2="39" y2="192" stroke={simStep === 3 ? '#fde68a' : '#7c3aed'} strokeWidth="2" />
                <line x1="185" y1="154" x2="185" y2="192" stroke={simStep === 3 ? '#fde68a' : '#7c3aed'} strokeWidth="2" />
                <text
                  x="112"
                  y="177"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="900"
                  fill={simStep === 3 ? '#ffffff' : '#3b0764'}
                  className={simStep === 3 ? 'fill-white' : 'dark:fill-purple-200'}
                  fontFamily="monospace"
                >
                  tampilMenu()
                </text>
              </g>
              <line x1="112" y1="192" x2="112" y2="230" stroke="#475569" strokeWidth="2" markerEnd="url(#m13a-arr-slate)" />

              {/* Predefined Process 3 (DRY Recall): | tampilHeader() | */}
              <g>
                <rect
                  x="27"
                  y="232"
                  width="170"
                  height="38"
                  rx="4"
                  fill={simStep === 4 ? '#6d28d9' : '#f5f3ff'}
                  stroke={simStep === 4 ? '#10b981' : '#7c3aed'}
                  strokeWidth={simStep === 4 ? '3' : '2'}
                  className="dark:fill-purple-950/80"
                />
                <line x1="39" y1="232" x2="39" y2="270" stroke={simStep === 4 ? '#fde68a' : '#7c3aed'} strokeWidth="2" />
                <line x1="185" y1="232" x2="185" y2="270" stroke={simStep === 4 ? '#fde68a' : '#7c3aed'} strokeWidth="2" />
                <text
                  x="112"
                  y="255"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="900"
                  fill={simStep === 4 ? '#ffffff' : '#3b0764'}
                  className={simStep === 4 ? 'fill-white' : 'dark:fill-purple-200'}
                  fontFamily="monospace"
                >
                  tampilHeader()
                </text>
              </g>
              <line
                x1="112"
                y1="270"
                x2="112"
                y2="308"
                stroke={simStep === 5 ? '#10b981' : '#475569'}
                strokeWidth={simStep === 5 ? '3' : '2'}
                markerEnd={simStep === 5 ? 'url(#m13a-arr-emerald)' : 'url(#m13a-arr-slate)'}
              />

              {/* SELESAI */}
              <rect x="67" y="310" width="90" height="24" rx="12" fill="#4c0519" stroke="#e11d48" strokeWidth="2" />
              <text x="112" y="326" textAnchor="middle" fontSize="10" fontWeight="900" fill="#fecdd3" fontFamily="monospace">SELESAI</text>

              {/* ── KOLOM KANAN: SUB-PROSEDUR tampilHeader() ── */}
              <rect x="290" y="28" width="130" height="22" rx="11" fill="#312e81" stroke="#6366f1" strokeWidth="2" />
              <text x="355" y="43" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#e0e7ff" fontFamily="monospace">tampilHeader()</text>
              <line x1="355" y1="50" x2="355" y2="66" stroke="#475569" strokeWidth="2" markerEnd="url(#m13a-arr-slate)" />

              <polygon
                points="262,68 455,68 440,100 247,100"
                fill={simStep === 2 || simStep === 4 ? '#059669' : '#ecfdf5'}
                stroke="#059669"
                strokeWidth={simStep === 2 || simStep === 4 ? '3' : '2'}
                className="dark:fill-emerald-950/80"
              />
              <text
                x="351"
                y="88"
                textAnchor="middle"
                fontSize="9"
                fontWeight="900"
                fill={simStep === 2 || simStep === 4 ? '#ffffff' : '#064e3b'}
                className={simStep === 2 || simStep === 4 ? 'fill-white' : 'dark:fill-emerald-200'}
                fontFamily="monospace"
              >
                output(&quot;=== PORTAL ===&quot;)
              </text>
              <line x1="355" y1="100" x2="355" y2="116" stroke="#475569" strokeWidth="2" markerEnd="url(#m13a-arr-slate)" />
              <rect x="305" y="118" width="100" height="22" rx="11" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
              <text x="355" y="133" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#a7f3d0" fontFamily="monospace">KEMBALI</text>

              {/* ── KOLOM KANAN: SUB-PROSEDUR tampilMenu() ── */}
              <rect x="290" y="168" width="130" height="22" rx="11" fill="#312e81" stroke="#6366f1" strokeWidth="2" />
              <text x="355" y="183" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#e0e7ff" fontFamily="monospace">tampilMenu()</text>
              <line x1="355" y1="190" x2="355" y2="206" stroke="#475569" strokeWidth="2" markerEnd="url(#m13a-arr-slate)" />

              <polygon
                points="262,208 455,208 440,240 247,240"
                fill={simStep === 3 ? '#059669' : '#ecfdf5'}
                stroke="#059669"
                strokeWidth={simStep === 3 ? '3' : '2'}
                className="dark:fill-emerald-950/80"
              />
              <text
                x="351"
                y="228"
                textAnchor="middle"
                fontSize="8.5"
                fontWeight="900"
                fill={simStep === 3 ? '#ffffff' : '#064e3b'}
                className={simStep === 3 ? 'fill-white' : 'dark:fill-emerald-200'}
                fontFamily="monospace"
              >
                output(&quot;1. Jadwal | 2. Nilai&quot;)
              </text>
              <line x1="355" y1="240" x2="355" y2="256" stroke="#475569" strokeWidth="2" markerEnd="url(#m13a-arr-slate)" />
              <rect x="305" y="258" width="100" height="22" rx="11" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
              <text x="355" y="273" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#a7f3d0" fontFamily="monospace">KEMBALI</text>

              {/* Garis Panah Call Visual saat aktif */}
              {(simStep === 1 || simStep === 2) && (
                <path
                  d="M 197 92 C 235 92, 240 39, 288 39"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="3"
                  markerEnd="url(#m13a-arr-emerald)"
                />
              )}
              {simStep === 3 && (
                <path
                  d="M 197 173 C 235 173, 240 179, 288 179"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="3"
                  markerEnd="url(#m13a-arr-emerald)"
                />
              )}
              {simStep === 4 && (
                <path
                  d="M 197 250 C 235 250, 235 39, 288 39"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="3"
                  markerEnd="url(#m13a-arr-emerald)"
                />
              )}
            </svg>
          ) : (
            <svg viewBox="0 0 460 350" className="w-full max-w-[460px] h-auto select-none">
              <defs>
                <marker id="m13b-arr-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
                </marker>
                <marker id="m13b-arr-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
                </marker>
                <marker id="m13b-arr-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#e11d48" />
                </marker>
              </defs>

              {/* MULAI */}
              <rect x="185" y="10" width="90" height="24" rx="12" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
              <text x="230" y="26" textAnchor="middle" fontSize="10" fontWeight="900" fill="#a7f3d0" fontFamily="monospace">MULAI</text>
              <line x1="230" y1="34" x2="230" y2="48" stroke="#475569" strokeWidth="2" markerEnd="url(#m13b-arr-slate)" />

              {/* Input kodeAksi */}
              <polygon
                points="135,50 345,50 325,80 115,80"
                fill={simStep === 1 ? '#0284c7' : '#e0f2fe'}
                stroke="#0284c7"
                strokeWidth={simStep === 1 ? '3' : '2'}
                className="dark:fill-sky-950/80"
              />
              <text
                x="230"
                y="69"
                textAnchor="middle"
                fontSize="10"
                fontWeight="900"
                fill={simStep === 1 ? '#ffffff' : '#082f49'}
                className={simStep === 1 ? 'fill-white' : 'dark:fill-sky-200'}
                fontFamily="monospace"
              >
                input(kodeAksi)
              </text>
              <line x1="230" y1="80" x2="230" y2="98" stroke="#475569" strokeWidth="2" markerEnd="url(#m13b-arr-slate)" />

              {/* Diamond Decision: kodeAksi == 1? */}
              <polygon
                points="230,100 325,130 230,160 135,130"
                fill="#451a03"
                stroke={simStep === 2 ? '#10b981' : '#f59e0b'}
                strokeWidth={simStep === 2 ? '3.5' : '2.5'}
              />
              <text x="230" y="134" textAnchor="middle" fontSize="10" fontWeight="900" fill="#fde68a" fontFamily="monospace">
                kodeAksi == 1 ?
              </text>

              {/* Cabang Ya (Kiri) -> | tampilSukses() | */}
              <path
                d="M 135 130 L 105 130 L 105 184"
                fill="none"
                stroke={simStep === 3 ? '#10b981' : '#059669'}
                strokeWidth={simStep === 3 ? '3.5' : '2'}
                markerEnd="url(#m13b-arr-emerald)"
              />
              <text x="115" y="122" textAnchor="middle" fontSize="9" fontWeight="900" fill="#059669" className="dark:fill-emerald-400">✓ Ya</text>

              <g>
                <rect
                  x="20"
                  y="186"
                  width="170"
                  height="38"
                  rx="4"
                  fill={simStep === 3 ? '#6d28d9' : '#f5f3ff'}
                  stroke={simStep === 3 ? '#10b981' : '#7c3aed'}
                  strokeWidth={simStep === 3 ? '3' : '2'}
                  className="dark:fill-purple-950/80"
                />
                <line x1="32" y1="186" x2="32" y2="224" stroke={simStep === 3 ? '#fde68a' : '#7c3aed'} strokeWidth="2" />
                <line x1="178" y1="186" x2="178" y2="224" stroke={simStep === 3 ? '#fde68a' : '#7c3aed'} strokeWidth="2" />
                <text
                  x="105"
                  y="209"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="900"
                  fill={simStep === 3 ? '#ffffff' : '#3b0764'}
                  className={simStep === 3 ? 'fill-white' : 'dark:fill-purple-200'}
                  fontFamily="monospace"
                >
                  tampilSukses()
                </text>
              </g>

              {/* Cabang Tidak (Kanan) -> | tampilPeringatan() | */}
              <path
                d="M 325 130 L 355 130 L 355 184"
                fill="none"
                stroke={simStep === 4 ? '#10b981' : '#e11d48'}
                strokeWidth={simStep === 4 ? '3.5' : '2'}
                markerEnd={simStep === 4 ? 'url(#m13b-arr-emerald)' : 'url(#m13b-arr-rose)'}
              />
              <text x="345" y="122" textAnchor="middle" fontSize="9" fontWeight="900" fill="#e11d48" className="dark:fill-rose-400">✗ Tidak</text>

              <g>
                <rect
                  x="265"
                  y="186"
                  width="180"
                  height="38"
                  rx="4"
                  fill={simStep === 4 ? '#6d28d9' : '#f5f3ff'}
                  stroke={simStep === 4 ? '#10b981' : '#7c3aed'}
                  strokeWidth={simStep === 4 ? '3' : '2'}
                  className="dark:fill-purple-950/80"
                />
                <line x1="277" y1="186" x2="277" y2="224" stroke={simStep === 4 ? '#fde68a' : '#7c3aed'} strokeWidth="2" />
                <line x1="433" y1="186" x2="433" y2="224" stroke={simStep === 4 ? '#fde68a' : '#7c3aed'} strokeWidth="2" />
                <text
                  x="355"
                  y="209"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="900"
                  fill={simStep === 4 ? '#ffffff' : '#3b0764'}
                  className={simStep === 4 ? 'fill-white' : 'dark:fill-purple-200'}
                  fontFamily="monospace"
                >
                  tampilPeringatan()
                </text>
              </g>

              {/* Rel Merge Unbroken Path ke SELESAI */}
              <path
                d="M 105 224 L 105 266 L 225 266"
                fill="none"
                stroke={simStep === 3 || simStep === 5 ? '#10b981' : '#64748b'}
                strokeWidth={simStep === 3 || simStep === 5 ? '3' : '1.8'}
              />
              <path
                d="M 355 224 L 355 266 L 235 266"
                fill="none"
                stroke={simStep === 4 || simStep === 5 ? '#10b981' : '#64748b'}
                strokeWidth={simStep === 4 || simStep === 5 ? '3' : '1.8'}
              />
              <circle cx="230" cy="266" r="6" fill="#0284c7" />
              <line
                x1="230"
                y1="272"
                x2="230"
                y2="306"
                stroke={simStep === 5 ? '#10b981' : '#475569'}
                strokeWidth={simStep === 5 ? '3' : '2'}
                markerEnd={simStep === 5 ? 'url(#m13b-arr-emerald)' : 'url(#m13b-arr-slate)'}
              />

              {/* SELESAI */}
              <rect x="185" y="308" width="90" height="24" rx="12" fill="#4c0519" stroke="#e11d48" strokeWidth="2" />
              <text x="230" y="324" textAnchor="middle" fontSize="10" fontWeight="900" fill="#fecdd3" fontFamily="monospace">SELESAI</text>
            </svg>
          )}
        </div>
      </div>

      <div className="pt-2 border-t border-border/40 text-[11px] text-muted-foreground flex items-center justify-between">
        <span>Simbol Pemanggilan: Predefined Process (Garis Ganda Kiri/Kanan)</span>
        <span className="font-bold text-purple-700 dark:text-purple-400">✓ ANSI / ISO Standard</span>
      </div>
    </div>
  );

  const renderPseudocodeCard = () => (
    <div className="rounded-2xl border border-border/80 dark:border-slate-800 bg-card dark:bg-slate-950/90 p-5 flex flex-col justify-between shadow-xs space-y-4">
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-border/60 dark:border-slate-800 text-xs font-bold text-slate-900 dark:text-slate-100">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span className="text-sm">3. Pseudocode Standar CLRS (`procedure`)</span>
          </div>
          {viewMode === 'matrix' && (
            <button
              type="button"
              onClick={() => {
                setViewMode('focus');
                setFocusTab('pseudocode');
              }}
              className="text-[11px] font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 flex items-center gap-1 cursor-pointer"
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
              {algoMode === 'modular_menu' ? 'PortalKampusModular' : 'SeleksiProsedurAksi'}
            </span>
          </div>

          <div>
            <div className="text-purple-700 dark:text-purple-400 font-bold">KAMUS:</div>
            <div className="pl-4 text-slate-700 dark:text-slate-300">
              {algoMode === 'modular_menu' ? (
                <span>&#123; Tidak ada variabel global; fokus ke pemanggilan prosedur &#125;</span>
              ) : (
                <div>
                  kodeAksi : <span className="text-amber-700 dark:text-amber-300 font-bold">integer</span>
                </div>
              )}
            </div>
          </div>

          <div>
            <div className="text-purple-700 dark:text-purple-400 font-bold">ALGORITMA:</div>
            {algoMode === 'modular_menu' ? (
              <div className="pl-4 text-slate-800 dark:text-slate-200 space-y-0.5">
                <div className="text-indigo-700 dark:text-indigo-300 font-bold">tampilHeader()</div>
                <div className="text-indigo-700 dark:text-indigo-300 font-bold">tampilMenu()</div>
                <div className="text-indigo-700 dark:text-indigo-300 font-bold">tampilHeader()</div>
              </div>
            ) : (
              <div className="pl-4 text-slate-800 dark:text-slate-200 space-y-0.5">
                <div><span className="text-amber-800 dark:text-amber-300 font-bold">input</span>(kodeAksi)</div>
                <div className="text-blue-700 dark:text-sky-400 font-bold">if kodeAksi == 1 then</div>
                <div className="pl-4 text-indigo-700 dark:text-indigo-300 font-bold">tampilSukses()</div>
                <div className="text-blue-700 dark:text-sky-400 font-bold">else</div>
                <div className="pl-4 text-indigo-700 dark:text-indigo-300 font-bold">tampilPeringatan()</div>
                <div className="text-blue-700 dark:text-sky-400 font-bold">endif</div>
              </div>
            )}
          </div>

          <div className="pt-2 border-t border-border/60 space-y-1.5">
            <div className="text-purple-700 dark:text-purple-400 font-bold">DEKLARASI PROSEDUR:</div>
            {algoMode === 'modular_menu' ? (
              <div className="pl-2 space-y-2 text-slate-800 dark:text-slate-200">
                <div>
                  <div className="text-blue-700 dark:text-sky-400 font-bold">procedure tampilHeader()</div>
                  <div className="pl-4">
                    <span className="text-amber-800 dark:text-amber-300 font-bold">output</span>(<span className="text-emerald-700 dark:text-emerald-300">&quot;=== PORTAL KAMPUS TI ===&quot;</span>)
                  </div>
                  <div className="text-blue-700 dark:text-sky-400 font-bold">endprocedure</div>
                </div>
                <div>
                  <div className="text-blue-700 dark:text-sky-400 font-bold">procedure tampilMenu()</div>
                  <div className="pl-4">
                    <span className="text-amber-800 dark:text-amber-300 font-bold">output</span>(<span className="text-emerald-700 dark:text-emerald-300">&quot;1. Jadwal | 2. Nilai | 3. Keluar&quot;</span>)
                  </div>
                  <div className="text-blue-700 dark:text-sky-400 font-bold">endprocedure</div>
                </div>
              </div>
            ) : (
              <div className="pl-2 space-y-2 text-slate-800 dark:text-slate-200">
                <div>
                  <div className="text-blue-700 dark:text-sky-400 font-bold">procedure tampilSukses()</div>
                  <div className="pl-4">
                    <span className="text-amber-800 dark:text-amber-300 font-bold">output</span>(<span className="text-emerald-700 dark:text-emerald-300">&quot;[OK] Data Mahasiswa Valid!&quot;</span>)
                  </div>
                  <div className="text-blue-700 dark:text-sky-400 font-bold">endprocedure</div>
                </div>
                <div>
                  <div className="text-blue-700 dark:text-sky-400 font-bold">procedure tampilPeringatan()</div>
                  <div className="pl-4">
                    <span className="text-amber-800 dark:text-amber-300 font-bold">output</span>(<span className="text-emerald-700 dark:text-emerald-300">&quot;[PERINGATAN] Kode Aksi Tidak Dikenal!&quot;</span>)
                  </div>
                  <div className="text-blue-700 dark:text-sky-400 font-bold">endprocedure</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="pt-3 border-t border-border/40 text-[11px] font-mono text-muted-foreground flex items-center justify-between">
        <span>Kata Kunci: procedure ... endprocedure</span>
        <span className="text-emerald-700 dark:text-emerald-400 font-bold">✓ Tanpa Parameter/Return</span>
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
                  activeLang === 'python' ? 'bg-purple-600 text-white' : 'text-slate-600 dark:text-slate-400'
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
                className="text-[11px] font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 flex items-center gap-1 cursor-pointer"
              >
                <span>Fokus</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {algoMode === 'if_proc' && (
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs">
            <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-purple-600" />
              <span>Uji Nilai kode_aksi:</span>
            </span>
            <div className="flex gap-1.5">
              {[1, 2, 9].map((val) => (
                <button
                  type="button"
                  key={val}
                  onClick={() => {
                    setKodeAksi(val);
                    resetCodeSimulation();
                  }}
                  className={`px-2.5 py-1 rounded-lg font-mono font-bold text-[11px] cursor-pointer ${
                    kodeAksi === val
                      ? 'bg-purple-600 text-white shadow-xs'
                      : 'bg-white dark:bg-slate-950 border border-border text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {val}
                </button>
              ))}
            </div>
          </div>
        )}

        <pre className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-900 dark:text-slate-100 overflow-x-auto leading-relaxed">
          {activeLang === 'python' ? pythonCodeText : jsCodeText}
        </pre>

        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={runCodeSimulation}
              disabled={isCodeRunning}
              className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Play className="w-3.5 h-3.5" />
              <span>{isCodeRunning ? 'Menjalankan...' : 'Jalankan & Lacak Call-and-Return'}</span>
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
                <div className="text-slate-500 italic">Klik tombol Jalankan untuk melihat eksekusi...</div>
              ) : (
                codeConsoleOutput.map((line, i) => <div key={i}>{line}</div>)
              )}
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-border font-mono text-[11px] min-h-[100px] space-y-1">
              <div className="text-purple-700 dark:text-purple-400 font-bold border-b border-border pb-1 mb-1">
                CALL STACK &amp; STATE (LIVE)
              </div>
              <div className="space-y-1">
                <div>
                  <span className="text-purple-600 dark:text-purple-400">prosedur_aktif</span>:{' '}
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold">{activeProcName ?? 'Main'}</span>
                </div>
                <div>
                  <span className="text-purple-600 dark:text-purple-400">jejak_call</span>:{' '}
                  <span className="text-sky-700 dark:text-sky-300 font-bold">{callDepth}</span>
                </div>
              </div>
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
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-border">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 mr-1">
            <Layers className="w-4 h-4 text-purple-600" />
            <span>Pilih Studi Kasus Prosedur Dasar:</span>
          </span>
          <button
            type="button"
            onClick={() => {
              setAlgoMode('modular_menu');
              setSimStep(0);
              setIsSimPlaying(false);
              resetCodeSimulation();
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
              algoMode === 'modular_menu' ? 'bg-purple-600 text-white shadow-xs' : 'bg-white dark:bg-slate-950 border border-border text-slate-700 dark:text-slate-300'
            }`}
          >
            Portal Kampus (DRY Call Berulang)
          </button>
          <button
            type="button"
            onClick={() => {
              setAlgoMode('if_proc');
              setSimStep(0);
              setIsSimPlaying(false);
              resetCodeSimulation();
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
              algoMode === 'if_proc' ? 'bg-indigo-600 text-white shadow-xs' : 'bg-white dark:bg-slate-950 border border-border text-slate-700 dark:text-slate-300'
            }`}
          >
            IF-ELSE Memilih Prosedur
          </button>
        </div>

        <div className="flex items-center p-1 rounded-xl bg-white dark:bg-slate-950 border border-border text-xs font-bold">
          <button
            type="button"
            onClick={() => setViewMode('matrix')}
            className={`px-2.5 py-1 rounded-lg flex items-center gap-1 cursor-pointer ${
              viewMode === 'matrix' ? 'bg-purple-600 text-white' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Matriks 2-Kolom</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('focus')}
            className={`px-2.5 py-1 rounded-lg flex items-center gap-1 cursor-pointer ${
              viewMode === 'focus' ? 'bg-purple-600 text-white' : 'text-slate-600 dark:text-slate-400'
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
              { id: 'kode', label: '4. Kode & Call Stack' },
            ].map((t) => (
              <button
                type="button"
                key={t.id}
                onClick={() => setFocusTab(t.id as typeof focusTab)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                  focusTab === t.id ? 'bg-purple-600 text-white' : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300'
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
