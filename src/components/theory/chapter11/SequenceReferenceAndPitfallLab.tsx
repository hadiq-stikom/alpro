"use client";

import React, { useState } from 'react';
import {
  AlertTriangle,
  Copy,
  Link2,
  RotateCcw,
  Sparkles,
  Code2,
  ShieldCheck,
  Bug
} from 'lucide-react';

export default function SequenceReferenceAndPitfallLab() {
  const [langTab, setLangTab] = useState<'python' | 'javascript'>('python');
  const [copyMode, setCopyMode] = useState<'alias' | 'clone'>('alias');

  // State simulasi aliasing vs clone
  const [heapA, setHeapA] = useState<number[]>([10, 20, 30]);
  const [heapB, setHeapB] = useState<number[]>([10, 20, 30]);
  const [isMutated, setIsMutated] = useState<boolean>(false);

  // State penguji Index Out of Bounds
  const [testIndex, setTestIndex] = useState<number>(3);

  const BOUNDARY_LIST = [45, 72, 89];

  const handleMutateB = () => {
    setIsMutated(true);
    if (copyMode === 'alias') {
      const updated = [10, 999, 30];
      setHeapA(updated);
      setHeapB(updated);
    } else {
      setHeapB([10, 999, 30]);
    }
  };

  const handleResetMemory = () => {
    setHeapA([10, 20, 30]);
    setHeapB([10, 20, 30]);
    setIsMutated(false);
  };

  // Resolusi pembacaan indeks batas
  const getBoundaryResult = () => {
    const n = BOUNDARY_LIST.length;
    if (langTab === 'python') {
      if (testIndex >= 0 && testIndex < n) {
        return {
          status: 'ok' as const,
          output: `${BOUNDARY_LIST[testIndex]}`,
          explain: `Indeks [${testIndex}] valid (berada pada rentang 0 s.d. ${n - 1}).`,
        };
      }
      if (testIndex < 0 && testIndex >= -n) {
        return {
          status: 'ok' as const,
          output: `${BOUNDARY_LIST[n + testIndex]}`,
          explain: `Indeks negatif [${testIndex}] valid di Python (dihitung mundur dari ujung belakang).`,
        };
      }
      return {
        status: 'error' as const,
        output: `IndexError: list index out of range`,
        explain: `Python langsung menghentikan program dengan galat tegas karena indeks [${testIndex}] melebihi kapasitas ${n} elemen!`,
      };
    } else {
      if (testIndex >= 0 && testIndex < n) {
        return {
          status: 'ok' as const,
          output: `${BOUNDARY_LIST[testIndex]}`,
          explain: `Indeks [${testIndex}] valid (0 s.d. ${n - 1}).`,
        };
      }
      return {
        status: 'warn' as const,
        output: `undefined`,
        explain: `HATI-HATI! JavaScript tidak melempar error saat mengakses indeks [${testIndex}], melainkan diam-diam mengembalikan undefined (sering memicu bug NaN saat dihitung!).`,
      };
    }
  };

  const boundaryRes = getBoundaryResult();

  return (
    <div className="w-full rounded-3xl border-2 border-rose-500/30 dark:border-rose-500/20 bg-card dark:bg-slate-950 p-5 md:p-8 shadow-xl dark:shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-6">
      {/* Header Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-border/70">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-400 font-mono text-xs font-bold border border-rose-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Laboratorium 4: Memory Aliasing &amp; Index Boundary Clinic</span>
          </div>
          <h3 className="text-xl md:text-2xl font-black text-slate-900 dark:text-slate-100">
            Jebakan Memori Sequence: Reference Aliasing vs Index Error
          </h3>
        </div>

        {/* Toggle Bahasa */}
        <div className="flex p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold">
          <button
            type="button"
            onClick={() => setLangTab('python')}
            className={`px-3 py-1.5 rounded-lg cursor-pointer transition-all ${
              langTab === 'python' ? 'bg-sky-600 text-white' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Python
          </button>
          <button
            type="button"
            onClick={() => setLangTab('javascript')}
            className={`px-3 py-1.5 rounded-lg cursor-pointer transition-all ${
              langTab === 'javascript' ? 'bg-amber-600 text-white' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            JavaScript
          </button>
        </div>
      </div>

      {/* BAGIAN A: SIMULATOR ALIASING VS SAFE COPY */}
      <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="text-sm font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Bug className="w-4 h-4 text-rose-600 dark:text-rose-400" />
              <span>1. Eksperimen Jebakan Aliasing (`b = a`) vs Salinan Independen (`copy`)</span>
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-medium mt-0.5">
              Mengapa mengubah <code>b[1] = 999</code> ikut merusak data di <code>a</code>? Pilih mode di kanan lalu uji!
            </p>
          </div>

          <div className="flex p-1 rounded-xl bg-white dark:bg-slate-950 border border-border text-xs font-bold">
            <button
              type="button"
              onClick={() => {
                setCopyMode('alias');
                handleResetMemory();
              }}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer ${
                copyMode === 'alias' ? 'bg-rose-600 text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <Link2 className="w-3.5 h-3.5" />
              <span>Aliasing (b = a)</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setCopyMode('clone');
                handleResetMemory();
              }}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer ${
                copyMode === 'clone' ? 'bg-emerald-600 text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <Copy className="w-3.5 h-3.5" />
              <span>Safe Copy</span>
            </button>
          </div>
        </div>

        {/* Diagram RAM Pointer */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Kolom Pointer Variabel */}
          <div className="p-4 rounded-xl bg-white dark:bg-slate-950 border border-border space-y-3">
            <div className="text-[11px] font-mono font-bold text-slate-500 uppercase">Variabel &amp; Alamat Pointer RAM:</div>
            <div className="space-y-2.5 font-mono text-xs">
              <div className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-between">
                <span className="font-black text-sky-800 dark:text-sky-300">variabel a</span>
                <span className="px-2 py-0.5 rounded bg-sky-600 text-white font-bold">➔ Alamat 0x4A10</span>
              </div>
              <div
                className={`p-3 rounded-xl border flex items-center justify-between ${
                  copyMode === 'alias'
                    ? 'bg-rose-500/10 border-rose-500/30'
                    : 'bg-emerald-500/10 border-emerald-500/30'
                }`}
              >
                <span
                  className={`font-black ${
                    copyMode === 'alias' ? 'text-rose-800 dark:text-rose-300' : 'text-emerald-800 dark:text-emerald-300'
                  }`}
                >
                  variabel b
                </span>
                <span
                  className={`px-2 py-0.5 rounded text-white font-bold ${
                    copyMode === 'alias' ? 'bg-rose-600' : 'bg-emerald-600'
                  }`}
                >
                  ➔ {copyMode === 'alias' ? 'Alamat 0x4A10 (SAMA!)' : 'Alamat 0x8F20 (BARU!)'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={handleMutateB}
                className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer shadow-xs"
              >
                Jalankan: b[1] = 999
              </button>
              <button
                type="button"
                onClick={handleResetMemory}
                className="px-3 py-2 rounded-xl bg-secondary hover:bg-secondary/80 border border-border text-foreground text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Kolom Isi Objek Heap RAM */}
          <div className="p-4 rounded-xl bg-white dark:bg-slate-950 border border-border space-y-3">
            <div className="text-[11px] font-mono font-bold text-slate-500 uppercase">Kondisi Data Aktual di Heap RAM:</div>
            <div className="space-y-2.5 font-mono text-xs">
              <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
                <div className="text-[10px] text-slate-500 mb-1">Objek 0x4A10 (Dibaca oleh a):</div>
                <div className="text-sm font-black text-slate-900 dark:text-slate-100">
                  a = [{heapA.map((v, idx) => (
                    <span key={idx} className={idx === 1 && isMutated && copyMode === 'alias' ? 'text-rose-600 dark:text-rose-400 underline' : ''}>
                      {v}{idx < 2 ? ', ' : ''}
                    </span>
                  ))}]
                </div>
              </div>

              <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
                <div className="text-[10px] text-slate-500 mb-1">
                  {copyMode === 'alias' ? 'Menunjuk ke objek yang sama (0x4A10):' : 'Objek 0x8F20 (Dibaca oleh b):'}
                </div>
                <div className="text-sm font-black text-slate-900 dark:text-slate-100">
                  b = [{heapB.map((v, idx) => (
                    <span key={idx} className={idx === 1 && isMutated ? 'text-amber-600 dark:text-amber-400 underline' : ''}>
                      {v}{idx < 2 ? ', ' : ''}
                    </span>
                  ))}]
                </div>
              </div>
            </div>

            <pre className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-border font-mono text-[11px] text-slate-800 dark:text-slate-200 overflow-x-auto">
              {copyMode === 'alias'
                ? langTab === 'python'
                  ? 'b = a         # Berbahaya: hanya menyalin alamat pointer!\nb[1] = 999    # Variabel a ikut berubah!'
                  : 'let b = a;    // Berbahaya: hanya menyalin referensi!\nb[1] = 999;   // Variabel a ikut berubah!'
                : langTab === 'python'
                ? 'b = a.copy()  # Aman: membuat salinan list baru di RAM\nb[1] = 999    # Variabel a tetap [10, 20, 30]'
                : 'let b = [...a]; // Aman: spread operator membuat array baru\nb[1] = 999;     // Variabel a tetap [10, 20, 30]'}
            </pre>
          </div>
        </div>
      </div>

      {/* BAGIAN B: PENGUJI BATAS INDEKS (INDEX OUT OF BOUNDS) */}
      <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="text-sm font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>2. Penguji Batas Indeks: <code>data = [45, 72, 89]</code> (Panjang n = 3)</span>
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-medium mt-0.5">
              Klik indeks yang ingin diakses untuk membandingkan reaksi Python vs JavaScript di ambang batas!
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 font-mono text-xs">
            {[-4, -1, 0, 1, 2, 3].map((idx) => (
              <button
                type="button"
                key={idx}
                onClick={() => setTestIndex(idx)}
                className={`px-3 py-1.5 rounded-lg font-bold border cursor-pointer transition-all ${
                  testIndex === idx
                    ? 'bg-amber-600 text-white border-amber-600 shadow-xs'
                    : 'bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-border'
                }`}
              >
                [{idx}]
              </button>
            ))}
          </div>
        </div>

        <div
          className={`p-4 rounded-xl border space-y-2 ${
            boundaryRes.status === 'ok'
              ? 'bg-emerald-500/10 border-emerald-500/35'
              : boundaryRes.status === 'warn'
              ? 'bg-amber-500/10 border-amber-500/35'
              : 'bg-rose-500/10 border-rose-500/35'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs font-black">
            <span className="flex items-center gap-1.5 text-slate-900 dark:text-slate-100">
              <Code2 className="w-4 h-4" />
              <span>Ekspresi: data[{testIndex}]</span>
            </span>
            <span
              className={`px-2.5 py-1 rounded-lg ${
                boundaryRes.status === 'ok'
                  ? 'bg-emerald-600 text-white'
                  : boundaryRes.status === 'warn'
                  ? 'bg-amber-600 text-white'
                  : 'bg-rose-600 text-white'
              }`}
            >
              {boundaryRes.output}
            </span>
          </div>
          <p className="text-xs font-medium text-slate-800 dark:text-slate-200 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-slate-600 dark:text-slate-300" />
            <span>{boundaryRes.explain}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
