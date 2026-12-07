"use client";

import React, { useState, useMemo } from 'react';
import {
  Table2,
  Braces,
  Filter,
  Sparkles,
  Code2,
  CheckCircle2
} from 'lucide-react';

interface StudentRecord {
  nim: string;
  nama: string;
  prodi: string;
  ipk: number;
  beasiswa: boolean;
}

const STUDENT_RECORDS: StudentRecord[] = [
  { nim: '1126001', nama: 'Rani', prodi: 'TI', ipk: 3.85, beasiswa: true },
  { nim: '1126002', nama: 'Bagas', prodi: 'SI', ipk: 3.25, beasiswa: false },
  { nim: '1126003', nama: 'Sinta', prodi: 'TI', ipk: 3.72, beasiswa: true },
  { nim: '1126004', nama: 'Doni', prodi: 'SI', ipk: 3.40, beasiswa: false },
];

type FilterPreset = 'all' | 'ipkHigh' | 'prodiTI' | 'beasiswa';

export default function ListOfDictsDatabaseLab() {
  const [viewMode, setViewMode] = useState<'table' | 'json'>('table');
  const [langTab, setLangTab] = useState<'python' | 'javascript'>('python');
  const [filterPreset, setFilterPreset] = useState<FilterPreset>('ipkHigh');

  const filteredRecords = useMemo(() => {
    if (filterPreset === 'ipkHigh') return STUDENT_RECORDS.filter((r) => r.ipk >= 3.5);
    if (filterPreset === 'prodiTI') return STUDENT_RECORDS.filter((r) => r.prodi === 'TI');
    if (filterPreset === 'beasiswa') return STUDENT_RECORDS.filter((r) => r.beasiswa);
    return STUDENT_RECORDS;
  }, [filterPreset]);

  const filterCode = useMemo(() => {
    if (filterPreset === 'all') {
      return langTab === 'python'
        ? `for mhs in daftar_mhs:\n    print(mhs["nim"], "-", mhs["nama"], "| IPK:", mhs["ipk"])`
        : `for (const mhs of daftarMhs) {\n    console.log(mhs["nim"], "-", mhs["nama"], "| IPK:", mhs["ipk"]);\n}`;
    }
    if (filterPreset === 'ipkHigh') {
      return langTab === 'python'
        ? `for mhs in daftar_mhs:\n    if mhs["ipk"] >= 3.5:\n        print("Cumlaude:", mhs["nama"], mhs["ipk"])`
        : `for (const mhs of daftarMhs) {\n    if (mhs["ipk"] >= 3.5) {\n        console.log("Cumlaude:", mhs["nama"], mhs["ipk"]);\n    }\n}`;
    }
    if (filterPreset === 'prodiTI') {
      return langTab === 'python'
        ? `for mhs in daftar_mhs:\n    if mhs["prodi"] == "TI":\n        print("Mahasiswa TI:", mhs["nama"])`
        : `for (const mhs of daftarMhs) {\n    if (mhs["prodi"] === "TI") {\n        console.log("Mahasiswa TI:", mhs["nama"]);\n    }\n}`;
    }
    return langTab === 'python'
      ? `for mhs in daftar_mhs:\n    if mhs["beasiswa"] == True:\n        print("Penerima Beasiswa:", mhs["nama"])`
      : `for (const mhs of daftarMhs) {\n    if (mhs["beasiswa"] === true) {\n        console.log("Penerima Beasiswa:", mhs["nama"]);\n    }\n}`;
  }, [filterPreset, langTab]);

  return (
    <div className="w-full rounded-3xl border-2 border-purple-500/30 dark:border-purple-500/20 bg-card dark:bg-slate-950 p-5 md:p-8 shadow-xl dark:shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-6">
      {/* Header Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-border/70">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-700 dark:text-purple-300 font-mono text-xs font-bold border border-purple-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Laboratorium 3: Klimaks Terapan — List of Dictionaries</span>
          </div>
          <h3 className="text-xl md:text-2xl font-black text-slate-900 dark:text-slate-100">
            Mini-Database Rekaman Data Dunia Nyata (Tabel &amp; JSON Filter)
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold">
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer transition-all ${
                viewMode === 'table' ? 'bg-purple-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <Table2 className="w-3.5 h-3.5" />
              <span>Tabel Database</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('json')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer transition-all ${
                viewMode === 'json' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <Braces className="w-3.5 h-3.5" />
              <span>Struktur [ &#123;...&#125; ]</span>
            </button>
          </div>

          <div className="flex p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold">
            <button
              type="button"
              onClick={() => setLangTab('python')}
              className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                langTab === 'python' ? 'bg-sky-600 text-white' : 'text-slate-600 dark:text-slate-400'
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

      {/* Filter Controls */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300 mr-1">
          <Filter className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
          <span>Query Filter (`if`):</span>
        </span>
        {[
          { id: 'all', label: 'Tampilkan Semua (4)' },
          { id: 'ipkHigh', label: 'ipk >= 3.5' },
          { id: 'prodiTI', label: 'prodi == "TI"' },
          { id: 'beasiswa', label: 'beasiswa == True' },
        ].map((btn) => (
          <button
            type="button"
            key={btn.id}
            onClick={() => setFilterPreset(btn.id as FilterPreset)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-mono font-bold cursor-pointer transition-all ${
              filterPreset === btn.id
                ? 'bg-purple-600 text-white border-purple-500 shadow-xs'
                : 'bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-border hover:border-purple-400'
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Tampilan Tabel atau JSON Tree */}
      {viewMode === 'table' ? (
        <div className="overflow-x-auto rounded-2xl border border-border bg-white dark:bg-slate-950">
          <table className="w-full text-left text-xs font-mono border-collapse">
            <thead className="bg-slate-100 dark:bg-slate-900 border-b border-border text-slate-700 dark:text-slate-300 uppercase">
              <tr>
                <th className="p-3">Indeks List</th>
                <th className="p-3">&quot;nim&quot;</th>
                <th className="p-3">&quot;nama&quot;</th>
                <th className="p-3">&quot;prodi&quot;</th>
                <th className="p-3">&quot;ipk&quot;</th>
                <th className="p-3">&quot;beasiswa&quot;</th>
                <th className="p-3">Status Filter</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {STUDENT_RECORDS.map((row, idx) => {
                const isMatch = filteredRecords.some((r) => r.nim === row.nim);
                return (
                  <tr
                    key={row.nim}
                    className={`transition-colors ${
                      isMatch
                        ? 'bg-purple-500/10 text-slate-950 dark:text-white font-bold'
                        : 'text-slate-400 dark:text-slate-600 opacity-55'
                    }`}
                  >
                    <td className="p-3 text-sky-700 dark:text-sky-400 font-black">[{idx}]</td>
                    <td className="p-3">&quot;{row.nim}&quot;</td>
                    <td className="p-3">&quot;{row.nama}&quot;</td>
                    <td className="p-3">&quot;{row.prodi}&quot;</td>
                    <td className="p-3">{row.ipk.toFixed(2)}</td>
                    <td className="p-3">{langTab === 'python' ? (row.beasiswa ? 'True' : 'False') : String(row.beasiswa)}</td>
                    <td className="p-3 font-sans">
                      {isMatch ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 text-[11px] font-bold">
                          <CheckCircle2 className="w-3 h-3" /> Lolos
                        </span>
                      ) : (
                        <span className="text-[11px]">Terlewati</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-border font-mono text-xs space-y-1.5 overflow-x-auto">
          <div className="text-slate-500 font-bold">
            {langTab === 'python' ? 'daftar_mhs = [' : 'const daftarMhs = ['}
          </div>
          {STUDENT_RECORDS.map((row, idx) => {
            const isMatch = filteredRecords.some((r) => r.nim === row.nim);
            const comma = idx < STUDENT_RECORDS.length - 1 ? ',' : '';
            const boolStr = langTab === 'python' ? (row.beasiswa ? 'True' : 'False') : String(row.beasiswa);
            return (
              <div
                key={row.nim}
                className={`pl-4 py-1.5 px-3 rounded-xl border transition-all ${
                  isMatch
                    ? 'bg-purple-500/15 border-purple-500/40 text-slate-900 dark:text-slate-100 font-bold'
                    : 'border-transparent text-slate-400 dark:text-slate-600 opacity-50'
                }`}
              >
                <span className="text-sky-700 dark:text-sky-400 mr-2">[{idx}]</span>
                &#123; &quot;nim&quot;: &quot;{row.nim}&quot;, &quot;nama&quot;: &quot;{row.nama}&quot;, &quot;prodi&quot;: &quot;{row.prodi}&quot;, &quot;ipk&quot;: {row.ipk.toFixed(2)}, &quot;beasiswa&quot;: {boolStr} &#125;{comma}
              </div>
            );
          })}
          <div className="text-slate-500 font-bold">{langTab === 'python' ? ']' : '];'}</div>
        </div>
      )}

      {/* Kode Filter + Ringkasan Output */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-border space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
            <Code2 className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            <span>Kode Traversal &amp; Penyaringan ({langTab === 'python' ? 'Python' : 'JavaScript'}):</span>
          </div>
          <pre className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-border font-mono text-xs text-purple-800 dark:text-purple-300 font-bold overflow-x-auto leading-relaxed">
            {filterCode}
          </pre>
        </div>

        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 space-y-2">
          <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
            Output Layar ({filteredRecords.length} dari {STUDENT_RECORDS.length} rekaman lolos):
          </div>
          <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-border font-mono text-xs text-slate-900 dark:text-slate-100 space-y-1">
            {filteredRecords.map((r) => (
              <div key={r.nim}>
                &gt; [{r.nim}] {r.nama} — Prodi {r.prodi}, IPK {r.ipk.toFixed(2)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
