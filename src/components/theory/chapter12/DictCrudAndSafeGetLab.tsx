"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  KeyRound,
  Eye,
  ShieldCheck,
  Edit3,
  Trash2,
  RotateCcw,
  Sparkles,
  Code2,
  AlertCircle,
  Play,
  Layers
} from 'lucide-react';

interface DictField {
  key: string;
  value: string;
}

const INITIAL_FIELDS: DictField[] = [
  { key: 'nim', value: '1126001' },
  { key: 'nama', value: 'Rani' },
  { key: 'ipk', value: '3.85' },
  { key: 'prodi', value: 'Informatika' },
];

export default function DictCrudAndSafeGetLab() {
  const [fields, setFields] = useState<DictField[]>(INITIAL_FIELDS);
  const [langTab, setLangTab] = useState<'python' | 'javascript'>('python');
  const [keyInput, setKeyInput] = useState<string>('ipk');
  const [valInput, setValInput] = useState<string>('3.95');
  const [highlightedKey, setHighlightedKey] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [traversalIdx, setTraversalIdx] = useState<number>(-1);

  const [lastOp, setLastOp] = useState<{
    py: string;
    js: string;
    note: string;
    direction: string;
  }>({
    py: 'mhs = {"nim": "1126001", "nama": "Rani", "ipk": "3.85", "prodi": "Informatika"}',
    js: 'let mhs = { nim: "1126001", nama: "Rani", ipk: "3.85", prodi: "Informatika" };',
    note: 'Pilih kunci lalu uji perbedaan Baca (RHS), Baca Aman (.get), dan Tambah/Ubah (LHS).',
    direction: 'Siap Eksperimen',
  });

  const cleanKey = keyInput.trim() || 'kota';
  const cleanVal = valInput.trim() || 'Baru';

  // 1. BACA LANGSUNG (RHS: hasil = mhs[key])
  const handleDirectRead = () => {
    setErrorMsg(null);
    setTraversalIdx(-1);
    const found = fields.find((f) => f.key === cleanKey);
    if (!found) {
      setHighlightedKey(null);
      if (langTab === 'python') {
        setErrorMsg(`KeyError: '${cleanKey}' — Kunci "${cleanKey}" tidak ada! Akses mhs["${cleanKey}"] langsung crash di Python.`);
      } else {
        setErrorMsg(`Hasil Baca: undefined — Kunci "${cleanKey}" tidak ada pada Object JavaScript.`);
      }
      setLastOp({
        py: `hasil = mhs["${cleanKey}"]  # CRASH! KeyError: '${cleanKey}'`,
        js: `let hasil = mhs["${cleanKey}"]; // Menghasilkan undefined`,
        note: 'Karena mhs[key] berada di sisi KANAN "=", program mencoba membaca kunci yang belum terdaftar.',
        direction: 'READ Langsung (RHS)',
      });
      return;
    }

    setHighlightedKey(cleanKey);
    setLastOp({
      py: `hasil = mhs["${cleanKey}"]  # -> "${found.value}"`,
      js: `let hasil = mhs["${cleanKey}"]; // -> "${found.value}"`,
      note: `READ (Arah Kanan-ke-Kiri): mhs["${cleanKey}"] berada di sisi KANAN "=", nilainya "${found.value}" disalin ke variabel hasil tanpa mengubah kamus.`,
      direction: 'READ: variabel = dict[key]',
    });
  };

  // 2. BACA AMAN (.get / ??) (RHS Anti-Crash)
  const handleSafeGet = () => {
    setErrorMsg(null);
    setTraversalIdx(-1);
    const found = fields.find((f) => f.key === cleanKey);
    const resultVal = found ? found.value : 'Belum diisi';
    setHighlightedKey(found ? cleanKey : null);
    setLastOp({
      py: `hasil = mhs.get("${cleanKey}", "Belum diisi")  # Aman -> "${resultVal}"`,
      js: `let hasil = mhs["${cleanKey}"] ?? "Belum diisi"; // Aman -> "${resultVal}"`,
      note: found
        ? `SAFE READ (.get): Kunci "${cleanKey}" ditemukan, nilai "${resultVal}" dibaca tanpa error.`
        : `SAFE READ (.get): Kunci "${cleanKey}" tidak ditemukan, tetapi program TETAP JALAN dan mengembalikan nilai fallback "Belum diisi".`,
      direction: 'SAFE READ: .get(key, default)',
    });
  };

  // 3. TAMBAH / UBAH (LHS: mhs[key] = val)
  const handleUpsert = () => {
    setErrorMsg(null);
    setTraversalIdx(-1);
    const exists = fields.find((f) => f.key === cleanKey);
    if (!exists && fields.length >= 6) {
      setErrorMsg('Batas visual simulator maksimal 6 pasangan Key-Value agar tata letak tetap rapi.');
      return;
    }

    setFields((prev) => {
      if (exists) {
        return prev.map((f) => (f.key === cleanKey ? { ...f, value: cleanVal } : f));
      }
      return [...prev, { key: cleanKey, value: cleanVal }];
    });
    setHighlightedKey(cleanKey);
    setLastOp({
      py: `mhs["${cleanKey}"] = "${cleanVal}"  # ${exists ? 'Ubah nilai lama' : 'Tambah key baru'}`,
      js: `mhs["${cleanKey}"] = "${cleanVal}"; // ${exists ? 'Ubah nilai lama' : 'Tambah key baru'}`,
      note: exists
        ? `UPDATE (Sisi Kiri "="): Kunci "${cleanKey}" sudah ada, sehingga nilainya ditimpa dari "${exists.value}" menjadi "${cleanVal}" (kunci tetap unik).`
        : `CREATE (Sisi Kiri "="): Kunci "${cleanKey}" belum ada, sehingga pasangan baru "${cleanKey}": "${cleanVal}" ditambahkan ke Dictionary.`,
      direction: 'WRITE / UPDATE: dict[key] = val',
    });
  };

  // 4. HAPUS KEY (.pop / delete)
  const handleDeleteKey = () => {
    setErrorMsg(null);
    setTraversalIdx(-1);
    const exists = fields.find((f) => f.key === cleanKey);
    if (!exists) {
      setErrorMsg(`Tidak bisa menghapus "${cleanKey}" karena kunci tersebut tidak ada di Dictionary.`);
      return;
    }
    setFields((prev) => prev.filter((f) => f.key !== cleanKey));
    setHighlightedKey(null);
    setLastOp({
      py: `hapus = mhs.pop("${cleanKey}")  # Menghapus "${cleanKey}" ("${exists.value}")`,
      js: `delete mhs["${cleanKey}"]; // Menghapus pasangan "${cleanKey}"`,
      note: `DELETE: Pasangan dengan kunci "${cleanKey}" dilepas langsung dari kamus dalam waktu rata-rata O(1).`,
      direction: 'DELETE: dict.pop(key)',
    });
  };

  // 5. TRAVERSAL .items() / Object.entries()
  const handleStepTraversal = () => {
    setErrorMsg(null);
    if (fields.length === 0) return;
    const nextIdx = (traversalIdx + 1) % fields.length;
    setTraversalIdx(nextIdx);
    const item = fields[nextIdx];
    setHighlightedKey(item.key);
    setLastOp({
      py: `for k, v in mhs.items(): print(k, "->", v)  # Kunjungan: "${item.key}" -> "${item.value}"`,
      js: `for (const [k, v] of Object.entries(mhs)) console.log(k, "->", v); // "${item.key}"`,
      note: `TRAVERSAL (${nextIdx + 1}/${fields.length}): Memetik pasangan kunci "${item.key}" dan nilai "${item.value}" secara bersamaan.`,
      direction: 'ITERASI: .items() / Object.entries()',
    });
  };

  const handleReset = () => {
    setFields(INITIAL_FIELDS);
    setKeyInput('ipk');
    setValInput('3.95');
    setHighlightedKey(null);
    setErrorMsg(null);
    setTraversalIdx(-1);
    setLastOp({
      py: 'mhs = {"nim": "1126001", "nama": "Rani", "ipk": "3.85", "prodi": "Informatika"}',
      js: 'let mhs = { nim: "1126001", nama: "Rani", ipk: "3.85", prodi: "Informatika" };',
      note: 'Dictionary direset ke 4 pasangan Key-Value awal.',
      direction: 'Reset Lengkap',
    });
  };

  return (
    <div className="w-full rounded-3xl border-2 border-indigo-500/30 dark:border-indigo-500/20 bg-card dark:bg-slate-950 p-5 md:p-8 shadow-xl dark:shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-border/70">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 font-mono text-xs font-bold border border-indigo-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Laboratorium 2: Dictionary CRUD, Safe .get(), &amp; Arah Assignment</span>
          </div>
          <h3 className="text-xl md:text-2xl font-black text-slate-900 dark:text-slate-100">
            Simulator Manipulasi Key-Value Dictionary
          </h3>
        </div>

        <div className="flex items-center rounded-xl bg-slate-100 dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setLangTab('python')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all ${
              langTab === 'python' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Python
          </button>
          <button
            type="button"
            onClick={() => setLangTab('javascript')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all ${
              langTab === 'javascript' ? 'bg-amber-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            JavaScript
          </button>
        </div>
      </div>

      {/* Visualisasi Laci Key-Value di RAM */}
      <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono font-bold">
          <span className="text-slate-700 dark:text-slate-300">
            KAMUS DI MEMORI RAM: <code className="text-indigo-700 dark:text-indigo-300">mhs</code>
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-indigo-500/15 text-indigo-800 dark:text-indigo-300 border border-indigo-500/30">
            {langTab === 'python' ? `len(mhs) = ${fields.length} kunci` : `Object.keys(mhs).length = ${fields.length}`}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Laci Memori Visual (7 Kolom) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 content-start">
            <AnimatePresence mode="popLayout">
              {fields.map((f) => {
                const isHighlighted = f.key === highlightedKey;
                return (
                  <motion.div
                    layout
                    key={f.key}
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.75, opacity: 0 }}
                    onClick={() => setKeyInput(f.key)}
                    className={`p-3.5 rounded-xl border-2 font-mono cursor-pointer transition-all ${
                      isHighlighted
                        ? 'bg-indigo-600 text-white border-indigo-400 shadow-lg ring-2 ring-indigo-400/40'
                        : 'bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-bold mb-1.5">
                      <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded ${
                        isHighlighted ? 'bg-white/20 text-white' : 'bg-indigo-500/15 text-indigo-800 dark:text-indigo-300'
                      }`}>
                        <KeyRound className="w-3 h-3" />
                        <span>KEY: &quot;{f.key}&quot;</span>
                      </span>
                      <span className={isHighlighted ? 'text-indigo-100' : 'text-slate-400'}>Unik</span>
                    </div>
                    <div className={`text-xs sm:text-sm font-black truncate flex items-center gap-1.5 ${
                      isHighlighted ? 'text-emerald-200' : 'text-emerald-700 dark:text-emerald-300'
                    }`}>
                      <span className={`text-[9px] font-sans font-extrabold px-1.5 py-0.5 rounded ${
                        isHighlighted ? 'bg-emerald-500/30 text-white' : 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300'
                      }`}>
                        VALUE
                      </span>
                      <span className="truncate">&quot;{f.value}&quot;</span>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Live Kode Representasi Python Dict / JavaScript Object (5 Kolom) */}
          <div className="lg:col-span-5 rounded-xl border-2 border-indigo-500/25 bg-white dark:bg-slate-950 overflow-hidden flex flex-col">
            <div className="px-3.5 py-2 bg-indigo-500/10 border-b border-indigo-500/20 flex items-center justify-between text-[11px] font-mono font-bold">
              <span className="text-indigo-800 dark:text-indigo-300">
                {langTab === 'python' ? 'Bentuk Python Dict:' : 'Bentuk JS Object:'}
              </span>
              <span className="flex items-center gap-2 text-[10px] font-sans">
                <span className="text-indigo-700 dark:text-indigo-300 font-extrabold">■ Key</span>
                <span className="text-emerald-700 dark:text-emerald-300 font-extrabold">■ Value</span>
              </span>
            </div>
            <div className="p-3.5 font-mono text-xs leading-relaxed space-y-0.5 flex-1 overflow-x-auto">
              <div className="text-slate-900 dark:text-slate-100">
                {langTab === 'javascript' && (
                  <span className="text-violet-700 dark:text-violet-400 font-bold">let </span>
                )}
                <span className="text-sky-800 dark:text-sky-300 font-bold">mhs</span>{' '}
                <span className="text-rose-600 dark:text-rose-400 font-bold">=</span>{' '}
                <span className="text-amber-700 dark:text-amber-300 font-black">&#123;</span>
              </div>
              {fields.map((f, idx) => {
                const isHighlighted = f.key === highlightedKey;
                const isLast = idx === fields.length - 1;
                const renderedKey =
                  langTab === 'python'
                    ? JSON.stringify(f.key)
                    : /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(f.key)
                    ? f.key
                    : JSON.stringify(f.key);
                return (
                  <div
                    key={f.key}
                    onClick={() => setKeyInput(f.key)}
                    className={`pl-4 pr-2 py-0.5 rounded cursor-pointer whitespace-nowrap transition-colors ${
                      isHighlighted ? 'bg-indigo-500/15 ring-1 ring-indigo-500/35' : 'hover:bg-slate-100 dark:hover:bg-slate-900'
                    }`}
                  >
                    <span className="text-indigo-700 dark:text-indigo-300 font-black">{renderedKey}</span>
                    <span className="text-slate-600 dark:text-slate-400">: </span>
                    <span className="text-emerald-700 dark:text-emerald-300 font-bold">&quot;{f.value}&quot;</span>
                    {!isLast && <span className="text-slate-500">,</span>}
                  </div>
                );
              })}
              <div className="text-amber-700 dark:text-amber-300 font-black">
                {langTab === 'python' ? '}' : '};'}
              </div>
            </div>
          </div>
        </div>

        {/* Panel Input & Tombol Terpisah Baca vs Baca Aman vs Tulis/Ubah vs Hapus */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end pt-2">
          <div className="md:col-span-3 space-y-1">
            <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block">
              Nama Kunci (Key):
            </label>
            <input
              type="text"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              maxLength={14}
              placeholder="Misal: ipk / alamat"
              className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs font-mono font-bold text-slate-900 dark:text-slate-100"
            />
          </div>

          <div className="md:col-span-3 space-y-1">
            <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block">
              Nilai Baru (untuk Tambah/Ubah):
            </label>
            <input
              type="text"
              value={valInput}
              onChange={(e) => setValInput(e.target.value)}
              maxLength={18}
              placeholder="Misal: 3.95"
              className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs font-mono font-bold text-slate-900 dark:text-slate-100"
            />
          </div>

          <div className="md:col-span-6 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleDirectRead}
              className="px-3 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer shadow-xs"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Baca [{cleanKey}]</span>
            </button>

            <button
              type="button"
              onClick={handleSafeGet}
              className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer shadow-xs"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{langTab === 'python' ? '.get(key)' : 'Aman (??)'}</span>
            </button>

            <button
              type="button"
              onClick={handleUpsert}
              className="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer shadow-xs"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Tambah / Ubah</span>
            </button>

            <button
              type="button"
              onClick={handleDeleteKey}
              className="px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer shadow-xs"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Hapus</span>
            </button>

            <button
              type="button"
              onClick={handleStepTraversal}
              className="px-3 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer shadow-xs"
            >
              <Play className="w-3.5 h-3.5" />
              <span>{langTab === 'python' ? '.items()' : 'entries()'}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="p-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 cursor-pointer"
              title="Reset"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
          Tips Uji Crash: Ketik kunci asing seperti <code className="font-mono font-bold text-rose-600 dark:text-rose-400">alamat</code> lalu klik <strong>Baca [alamat]</strong> vs <strong>.get(key) / Aman (??)</strong> untuk melihat perbedaannya!
        </div>
      </div>

      {errorMsg && (
        <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-800 dark:text-rose-200 text-xs font-mono font-bold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 text-slate-800 dark:text-slate-200">
              <Code2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>Sintaks {langTab === 'python' ? 'Python' : 'JavaScript'} yang Dieksekusi:</span>
            </span>
            <span className="px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-800 dark:text-indigo-300 font-mono text-[10px]">
              {lastOp.direction}
            </span>
          </div>
          <pre className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-xs text-indigo-800 dark:text-indigo-300 font-bold overflow-x-auto">
            {langTab === 'python' ? lastOp.py : lastOp.js}
          </pre>
        </div>

        <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/25 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-800 dark:text-indigo-300">
            <Layers className="w-4 h-4" />
            <span>Analisis Arah Assignment &amp; Memori:</span>
          </div>
          <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
            {lastOp.note}
          </p>
        </div>
      </div>
    </div>
  );
}
