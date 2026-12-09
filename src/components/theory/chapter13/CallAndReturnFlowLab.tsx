"use client";

import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  StepForward,
  RotateCcw,
  Sparkles,
  Terminal,
  Layers,
  Code2,
  ArrowRight
} from 'lucide-react';

interface TraceStep {
  linePy: number;
  lineJs: number;
  activeContext: string;
  stackFrames: string[];
  outputLine?: string;
  explanation: string;
}

const TRACE_STEPS: TraceStep[] = [
  {
    linePy: 1,
    lineJs: 1,
    activeContext: 'Definisi di Memori',
    stackFrames: ['<Global Script>'],
    explanation: 'Interpreter membaca definisi cetak_garis() dan tampil_menu() lalu menyimpannya di memori TANPA menjalankannya.',
  },
  {
    linePy: 10,
    lineJs: 12,
    activeContext: 'Main Memanggil tampil_menu()',
    stackFrames: ['<Global Script> (Tunggu di Baris #10)'],
    explanation: 'Eksekusi sebenarnya dimulai! Baris #10 memanggil tampil_menu(). Alamat kembali (baris #11) dicatat di Call Stack.',
  },
  {
    linePy: 5,
    lineJs: 6,
    activeContext: 'Masuk ke tampil_menu()',
    stackFrames: ['<Global Script> (Ret: #11)', 'tampil_menu()'],
    explanation: 'Pointer eksekusi melompat ke dalam tubuh tampil_menu(). Baris pertamanya memanggil cetak_garis()!',
  },
  {
    linePy: 2,
    lineJs: 2,
    activeContext: 'Masuk ke cetak_garis()',
    stackFrames: ['<Global Script> (Ret: #11)', 'tampil_menu() (Ret: #6)', 'cetak_garis()'],
    explanation: 'Lompatan kedua! cetak_garis() dijalankan dan mencetak garis pemisah "=================" ke layar konsol.',
    outputLine: '=================',
  },
  {
    linePy: 6,
    lineJs: 7,
    activeContext: 'Kembali ke tampil_menu()',
    stackFrames: ['<Global Script> (Ret: #11)', 'tampil_menu()'],
    explanation: 'cetak_garis() tuntas -> alur RETURN otomatis kembali ke baris #6 di tampil_menu() dan mencetak menu.',
    outputLine: '1. Cek Saldo  2. Keluar',
  },
  {
    linePy: 7,
    lineJs: 8,
    activeContext: 'Panggil Ulang cetak_garis()',
    stackFrames: ['<Global Script> (Ret: #11)', 'tampil_menu() (Ret: Selesai)', 'cetak_garis()'],
    explanation: 'Prinsip DRY beraksi! tampil_menu() memanggil cetak_garis() lagi untuk penutup menu.',
    outputLine: '=================',
  },
  {
    linePy: 11,
    lineJs: 13,
    activeContext: 'Kembali ke Main (#11)',
    stackFrames: ['<Global Script>'],
    explanation: 'tampil_menu() selesai -> alur RETURN tepat ke baris #11 di Main! Sekarang Main mencetak pesan penutup program.',
    outputLine: 'Program Selesai.',
  },
];

const PY_LINES = [
  'def cetak_garis():             # #1',
  '    print("=================")  # #2',
  '                               # #3',
  'def tampil_menu():             # #4',
  '    cetak_garis()              # #5 -> Panggil sub-prosedur',
  '    print("1. Cek Saldo  2. Keluar") # #6',
  '    cetak_garis()              # #7 -> Panggil ulang DRY',
  '                               # #8',
  '# --- PROGRAM UTAMA ---        # #9',
  'tampil_menu()                  # #10 -> Call pertama',
  'print("Program Selesai.")      # #11 -> Tujuan Return',
];

const JS_LINES = [
  'function cetakGaris() {                // #1',
  '    console.log("=================");  // #2',
  '}                                      // #3',
  '                                       // #4',
  'function tampilMenu() {                // #5',
  '    cetakGaris();                      // #6 -> Call sub',
  '    console.log("1. Cek Saldo  2. Keluar"); // #7',
  '    cetakGaris();                      // #8 -> Call ulang',
  '}                                      // #9',
  '                                       // #10',
  '// --- PROGRAM UTAMA ---               // #11',
  'tampilMenu();                          // #12 -> Call utama',
  'console.log("Program Selesai.");       // #13 -> Return target',
];

export default function CallAndReturnFlowLab() {
  const [langTab, setLangTab] = useState<'python' | 'javascript'>('python');
  const [stepIdx, setStepIdx] = useState<number>(-1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setTimeout(() => {
      setStepIdx((prev) => {
        if (prev >= TRACE_STEPS.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1700);
    return () => clearTimeout(timer);
  }, [isPlaying, stepIdx]);

  const currentStep = stepIdx >= 0 ? TRACE_STEPS[stepIdx] : null;
  const activeLine = currentStep ? (langTab === 'python' ? currentStep.linePy : currentStep.lineJs) : -1;
  const consoleLogs = TRACE_STEPS.slice(0, stepIdx + 1)
    .map((s) => s.outputLine)
    .filter((line): line is string => !!line);

  const lines = langTab === 'python' ? PY_LINES : JS_LINES;

  const handleNext = () => {
    setIsPlaying(false);
    setStepIdx((prev) => (prev >= TRACE_STEPS.length - 1 ? 0 : prev + 1));
  };

  const handleReset = () => {
    setIsPlaying(false);
    setStepIdx(-1);
  };

  return (
    <div className="w-full rounded-3xl border-2 border-indigo-500/30 dark:border-indigo-500/20 bg-card dark:bg-slate-950 p-5 md:p-8 shadow-xl dark:shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-border/70">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 font-mono text-xs font-bold border border-indigo-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Laboratorium 2: Mekanisme Lompat Call-and-Return</span>
          </div>
          <h3 className="text-xl md:text-2xl font-black text-slate-900 dark:text-slate-100">
            Pelacak Alur Eksekusi &amp; Return Address (Call Stack)
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (stepIdx >= TRACE_STEPS.length - 1) setStepIdx(-1);
              setIsPlaying((p) => !p);
            }}
            className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Jeda' : 'Putar Trace'}</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <StepForward className="w-3.5 h-3.5" />
            <span>Langkah +1</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="p-2 rounded-xl border border-border bg-secondary/60 hover:bg-secondary text-slate-700 dark:text-slate-300 cursor-pointer"
            title="Reset Trace"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <div className="flex p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold">
            <button
              type="button"
              onClick={() => setLangTab('python')}
              className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                langTab === 'python' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Python
            </button>
            <button
              type="button"
              onClick={() => setLangTab('javascript')}
              className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                langTab === 'javascript' ? 'bg-amber-600 text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              JavaScript
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Kiri: Kode dengan Baris Aktif */}
        <div className="lg:col-span-7 rounded-2xl border border-border bg-slate-50 dark:bg-slate-900/70 overflow-hidden">
          <div className="px-4 py-2.5 bg-slate-100 dark:bg-slate-900 border-b border-border flex items-center justify-between text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 text-slate-800 dark:text-slate-200">
              <Code2 className="w-4 h-4 text-indigo-600" />
              <span>Penelusuran Baris Eksekusi ({langTab === 'python' ? 'Python' : 'JavaScript'})</span>
            </span>
            <span className="font-mono text-[11px] text-indigo-700 dark:text-indigo-300">
              {currentStep ? `Langkah ${stepIdx + 1}/${TRACE_STEPS.length}` : 'Klik Putar / Langkah +1'}
            </span>
          </div>
          <div className="p-3 font-mono text-[11px] sm:text-xs space-y-0.5 overflow-x-auto bg-white dark:bg-slate-950">
            {lines.map((lineText, idx) => {
              const lineNum = idx + 1;
              const isHighlighted = lineNum === activeLine;
              return (
                <div
                  key={lineNum}
                  className={`flex items-center gap-2 px-2 py-1 rounded transition-colors ${
                    isHighlighted
                      ? 'bg-amber-400/25 border-l-4 border-amber-500 font-black text-slate-950 dark:text-white'
                      : 'border-l-4 border-transparent text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <span className="w-6 text-right select-none text-[10px] text-slate-400 font-bold">
                    {isHighlighted ? '▶' : lineNum}
                  </span>
                  <span className="whitespace-pre">{lineText}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Kanan: Call Stack + Console Output + Narasi */}
        <div className="lg:col-span-5 space-y-4">
          {/* Tumpukan Return Address (Call Stack) */}
          <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-black text-indigo-800 dark:text-indigo-300">
              <span className="inline-flex items-center gap-1.5">
                <Layers className="w-4 h-4" />
                <span>Tumpukan Call Stack (Return Address)</span>
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/15">
                {currentStep ? currentStep.activeContext : 'Standby'}
              </span>
            </div>

            <div className="space-y-1.5 font-mono text-xs min-h-[88px] flex flex-col justify-end">
              {(currentStep?.stackFrames ?? ['<Menunggu eksekusi dimulai>']).map((frame, i, arr) => (
                <div
                  key={frame}
                  className={`px-3 py-2 rounded-xl border font-bold flex items-center justify-between ${
                    i === arr.length - 1
                      ? 'bg-indigo-600 text-white border-indigo-400 shadow-sm'
                      : 'bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-border'
                  }`}
                >
                  <span>{frame}</span>
                  {i === arr.length - 1 && <span className="text-[10px] uppercase">Aktif</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Penjelasan Langkah */}
          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-slate-800 dark:text-slate-200 font-semibold flex items-start gap-2">
            <ArrowRight className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              {currentStep
                ? currentStep.explanation
                : 'Amati bagaimana kode tidak dieksekusi lurus dari atas ke bawah saat melihat def/function, melainkan menunggu pemanggilan!'}
            </span>
          </div>

          {/* Console Output */}
          <div className="p-3.5 rounded-2xl bg-slate-900 text-emerald-300 font-mono text-xs min-h-[96px] space-y-1 border border-slate-800">
            <div className="flex items-center gap-1.5 text-slate-400 font-bold border-b border-slate-800 pb-1 mb-1">
              <Terminal className="w-3.5 h-3.5" />
              <span>Console Output Live</span>
            </div>
            {consoleLogs.length === 0 ? (
              <div className="text-slate-500 italic">Belum ada output...</div>
            ) : (
              consoleLogs.map((log, idx) => <div key={idx}>{log}</div>)
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
