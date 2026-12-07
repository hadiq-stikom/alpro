"use client";

import React, { useState, useEffect, useMemo } from 'react';
import {
  Scissors,
  Search,
  Play,
  Pause,
  StepForward,
  RotateCcw,
  Code2,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

const DATA_SLICE = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
const DATA_SEARCH = [24, 51, 18, 92, 65, 37];

export default function ListSlicingAndSearchLab() {
  const [activeTab, setActiveTab] = useState<'slicing' | 'search'>('slicing');
  const [langTab, setLangTab] = useState<'python' | 'javascript'>('python');

  // ── Slicing State ──
  const [sliceStart, setSliceStart] = useState<number>(1);
  const [sliceStop, setSliceStop] = useState<number>(5);
  const [sliceStep, setSliceStep] = useState<number>(1);

  // ── Linear Search State ──
  const [targetVal, setTargetVal] = useState<number>(92);
  const [stepIdx, setStepIdx] = useState<number>(-1);
  const [isSearching, setIsSearching] = useState<boolean>(false);

  // Hitung indeks yang terpilih pada Slicing
  const slicedIndices = useMemo(() => {
    const n = DATA_SLICE.length;
    const indices: number[] = [];
    if (sliceStep === 0) return indices;

    if (sliceStep > 0) {
      const s = Math.max(0, Math.min(sliceStart, n));
      const e = Math.max(0, Math.min(sliceStop, n));
      for (let i = s; i < e; i += sliceStep) {
        indices.push(i);
      }
    } else {
      const s = Math.max(-1, Math.min(sliceStart, n - 1));
      const e = Math.max(-1, Math.min(sliceStop, n - 1));
      for (let i = s; i > e; i += sliceStep) {
        indices.push(i);
      }
    }
    return indices;
  }, [sliceStart, sliceStop, sliceStep]);

  const slicedValues = slicedIndices.map((i) => DATA_SLICE[i]);

  // Pre-calculate Linear Search Trace (SESE WHILE)
  const searchTrace = useMemo(() => {
    const steps: Array<{
      i: number;
      currentVal: number;
      ditemukan: boolean;
      posisi: number;
      note: string;
    }> = [];
    let i = 0;
    let ditemukan = false;

    while (i < DATA_SEARCH.length && ditemukan === false) {
      const val = DATA_SEARCH[i];
      if (val === targetVal) {
        ditemukan = true;
        steps.push({
          i,
          currentVal: val,
          ditemukan: true,
          posisi: i,
          note: `Cocok! angka[${i}] (${val}) == ${targetVal} -> ditemukan = True, posisi = ${i}`,
        });
      } else {
        steps.push({
          i,
          currentVal: val,
          ditemukan: false,
          posisi: -1,
          note: `Bukan! angka[${i}] (${val}) != ${targetVal} -> geser i = ${i + 1}`,
        });
        i += 1;
      }
    }
    return steps;
  }, [targetVal]);

  useEffect(() => {
    if (!isSearching) return;
    const timer = setTimeout(() => {
      if (stepIdx >= searchTrace.length - 1) {
        setIsSearching(false);
        return;
      }
      setStepIdx((prev) => prev + 1);
    }, 850);
    return () => clearTimeout(timer);
  }, [isSearching, stepIdx, searchTrace.length]);

  const activeSearchState =
    stepIdx >= 0 && stepIdx < searchTrace.length ? searchTrace[stepIdx] : null;
  const searchCompleted = stepIdx >= searchTrace.length - 1 && searchTrace.length > 0;

  return (
    <div className="w-full rounded-3xl border-2 border-indigo-500/30 dark:border-indigo-500/20 bg-card dark:bg-slate-950 p-5 md:p-8 shadow-xl dark:shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-6">
      {/* Header Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-border/70">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 font-mono text-xs font-bold border border-indigo-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Laboratorium 2: Slicing Blade &amp; SESE Linear Search</span>
          </div>
          <h3 className="text-xl md:text-2xl font-black text-slate-900 dark:text-slate-100">
            Pemotongan Sub-List (Slicing) &amp; Penelusuran Pencarian
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Switcher Mode Lab */}
          <div className="flex p-1 rounded-xl bg-indigo-500/10 border border-indigo-500/25 text-xs font-bold">
            <button
              type="button"
              onClick={() => setActiveTab('slicing')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer transition-all ${
                activeTab === 'slicing' ? 'bg-indigo-600 text-white shadow-xs' : 'text-indigo-800 dark:text-indigo-300'
              }`}
            >
              <Scissors className="w-3.5 h-3.5" />
              <span>Slicing [start:stop:step]</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('search')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer transition-all ${
                activeTab === 'search' ? 'bg-indigo-600 text-white shadow-xs' : 'text-indigo-800 dark:text-indigo-300'
              }`}
            >
              <Search className="w-3.5 h-3.5" />
              <span>Linear Search (SESE)</span>
            </button>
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
      </div>

      {activeTab === 'slicing' ? (
        <div className="space-y-6">
          {/* Preset Cepat Slicing */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-slate-700 dark:text-slate-300">Preset Eksperimen:</span>
            <button
              type="button"
              onClick={() => {
                setSliceStart(1);
                setSliceStop(5);
                setSliceStep(1);
              }}
              className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-border font-mono font-bold hover:border-indigo-500 cursor-pointer"
            >
              [1:5:1] Normal
            </button>
            <button
              type="button"
              onClick={() => {
                setSliceStart(0);
                setSliceStop(7);
                setSliceStep(2);
              }}
              className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-border font-mono font-bold hover:border-indigo-500 cursor-pointer"
            >
              [0:7:2] Loncat 2
            </button>
            <button
              type="button"
              onClick={() => {
                setSliceStart(6);
                setSliceStop(-1);
                setSliceStep(-1);
              }}
              className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-border font-mono font-bold hover:border-indigo-500 cursor-pointer"
            >
              [::-1] Balik Urutan
            </button>
          </div>

          {/* Slider Kontrol Start / Stop / Step */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs">
            <div className="space-y-1.5">
              <div className="flex justify-between font-mono font-bold">
                <span className="text-sky-700 dark:text-sky-400">start (Inklusif)</span>
                <span>{sliceStart}</span>
              </div>
              <input
                type="range"
                min={0}
                max={6}
                value={sliceStart}
                onChange={(e) => setSliceStart(Number(e.target.value))}
                className="w-full accent-sky-600 cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between font-mono font-bold">
                <span className="text-rose-700 dark:text-rose-400">stop (Eksklusif!)</span>
                <span>{sliceStop}</span>
              </div>
              <input
                type="range"
                min={-1}
                max={7}
                value={sliceStop}
                onChange={(e) => setSliceStop(Number(e.target.value))}
                className="w-full accent-rose-600 cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between font-mono font-bold">
                <span className="text-amber-700 dark:text-amber-400">step (Interval)</span>
                <span>{sliceStep}</span>
              </div>
              <input
                type="range"
                min={-2}
                max={3}
                value={sliceStep}
                onChange={(e) => setSliceStep(Number(e.target.value) === 0 ? 1 : Number(e.target.value))}
                className="w-full accent-amber-600 cursor-pointer"
              />
            </div>
          </div>

          {/* Visual Deret Huruf & Hasil Potongan */}
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-2.5">
            {DATA_SLICE.map((char, idx) => {
              const orderPicked = slicedIndices.indexOf(idx);
              const isPicked = orderPicked !== -1;
              const isStopBoundary = idx === sliceStop;
              return (
                <div
                  key={idx}
                  className={`p-3 rounded-2xl border-2 text-center font-mono transition-all ${
                    isPicked
                      ? 'bg-indigo-600 text-white border-indigo-400 scale-105 shadow-md'
                      : isStopBoundary
                      ? 'bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 border-dashed border-rose-400'
                      : 'bg-slate-50 dark:bg-slate-900 text-slate-400 dark:text-slate-500 border-slate-200 dark:border-slate-800 opacity-65'
                  }`}
                >
                  <div className="text-[10px] font-bold">[{idx}]</div>
                  <div className="text-xl font-black my-0.5">&apos;{char}&apos;</div>
                  <div className="text-[9px] font-bold">
                    {isPicked ? `✓ Ambil #${orderPicked + 1}` : isStopBoundary ? 'Batas Stop' : 'Lewati'}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Hasil & Kode Slicing */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
                <Code2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>Ekspresi {langTab === 'python' ? 'Python Slicing' : 'JavaScript Array.slice()'}:</span>
              </div>
              <pre className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-900 dark:text-slate-100 overflow-x-auto">
                {langTab === 'python'
                  ? `huruf = ['A', 'B', 'C', 'D', 'E', 'F', 'G']\npotongan = huruf[${sliceStart}:${sliceStop === -1 ? '' : sliceStop}:${sliceStep}]\n# Hasil: ${JSON.stringify(slicedValues)}`
                  : sliceStep === 1
                  ? `const huruf = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];\nconst potongan = huruf.slice(${sliceStart}, ${Math.max(0, sliceStop)});\n// Hasil: ${JSON.stringify(slicedValues)}`
                  : `const huruf = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];\n// JS .slice() hanya step +1; untuk step ${sliceStep} gunakan filter/loop:\nconst potongan = ${JSON.stringify(slicedValues)};`}
              </pre>
            </div>

            <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/25 space-y-2">
              <div className="text-xs font-bold text-indigo-800 dark:text-indigo-300">
                Hasil Sub-List Terbentuk (Memori Baru):
              </div>
              <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-indigo-200 dark:border-indigo-900 font-mono text-sm font-black text-indigo-700 dark:text-indigo-300">
                [{slicedValues.map((v) => `'${v}'`).join(', ')}]
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                Sama seperti <code>range(start, stop, step)</code>, batas <strong>stop tidak pernah ikut terambil</strong>. Operasi slicing menciptakan salinan list baru tanpa merusak list asli.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Pemilih Target Pencarian */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-bold text-slate-800 dark:text-slate-200">Pilih Angka Target:</span>
              {[24, 18, 92, 37, 99].map((num) => (
                <button
                  type="button"
                  key={num}
                  onClick={() => {
                    setTargetVal(num);
                    setIsSearching(false);
                    setStepIdx(-1);
                  }}
                  className={`px-3 py-1.5 rounded-lg font-mono font-bold cursor-pointer transition-all ${
                    targetVal === num
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'bg-white dark:bg-slate-950 border border-border text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {num} {num === 99 ? '(Tidak Ada)' : ''}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (stepIdx >= searchTrace.length - 1) {
                    setStepIdx(0);
                    setIsSearching(true);
                  } else {
                    setIsSearching(!isSearching);
                  }
                }}
                className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                {isSearching ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isSearching ? 'Jeda' : 'Jalankan Trace'}</span>
              </button>

              <button
                type="button"
                disabled={stepIdx >= searchTrace.length - 1}
                onClick={() => {
                  setIsSearching(false);
                  setStepIdx((prev) => prev + 1);
                }}
                className="px-3 py-2 rounded-xl bg-secondary hover:bg-secondary/80 disabled:opacity-40 text-foreground text-xs font-bold flex items-center gap-1 border border-border cursor-pointer"
              >
                <StepForward className="w-3.5 h-3.5 text-indigo-600" />
                <span>Step</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsSearching(false);
                  setStepIdx(-1);
                }}
                className="p-2 rounded-xl bg-secondary hover:bg-secondary/80 text-muted-foreground cursor-pointer"
                title="Reset Pencarian"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Visualisasi Deret Pencarian */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {DATA_SEARCH.map((val, idx) => {
              const isCurrent = activeSearchState?.i === idx;
              const isVisited = activeSearchState ? idx < activeSearchState.i : false;
              const isMatch = isCurrent && activeSearchState?.ditemukan;
              return (
                <div
                  key={idx}
                  className={`p-3.5 rounded-2xl border-2 text-center font-mono transition-all ${
                    isMatch
                      ? 'bg-emerald-600 text-white border-emerald-400 scale-105 shadow-lg ring-4 ring-emerald-500/25'
                      : isCurrent
                      ? 'bg-amber-500 text-slate-950 border-amber-400 scale-105 shadow-md'
                      : isVisited
                      ? 'bg-slate-100 dark:bg-slate-900 text-slate-400 border-slate-200 dark:border-slate-800 opacity-50'
                      : 'bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border-border'
                  }`}
                >
                  <div className="text-[10px] font-bold">indeks [{idx}]</div>
                  <div className="text-xl font-black my-0.5">{val}</div>
                  <div className="text-[10px] font-bold">
                    {isMatch ? '✓ COCOK' : isCurrent ? '▶ PERIKSA' : isVisited ? 'Lewati' : 'Menunggu'}
                  </div>
                </div>
              );
            })}
          </div>

          {/* RAM State & Penjelasan Langkah */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-2.5">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                Kode Pencarian Terstruktur SESE ({langTab === 'python' ? 'Python' : 'JavaScript'}):
              </div>
              <pre className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-900 dark:text-slate-100 overflow-x-auto leading-relaxed">
                {langTab === 'python'
                  ? `i = 0
ditemukan = False
while i < len(angka) and ditemukan == False:
    if angka[i] == ${targetVal}:
        ditemukan = True
        posisi = i
    else:
        i = i + 1`
                  : `let i = 0;
let ditemukan = false;
while (i < angka.length && ditemukan === false) {
    if (angka[i] === ${targetVal}) {
        ditemukan = true;
        posisi = i;
    } else {
        i = i + 1;
    }
}`}
              </pre>
            </div>

            <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/25 space-y-3">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-bold">
                <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-950 border border-border">
                  i = {activeSearchState ? activeSearchState.i : 0}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-950 border border-border">
                  ditemukan = {activeSearchState ? String(activeSearchState.ditemukan) : 'false'}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-950 border border-border">
                  posisi = {activeSearchState ? activeSearchState.posisi : -1}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-indigo-200 dark:border-indigo-900 text-xs font-medium text-slate-800 dark:text-slate-200">
                {activeSearchState ? (
                  <span>{activeSearchState.note}</span>
                ) : (
                  <span className="text-muted-foreground italic">
                    Tekan &quot;Step&quot; atau &quot;Jalankan Trace&quot; untuk melihat perbandingan sekuensial satu per satu.
                  </span>
                )}
              </div>

              {searchCompleted && (
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {activeSearchState?.ditemukan
                      ? `Loop berhenti bersih via flag ditemukan == True setelah ${stepIdx + 1} pemeriksaan (tanpa break!).`
                      : `Target ${targetVal} tidak ada setelah memeriksa seluruh ${DATA_SEARCH.length} elemen (Kompleksitas O(n)).`}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
