"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Lock,
  Unlock,
  ShieldAlert,
  CheckCircle2,
  ArrowLeftRight,
  RotateCcw,
  Sparkles,
  Code2,
  Cpu
} from 'lucide-react';

export default function TupleImmutabilityVaultLab() {
  const [langTab, setLangTab] = useState<'python' | 'javascript'>('python');

  // Mutable List State
  const [listColor, setListColor] = useState<number[]>([255, 128, 0]);
  // Immutable Tuple State (never mutates!)
  const tupleColor = [255, 128, 0];

  const [vaultStatus, setVaultStatus] = useState<{
    type: 'neutral' | 'read' | 'blocked';
    title: string;
    detail: string;
    code: string;
  }>({
    type: 'neutral',
    title: 'Brankas Tuple Siap Diuji',
    detail: 'Coba lakukan operasi Baca, Ubah, atau Tambah untuk membandingkan List (Bebas Edit) vs Tuple (Terkunci Permanen).',
    code: '# Klik salah satu tombol uji di atas',
  });

  // Unpacking & Swap Simulator State
  const [coordX, setCoordX] = useState<number>(10);
  const [coordY, setCoordY] = useState<number>(25);
  const [isUnpacked, setIsUnpacked] = useState<boolean>(false);
  const [swapCount, setSwapCount] = useState<number>(0);

  const testRead = () => {
    setVaultStatus({
      type: 'read',
      title: 'Akses Baca Diizinkan (List & Tuple)',
      detail: `Membaca elemen indeks [0] aman pada keduanya -> nilai = ${tupleColor[0]}.`,
      code:
        langTab === 'python'
          ? `warna_list[0]   # -> 255\nwarna_tuple[0]  # -> 255`
          : `warnaArray[0]   // -> 255\nwarnaBeku[0]    // -> 255`,
    });
  };

  const testUpdate = () => {
    setListColor((prev) => prev.map((v, i) => (i === 1 ? 99 : v)));
    setVaultStatus({
      type: 'blocked',
      title: 'List Berhasil Diubah, Tuple Memblokir Mutasi!',
      detail:
        langTab === 'python'
          ? "List mengizinkan warna_list[1] = 99, tetapi Tuple melempar TypeError: 'tuple' object does not support item assignment."
          : 'Array biasa mengizinkan warnaArray[1] = 99, tetapi Object.freeze() memblokir modifikasi dan melempar TypeError di strict mode!',
      code:
        langTab === 'python'
          ? `warna_list[1] = 99     # ✓ Sukses -> [255, 99, 0]\nwarna_tuple[1] = 99    # ✗ TypeError!`
          : `warnaArray[1] = 99;    // ✓ Sukses -> [255, 99, 0]\nwarnaBeku[1] = 99;     // ✗ TypeError: read only property!`,
    });
  };

  const testAppend = () => {
    if (listColor.length < 5) {
      setListColor((prev) => [...prev, 200]);
    }
    setVaultStatus({
      type: 'blocked',
      title: 'List Bertambah Panjang, Tuple Menolak Ekspansi!',
      detail:
        langTab === 'python'
          ? "List bebas memanggil .append(200), sedangkan Tuple tidak punya method .append() -> AttributeError: 'tuple' object has no attribute 'append'."
          : 'Array bebas memanggil .push(200), sedangkan array yang dibekukan Object.freeze() melempar TypeError: Cannot add property, object is not extensible.',
      code:
        langTab === 'python'
          ? `warna_list.append(200)   # ✓ Sukses\nwarna_tuple.append(200)  # ✗ AttributeError!`
          : `warnaArray.push(200);    // ✓ Sukses\nwarnaBeku.push(200);     // ✗ TypeError: object is not extensible!`,
    });
  };

  const resetVault = () => {
    setListColor([255, 128, 0]);
    setVaultStatus({
      type: 'neutral',
      title: 'Brankas Direset',
      detail: 'Kedua struktur data kembali ke kondisi awal [255, 128, 0] dan (255, 128, 0).',
      code: '# Kondisi awal dipulihkan',
    });
  };

  const handleSwap = () => {
    const nextX = coordY;
    const nextY = coordX;
    setCoordX(nextX);
    setCoordY(nextY);
    setSwapCount((c) => c + 1);
  };

  return (
    <div className="w-full rounded-3xl border-2 border-amber-500/30 dark:border-amber-500/20 bg-card dark:bg-slate-950 p-5 md:p-8 shadow-xl dark:shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-6">
      {/* Header Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-border/70">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-800 dark:text-amber-300 font-mono text-xs font-bold border border-amber-500/25">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Laboratorium 3: Porsi Khusus Tuple (25%) &amp; Immutability Vault</span>
          </div>
          <h3 className="text-xl md:text-2xl font-black text-slate-900 dark:text-slate-100">
            Brankas Integritas Data Tuple vs List + Tuple Unpacking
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

      {/* Bagian 1: Perbandingan Vault List vs Tuple */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Kiri: List (Mutable) */}
        <div className="p-5 rounded-2xl bg-sky-50 dark:bg-sky-950/25 border-2 border-sky-400/50 space-y-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-black text-sky-800 dark:text-sky-300">
              <Unlock className="w-4 h-4" />
              <span>{langTab === 'python' ? 'LIST [...] (Mutable)' : 'ARRAY [...] (Mutable)'}</span>
            </span>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-sky-500/15 text-sky-800 dark:text-sky-300">
              88+ Bytes (Ada Ruang Ekstra)
            </span>
          </div>

          <div className="flex flex-wrap gap-2 p-3 rounded-xl bg-white dark:bg-slate-950 border border-sky-200 dark:border-sky-900">
            {listColor.map((val, idx) => (
              <div
                key={idx}
                className="px-3 py-2 rounded-lg bg-sky-500/10 border border-sky-400/40 font-mono text-xs font-black text-sky-900 dark:text-sky-200"
              >
                <span className="text-[10px] text-slate-500 mr-1">[{idx}]</span>
                {val}
              </div>
            ))}
          </div>

          <p className="text-xs text-slate-700 dark:text-slate-300 font-medium">
            Seperti papan tulis berkapur: isi elemen bebas ditimpa dan jumlah loker bisa membengkak kapan saja.
          </p>
        </div>

        {/* Kanan: Tuple (Immutable Vault) */}
        <div className="p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/25 border-2 border-amber-500/60 space-y-3 relative">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-black text-amber-800 dark:text-amber-300">
              <Lock className="w-4 h-4" />
              <span>{langTab === 'python' ? 'TUPLE (...) (Immutable)' : 'Object.freeze([...]) (Immutable)'}</span>
            </span>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-500/15 text-amber-900 dark:text-amber-300">
              64 Bytes (Hemat RAM!)
            </span>
          </div>

          <motion.div
            animate={vaultStatus.type === 'blocked' ? { x: [-4, 4, -4, 4, 0] } : {}}
            transition={{ duration: 0.35 }}
            className="flex flex-wrap gap-2 p-3 rounded-xl bg-white dark:bg-slate-950 border-2 border-amber-300 dark:border-amber-800"
          >
            {tupleColor.map((val, idx) => (
              <div
                key={idx}
                className="px-3 py-2 rounded-lg bg-amber-500/10 border border-amber-500/40 font-mono text-xs font-black text-amber-900 dark:text-amber-200 flex items-center gap-1"
              >
                <Lock className="w-3 h-3 text-amber-600 dark:text-amber-400" />
                <span className="text-[10px] text-slate-500">[{idx}]</span>
                <span>{val}</span>
              </div>
            ))}
          </motion.div>

          <p className="text-xs text-slate-700 dark:text-slate-300 font-medium">
            Seperti prasasti batu terukir: setelah diciptakan, isinya <strong>haram diubah</strong> hingga program selesai.
          </p>
        </div>
      </div>

      {/* Tombol Uji Immutability */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={testRead}
          className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer shadow-xs"
        >
          1. Uji Baca Indeks [0]
        </button>
        <button
          type="button"
          onClick={testUpdate}
          className="px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold cursor-pointer shadow-xs"
        >
          2. Coba Ubah [1] = 99
        </button>
        <button
          type="button"
          onClick={testAppend}
          className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer shadow-xs"
        >
          3. Coba {langTab === 'python' ? 'append(200)' : 'push(200)'}
        </button>
        <button
          type="button"
          onClick={resetVault}
          className="px-3 py-2 rounded-xl bg-secondary hover:bg-secondary/80 border border-border text-foreground text-xs font-bold flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Hasil Uji Vault */}
      <div
        className={`p-4 rounded-2xl border space-y-2 ${
          vaultStatus.type === 'blocked'
            ? 'bg-rose-500/10 border-rose-500/40'
            : vaultStatus.type === 'read'
            ? 'bg-emerald-500/10 border-emerald-500/40'
            : 'bg-slate-50 dark:bg-slate-900/60 border-border'
        }`}
      >
        <div className="flex items-center gap-2 text-xs font-black text-slate-900 dark:text-slate-100">
          {vaultStatus.type === 'blocked' ? (
            <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          )}
          <span>{vaultStatus.title}</span>
        </div>
        <p className="text-xs text-slate-700 dark:text-slate-300 font-medium">{vaultStatus.detail}</p>
        <pre className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-border font-mono text-xs text-slate-900 dark:text-slate-100 overflow-x-auto">
          {vaultStatus.code}
        </pre>
      </div>

      {/* Bagian 2: Tuple Unpacking & Swap Tanpa Variabel Temporer */}
      <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-mono font-bold text-amber-700 dark:text-amber-400 uppercase flex items-center gap-1.5">
              <Cpu className="w-4 h-4" />
              <span>Fitur Elegan Tuple: Unpacking &amp; Pythonic Swap</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-medium mt-0.5">
              Membongkar isi tuple langsung ke variabel terpisah dan menukar dua nilai tanpa variabel cadangan <code className="font-mono font-bold">temp</code>.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsUnpacked(!isUnpacked)}
              className="px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold cursor-pointer shadow-xs"
            >
              {isUnpacked ? 'Bungkus Kembali (Packing)' : 'Bongkar ke Variabel (Unpack)'}
            </button>
            <button
              type="button"
              onClick={handleSwap}
              className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              <span>Tukar Nilai (Swap)</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <div className="p-4 rounded-xl bg-white dark:bg-slate-950 border border-border flex items-center justify-center gap-4">
            {!isUnpacked ? (
              <div className="px-5 py-3 rounded-2xl bg-amber-500/15 border-2 border-amber-500/50 font-mono text-sm font-black text-amber-900 dark:text-amber-200">
                titik = ({coordX}, {coordY})
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <div className="px-4 py-2.5 rounded-xl bg-sky-500/15 border-2 border-sky-500 font-mono text-center">
                  <div className="text-[10px] font-bold text-sky-700 dark:text-sky-300">variabel x</div>
                  <div className="text-lg font-black text-slate-900 dark:text-white">{coordX}</div>
                </div>
                <div className="px-4 py-2.5 rounded-xl bg-emerald-500/15 border-2 border-emerald-500 font-mono text-center">
                  <div className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300">variabel y</div>
                  <div className="text-lg font-black text-slate-900 dark:text-white">{coordY}</div>
                </div>
              </div>
            )}
          </div>

          <div className="p-3.5 rounded-xl bg-white dark:bg-slate-950 border border-border space-y-1.5">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-600 dark:text-slate-400">
              <Code2 className="w-3.5 h-3.5" />
              <span>Sintaks {langTab === 'python' ? 'Python Tuple Unpacking' : 'JavaScript Destructuring'} (Swap #{swapCount}):</span>
            </div>
            <pre className="font-mono text-xs text-slate-900 dark:text-slate-100 overflow-x-auto">
              {langTab === 'python'
                ? `titik = (${coordX}, ${coordY})\nx, y = titik      # Unpacking\nx, y = y, x       # Swap langsung tanpa temp!`
                : `const titik = Object.freeze([${coordX}, ${coordY}]);\nlet [x, y] = titik; // Destructuring\n[x, y] = [y, x];    // Swap langsung tanpa temp!`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
