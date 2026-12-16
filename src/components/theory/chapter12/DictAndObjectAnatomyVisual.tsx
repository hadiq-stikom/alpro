"use client";

import React, { useState } from 'react';
import {
  Braces,
  Copy,
  Check,
  KeyRound,
  Tag,
  Info,
  MousePointerClick
} from 'lucide-react';
import DictSyntaxToken from './DictSyntaxToken';

interface AnatomyEntry {
  id: string;
  pyKey: string;
  jsKey: string;
  pyValue: string;
  jsValue: string;
  typeLabel: string;
  meaning: string;
}

const ANATOMY_ENTRIES: AnatomyEntry[] = [
  {
    id: 'nim',
    pyKey: '"nim"',
    jsKey: 'nim',
    pyValue: '"1126001"',
    jsValue: '"1126001"',
    typeLabel: 'str / string',
    meaning: 'Nomor induk mahasiswa (teks pengenal)',
  },
  {
    id: 'nama',
    pyKey: '"nama"',
    jsKey: 'nama',
    pyValue: '"Rani Putri"',
    jsValue: '"Rani Putri"',
    typeLabel: 'str / string',
    meaning: 'Nama lengkap mahasiswa',
  },
  {
    id: 'ipk',
    pyKey: '"ipk"',
    jsKey: 'ipk',
    pyValue: '3.85',
    jsValue: '3.85',
    typeLabel: 'float / number',
    meaning: 'Indeks prestasi kumulatif (desimal)',
  },
  {
    id: 'aktif',
    pyKey: '"aktif"',
    jsKey: 'aktif',
    pyValue: 'True',
    jsValue: 'true',
    typeLabel: 'bool / boolean',
    meaning: 'Status keaktifan kuliah (logika)',
  },
];

const RAW_PYTHON_DICT = `mahasiswa = {
    "nim": "1126001",
    "nama": "Rani Putri",
    "ipk": 3.85,
    "aktif": True
}`;

const RAW_JS_OBJECT = `let mahasiswa = {
    nim: "1126001",
    nama: "Rani Putri",
    ipk: 3.85,
    aktif: true
};`;

/**
 * Menampilkan perbandingan langsung bentuk Dictionary (Python) vs Object (JavaScript)
 * dengan penandaan visual tegas antara KEY (kunci) dan VALUE (nilai).
 */
export default function DictAndObjectAnatomyVisual() {
  const [activeId, setActiveId] = useState<string>('nim');
  const [copiedLang, setCopiedLang] = useState<'python' | 'javascript' | null>(null);

  const handleCopy = async (lang: 'python' | 'javascript') => {
    const raw = lang === 'python' ? RAW_PYTHON_DICT : RAW_JS_OBJECT;
    try {
      await navigator.clipboard.writeText(raw);
      setCopiedLang(lang);
      setTimeout(() => setCopiedLang(null), 1800);
    } catch {
      // Abaikan jika akses clipboard diblokir browser
    }
  };

  return (
    <div className="rounded-3xl border-2 border-indigo-500/30 dark:border-indigo-500/25 bg-card dark:bg-slate-950 p-5 md:p-7 shadow-lg dark:shadow-[0_18px_45px_rgba(0,0,0,0.75)] space-y-5 overflow-visible">
      {/* Header & Legenda Warna KEY vs VALUE */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-border/70">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 font-mono text-xs font-bold border border-indigo-500/25">
            <Braces className="w-3.5 h-3.5" />
            <span>Representasi Kode: Python Dictionary vs JavaScript Object</span>
          </div>
          <h3 className="text-lg md:text-xl font-black text-slate-950 dark:text-white">
            Bentuk Nyata &amp; Anatomi Pasangan <span className="text-indigo-700 dark:text-indigo-300">Key</span> :{' '}
            <span className="text-emerald-700 dark:text-emerald-300">Value</span>
          </h3>
        </div>

        {/* Legenda Warna Gamblang */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600/15 text-indigo-800 dark:text-indigo-200 border border-indigo-500/40">
            <KeyRound className="w-3.5 h-3.5" />
            <span>KEY (Kunci Unik)</span>
          </span>
          <span className="font-mono font-black text-slate-500 dark:text-slate-400">:</span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600/15 text-emerald-800 dark:text-emerald-200 border border-emerald-500/40">
            <Tag className="w-3.5 h-3.5" />
            <span>VALUE (Nilai Data)</span>
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-border font-mono">
            &#123; ... &#125;
          </span>
        </div>
      </div>

      {/* Petunjuk Interaktif */}
      <div className="flex items-center justify-between flex-wrap gap-2 text-xs text-slate-600 dark:text-slate-400 font-medium">
        <span className="inline-flex items-center gap-1.5">
          <MousePointerClick className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
          <span>Arahkan kursor ke kotak kode untuk <strong>Zoom 1.5x</strong> (Mode Proyektor), lalu arahkan ke <strong>Key</strong>, <strong>:</strong>, <strong>Value</strong>, atau <strong>,</strong> untuk melihat tooltip penjelasannya.</span>
        </span>
      </div>

      {/* Panel Kode Berdampingan (Python Dict vs JS Object) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 overflow-visible">
        {/* KIRI: PYTHON DICTIONARY */}
        <div className="relative z-0 hover:z-50 overflow-visible origin-center lg:origin-top-left hover:scale-[1.12] lg:hover:scale-[1.5] transition-transform duration-300 ease-out rounded-2xl border-2 border-indigo-500/35 bg-slate-50 dark:bg-slate-900 shadow-sm hover:shadow-2xl dark:hover:shadow-[0_25px_65px_rgba(0,0,0,0.9)] flex flex-col">
          <div className="rounded-t-[14px] px-4 py-2.5 bg-indigo-500/15 border-b border-indigo-500/25 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-md bg-indigo-600 text-white font-mono text-[10px] font-black">
                PYTHON
              </span>
              <span className="text-xs font-mono font-black text-indigo-900 dark:text-indigo-200">
                Dictionary (dict)
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-indigo-600/15 text-indigo-800 dark:text-indigo-200 font-mono text-[10px] font-bold">
                Zoom 1.5x
              </span>
              <button
                type="button"
                onClick={() => handleCopy('python')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-950 border border-border text-[11px] font-bold text-slate-700 dark:text-slate-200 cursor-pointer hover:bg-secondary"
              >
                {copiedLang === 'python' ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                <span>{copiedLang === 'python' ? 'Tersalin!' : 'Salin'}</span>
              </button>
            </div>
          </div>

          {/* Blok Kode Berwarna Line-by-Line */}
          <div className="p-4 font-mono text-xs sm:text-[13px] leading-relaxed space-y-1 flex-1 overflow-visible">
            <div className="text-slate-900 dark:text-slate-100 whitespace-pre">
              <span className="text-sky-800 dark:text-sky-300 font-bold">mahasiswa</span>{' '}
              <span className="text-rose-600 dark:text-rose-400 font-bold">=</span>{' '}
              <span className="text-amber-700 dark:text-amber-300 font-black">&#123;</span>
            </div>

            {ANATOMY_ENTRIES.map((entry, idx) => {
              const isActive = activeId === entry.id;
              const isLast = idx === ANATOMY_ENTRIES.length - 1;
              return (
                <div
                  key={entry.id}
                  onMouseEnter={() => setActiveId(entry.id)}
                  onClick={() => setActiveId(entry.id)}
                  className={`pl-5 pr-2 py-1 rounded-lg cursor-pointer transition-all flex items-center justify-between gap-2 overflow-visible ${
                    isActive
                      ? 'bg-indigo-500/15 dark:bg-indigo-500/20 ring-1 ring-indigo-500/40'
                      : 'hover:bg-slate-200/60 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex flex-wrap items-center">
                    <DictSyntaxToken kind="key" lang="python">{entry.pyKey}</DictSyntaxToken>
                    <DictSyntaxToken kind="colon" lang="python">:</DictSyntaxToken>
                    <DictSyntaxToken kind="value" lang="python">{entry.pyValue}</DictSyntaxToken>
                    {!isLast && <DictSyntaxToken kind="comma" lang="python">,</DictSyntaxToken>}
                  </div>

                  {isActive && (
                    <span className="text-[10px] font-sans font-extrabold px-2 py-0.5 rounded-full bg-white/90 dark:bg-slate-950/90 border border-border shrink-0">
                      <span className="text-indigo-700 dark:text-indigo-300">KEY</span>
                      <span className="mx-1 text-slate-400">:</span>
                      <span className="text-emerald-700 dark:text-emerald-300">VALUE</span>
                    </span>
                  )}
                </div>
              );
            })}

            <div className="text-amber-700 dark:text-amber-300 font-black">&#125;</div>
          </div>

          <div className="rounded-b-[14px] px-4 py-2.5 bg-indigo-500/5 border-t border-indigo-500/20 text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed flex items-start gap-2">
            <Info className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
            <span>
              Key teks di Python <strong>wajib memakai tanda kutip</strong> (<code className="font-mono font-bold">&quot;nim&quot;</code>) dan boolean berhuruf awal kapital (<code className="font-mono font-bold">True</code>/<code className="font-mono font-bold">False</code>).
            </span>
          </div>
        </div>

        {/* KANAN: JAVASCRIPT OBJECT */}
        <div className="relative z-0 hover:z-50 overflow-visible origin-center lg:origin-top-right hover:scale-[1.12] lg:hover:scale-[1.5] transition-transform duration-300 ease-out rounded-2xl border-2 border-amber-500/35 bg-slate-50 dark:bg-slate-900 shadow-sm hover:shadow-2xl dark:hover:shadow-[0_25px_65px_rgba(0,0,0,0.9)] flex flex-col">
          <div className="rounded-t-[14px] px-4 py-2.5 bg-amber-500/15 border-b border-amber-500/25 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-md bg-amber-600 text-white font-mono text-[10px] font-black">
                JAVASCRIPT
              </span>
              <span className="text-xs font-mono font-black text-amber-900 dark:text-amber-200">
                Object Literal (Object)
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-600/15 text-amber-800 dark:text-amber-200 font-mono text-[10px] font-bold">
                Zoom 1.5x
              </span>
              <button
                type="button"
                onClick={() => handleCopy('javascript')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-950 border border-border text-[11px] font-bold text-slate-700 dark:text-slate-200 cursor-pointer hover:bg-secondary"
              >
                {copiedLang === 'javascript' ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                <span>{copiedLang === 'javascript' ? 'Tersalin!' : 'Salin'}</span>
              </button>
            </div>
          </div>

          {/* Blok Kode Berwarna Line-by-Line */}
          <div className="p-4 font-mono text-xs sm:text-[13px] leading-relaxed space-y-1 flex-1 overflow-visible">
            <div className="text-slate-900 dark:text-slate-100 whitespace-pre">
              <span className="text-violet-700 dark:text-violet-400 font-bold">let</span>{' '}
              <span className="text-sky-800 dark:text-sky-300 font-bold">mahasiswa</span>{' '}
              <span className="text-rose-600 dark:text-rose-400 font-bold">=</span>{' '}
              <span className="text-amber-700 dark:text-amber-300 font-black">&#123;</span>
            </div>

            {ANATOMY_ENTRIES.map((entry, idx) => {
              const isActive = activeId === entry.id;
              const isLast = idx === ANATOMY_ENTRIES.length - 1;
              return (
                <div
                  key={entry.id}
                  onMouseEnter={() => setActiveId(entry.id)}
                  onClick={() => setActiveId(entry.id)}
                  className={`pl-5 pr-2 py-1 rounded-lg cursor-pointer transition-all flex items-center justify-between gap-2 overflow-visible ${
                    isActive
                      ? 'bg-amber-500/15 dark:bg-amber-500/20 ring-1 ring-amber-500/40'
                      : 'hover:bg-slate-200/60 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex flex-wrap items-center">
                    <DictSyntaxToken kind="key" lang="javascript">{entry.jsKey}</DictSyntaxToken>
                    <DictSyntaxToken kind="colon" lang="javascript">:</DictSyntaxToken>
                    <DictSyntaxToken kind="value" lang="javascript">{entry.jsValue}</DictSyntaxToken>
                    {!isLast && <DictSyntaxToken kind="comma" lang="javascript">,</DictSyntaxToken>}
                  </div>

                  {isActive && (
                    <span className="text-[10px] font-sans font-extrabold px-2 py-0.5 rounded-full bg-white/90 dark:bg-slate-950/90 border border-border shrink-0">
                      <span className="text-indigo-700 dark:text-indigo-300">KEY</span>
                      <span className="mx-1 text-slate-400">:</span>
                      <span className="text-emerald-700 dark:text-emerald-300">VALUE</span>
                    </span>
                  )}
                </div>
              );
            })}

            <div className="text-amber-700 dark:text-amber-300 font-black">&#125;;</div>
          </div>

          <div className="rounded-b-[14px] px-4 py-2.5 bg-amber-500/5 border-t border-amber-500/20 text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed flex items-start gap-2">
            <Info className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <span>
              Key pada Object JavaScript <strong>boleh tanpa kutip</strong> (<code className="font-mono font-bold">nim:</code>) atau berkutip (<code className="font-mono font-bold">&quot;nim&quot;:</code>), dan boolean huruf kecil (<code className="font-mono font-bold">true</code>/<code className="font-mono font-bold">false</code>).
            </span>
          </div>
        </div>
      </div>

      {/* Tabel Anatomi Pemetaan Key vs Value Baris-demi-Baris */}
      <div className="overflow-x-auto rounded-2xl border border-border bg-white/80 dark:bg-slate-900/50">
        <table className="w-full text-left text-xs border-collapse">
          <thead className="bg-slate-100 dark:bg-slate-900 border-b border-border text-slate-700 dark:text-slate-300 uppercase text-[11px]">
            <tr>
              <th className="p-3 w-20 text-center">Entri</th>
              <th className="p-3 text-indigo-800 dark:text-indigo-300">KEY (Kunci Penunjuk)</th>
              <th className="p-3 text-emerald-800 dark:text-emerald-300">VALUE (Isi / Nilai Data)</th>
              <th className="p-3">Tipe Value &amp; Keterangan</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/70">
            {ANATOMY_ENTRIES.map((entry, idx) => {
              const isActive = activeId === entry.id;
              return (
                <tr
                  key={entry.id}
                  onMouseEnter={() => setActiveId(entry.id)}
                  onClick={() => setActiveId(entry.id)}
                  className={`cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-indigo-500/10 dark:bg-indigo-950/35'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <td className="p-3 text-center font-mono font-black text-slate-600 dark:text-slate-400">
                    #{idx + 1}
                  </td>
                  <td className="p-3 font-mono">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded bg-indigo-600/15 text-indigo-800 dark:text-indigo-200 border border-indigo-500/30 font-black">
                        {entry.pyKey}
                      </span>
                      <span className="text-[10px] font-sans text-slate-500 dark:text-slate-400">atau JS:</span>
                      <span className="px-2 py-0.5 rounded bg-indigo-600/10 text-indigo-800 dark:text-indigo-300 border border-indigo-500/20 font-bold">
                        {entry.jsKey}
                      </span>
                    </div>
                  </td>
                  <td className="p-3 font-mono">
                    <span className="px-2 py-0.5 rounded bg-emerald-600/15 text-emerald-800 dark:text-emerald-200 border border-emerald-500/30 font-black">
                      {entry.pyValue === entry.jsValue ? entry.pyValue : `${entry.pyValue} / ${entry.jsValue}`}
                    </span>
                  </td>
                  <td className="p-3 text-slate-700 dark:text-slate-300">
                    <span className="px-1.5 py-0.5 rounded bg-secondary font-mono text-[10px] font-bold text-slate-700 dark:text-slate-200 mr-2">
                      {entry.typeLabel}
                    </span>
                    <span className="font-medium">{entry.meaning}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
