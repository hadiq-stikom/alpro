"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Eye,
  Edit3,
  Trash2,
  RotateCcw,
  Layers,
  Code2,
  ArrowRight,
  AlertCircle,
  Sparkles,
  MoveRight
} from 'lucide-react';

interface ListItem {
  uid: number;
  value: string;
}

const INITIAL_ITEMS: ListItem[] = [
  { uid: 1, value: 'Andi' },
  { uid: 2, value: 'Budi' },
  { uid: 3, value: 'Citra' },
  { uid: 4, value: 'Dina' },
];

export default function ListCrudStepperLab() {
  const [items, setItems] = useState<ListItem[]>(INITIAL_ITEMS);
  const [nextUid, setNextUid] = useState<number>(5);
  const [langTab, setLangTab] = useState<'python' | 'javascript'>('python');

  const [inputVal, setInputVal] = useState<string>('Eka');
  const [targetIdx, setTargetIdx] = useState<number>(1);
  const [lastOpCode, setLastOpCode] = useState<{ py: string; js: string }>({
    py: 'antrean = ["Andi", "Budi", "Citra", "Dina"]',
    js: 'let antrean = ["Andi", "Budi", "Citra", "Dina"];',
  });
  const [lastOpNote, setLastOpNote] = useState<string>('Siap melakukan manipulasi CRUD pada elemen List.');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [highlightedUid, setHighlightedUid] = useState<number | null>(null);

  const cleanInput = inputVal.trim() || 'Item';

  const handleAppend = () => {
    setErrorMsg(null);
    if (items.length >= 8) {
      setErrorMsg('Batas visual simulator maksimal 8 elemen agar tampilan tetap rapi.');
      return;
    }
    const newItem = { uid: nextUid, value: cleanInput };
    setNextUid((u) => u + 1);
    setItems((prev) => [...prev, newItem]);
    setHighlightedUid(newItem.uid);
    setLastOpCode({
      py: `antrean.append("${cleanInput}")`,
      js: `antrean.push("${cleanInput}");`,
    });
    setLastOpNote(`CREATE (Ujung Kanan - O(1)): "${cleanInput}" masuk ke indeks [${items.length}] tanpa menggeser elemen lain.`);
  };

  const handleInsert = () => {
    setErrorMsg(null);
    if (items.length >= 8) {
      setErrorMsg('Batas visual simulator maksimal 8 elemen agar tampilan tetap rapi.');
      return;
    }
    const safeIdx = Math.max(0, Math.min(targetIdx, items.length));
    const newItem = { uid: nextUid, value: cleanInput };
    setNextUid((u) => u + 1);
    setItems((prev) => {
      const next = [...prev];
      next.splice(safeIdx, 0, newItem);
      return next;
    });
    setHighlightedUid(newItem.uid);
    setLastOpCode({
      py: `antrean.insert(${safeIdx}, "${cleanInput}")`,
      js: `antrean.splice(${safeIdx}, 0, "${cleanInput}");`,
    });
    setLastOpNote(
      `CREATE (Sisip Tengah - O(n)): "${cleanInput}" masuk ke indeks [${safeIdx}]. Elemen di sebelah kanan bergeser +1 langkah!`
    );
  };

  const handleRead = () => {
    setErrorMsg(null);
    if (items.length === 0) {
      setErrorMsg('List kosong! Tidak ada elemen yang dapat dibaca.');
      return;
    }
    if (targetIdx < 0 || targetIdx >= items.length) {
      setErrorMsg(
        langTab === 'python'
          ? `IndexError: list index [${targetIdx}] out of range (indeks sah: 0 s.d. ${items.length - 1}).`
          : `Indeks [${targetIdx}] di luar batas: JavaScript mengembalikan undefined.`
      );
      return;
    }
    const readVal = items[targetIdx].value;
    const uid = items[targetIdx].uid;
    setHighlightedUid(uid);
    setLastOpCode({
      py: `hasil = antrean[${targetIdx}]  # Baca → nilai "${readVal}" disalin dari kanan "=" ke hasil`,
      js: `let hasil = antrean[${targetIdx}]; // Baca → nilai "${readVal}" disalin dari kanan "=" ke hasil`,
    });
    setLastOpNote(
      `READ (Baca Indeks - O(1)): antrean[${targetIdx}] berada di sisi KANAN "=" sehingga nilai "${readVal}" disalin ke variabel hasil tanpa mengubah isi List.`
    );
  };

  const handleUpdate = () => {
    setErrorMsg(null);
    if (items.length === 0) {
      setErrorMsg('List kosong! Tidak ada elemen yang dapat diperbarui.');
      return;
    }
    if (targetIdx < 0 || targetIdx >= items.length) {
      setErrorMsg(
        langTab === 'python'
          ? `IndexError: list assignment index [${targetIdx}] out of range (indeks sah: 0 s.d. ${items.length - 1}).`
          : `Indeks [${targetIdx}] di luar batas panjang array (${items.length})!`
      );
      return;
    }
    const oldVal = items[targetIdx].value;
    const uid = items[targetIdx].uid;
    setItems((prev) => prev.map((it, i) => (i === targetIdx ? { ...it, value: cleanInput } : it)));
    setHighlightedUid(uid);
    setLastOpCode({
      py: `antrean[${targetIdx}] = "${cleanInput}"  # Ubah → target indeks di kiri "=" ditimpa`,
      js: `antrean[${targetIdx}] = "${cleanInput}"; // Ubah → target indeks di kiri "=" ditimpa`,
    });
    setLastOpNote(`UPDATE (Ubah Indeks - O(1)): antrean[${targetIdx}] berada di sisi KIRI "=" sehingga isi loker [${targetIdx}] ditimpa dari "${oldVal}" menjadi "${cleanInput}".`);
  };

  const handlePop = () => {
    setErrorMsg(null);
    if (items.length === 0) {
      setErrorMsg('IndexError / Empty: List sudah kosong, tidak bisa di-pop.');
      return;
    }
    const safeIdx = Math.max(0, Math.min(targetIdx, items.length - 1));
    const removed = items[safeIdx];
    setItems((prev) => prev.filter((_, i) => i !== safeIdx));
    setHighlightedUid(null);
    setLastOpCode({
      py: safeIdx === items.length - 1 ? `keluar = antrean.pop()` : `keluar = antrean.pop(${safeIdx})`,
      js: safeIdx === items.length - 1 ? `let keluar = antrean.pop();` : `let keluar = antrean.splice(${safeIdx}, 1)[0];`,
    });
    setLastOpNote(
      `DELETE via Indeks: "${removed.value}" di indeks [${safeIdx}] dihapus. Elemen setelahnya bergeser -1 ke kiri menutup celah.`
    );
  };

  const handleRemoveByValue = () => {
    setErrorMsg(null);
    const foundIdx = items.findIndex((it) => it.value.toLowerCase() === cleanInput.toLowerCase());
    if (foundIdx === -1) {
      setErrorMsg(
        langTab === 'python'
          ? `ValueError: list.remove("${cleanInput}"): "${cleanInput}" tidak ada di dalam list!`
          : `Nilai "${cleanInput}" tidak ditemukan (indexOf === -1), tidak ada yang dihapus.`
      );
      return;
    }
    const exactName = items[foundIdx].value;
    setItems((prev) => prev.filter((_, i) => i !== foundIdx));
    setHighlightedUid(null);
    setLastOpCode({
      py: `antrean.remove("${exactName}")`,
      js: `const idx = antrean.indexOf("${exactName}");\nif (idx !== -1) antrean.splice(idx, 1);`,
    });
    setLastOpNote(
      `DELETE via Nilai: Elemen pertama bernilai "${exactName}" (pada indeks [${foundIdx}]) dihapus dari List.`
    );
  };

  const handleReset = () => {
    setItems(INITIAL_ITEMS);
    setNextUid(5);
    setTargetIdx(1);
    setInputVal('Eka');
    setHighlightedUid(null);
    setErrorMsg(null);
    setLastOpCode({
      py: 'antrean = ["Andi", "Budi", "Citra", "Dina"]',
      js: 'let antrean = ["Andi", "Budi", "Citra", "Dina"];',
    });
    setLastOpNote('List direset ke kondisi awal (4 elemen).');
  };

  return (
    <div className="w-full rounded-3xl border-2 border-sky-500/30 dark:border-sky-500/20 bg-card dark:bg-slate-950 p-5 md:p-8 shadow-xl dark:shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-6">
      {/* Header Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-border/70">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 text-sky-700 dark:text-sky-400 font-mono text-xs font-bold border border-sky-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Laboratorium 1: Dynamic List CRUD &amp; Shifting Visualizer</span>
          </div>
          <h3 className="text-xl md:text-2xl font-black text-slate-900 dark:text-slate-100">
            Simulator Manipulasi List (Create, Read, Update, Delete)
          </h3>
        </div>

        {/* Dual-Language Toggle */}
        <div className="flex items-center rounded-xl bg-slate-100 dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setLangTab('python')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              langTab === 'python' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Python
          </button>
          <button
            type="button"
            onClick={() => setLangTab('javascript')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              langTab === 'javascript' ? 'bg-amber-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            JavaScript
          </button>
        </div>
      </div>

      {/* Visualisasi Loker List Animatif */}
      <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono font-bold">
          <span className="text-slate-700 dark:text-slate-300">
            ISI LIST DI MEMORI RAM: <code className="text-sky-700 dark:text-sky-300">antrean</code>
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-sky-500/15 text-sky-800 dark:text-sky-300 border border-sky-500/30">
            {langTab === 'python' ? `len(antrean) = ${items.length}` : `antrean.length = ${items.length}`}
          </span>
        </div>

        <div className="min-h-[96px] flex flex-wrap items-center gap-3 p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          <AnimatePresence mode="popLayout">
            {items.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs font-mono text-slate-500 italic mx-auto"
              >
                [] (List Kosong — 0 elemen)
              </motion.div>
            ) : (
              items.map((item, idx) => {
                const isTarget = idx === targetIdx;
                const isNewlyAffected = item.uid === highlightedUid;
                return (
                  <motion.div
                    layout
                    key={item.uid}
                    initial={{ scale: 0.75, opacity: 0, y: -10 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.6, opacity: 0, y: 12 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    onClick={() => setTargetIdx(idx)}
                    className={`cursor-pointer px-4 py-2.5 rounded-xl border-2 flex flex-col items-center min-w-[82px] transition-colors ${
                      isNewlyAffected
                        ? 'bg-emerald-600 text-white border-emerald-400 shadow-lg'
                        : isTarget
                        ? 'bg-sky-500/15 text-sky-900 dark:text-sky-100 border-sky-500 ring-2 ring-sky-500/25'
                        : 'bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 border-slate-200 dark:border-slate-700 hover:border-sky-400'
                    }`}
                  >
                    <span
                      className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded mb-1 ${
                        isNewlyAffected
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      [{idx}]
                    </span>
                    <span className="font-mono font-black text-sm">&quot;{item.value}&quot;</span>
                  </motion.div>
                );
              })
            )}
          </AnimatePresence>
        </div>

        {/* Panel Kontrol Parameter & Tombol CRUD */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
          <div className="md:col-span-4 space-y-1">
            <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block">
              Nilai Data Masukan (String):
            </label>
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              maxLength={14}
              placeholder="Misal: Eka"
              className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs font-mono font-bold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="md:col-span-3 space-y-1">
            <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block">
              Target Indeks (0 s.d. {Math.max(0, items.length)}):
            </label>
            <input
              type="number"
              min={0}
              max={8}
              value={targetIdx}
              onChange={(e) => setTargetIdx(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs font-mono font-bold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="md:col-span-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleAppend}
              className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{langTab === 'python' ? 'append()' : 'push()'}</span>
            </button>

            <button
              type="button"
              onClick={handleInsert}
              className="px-3 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer shadow-xs"
            >
              <MoveRight className="w-3.5 h-3.5" />
              <span>{langTab === 'python' ? `insert(${targetIdx})` : `splice(${targetIdx},0)`}</span>
            </button>

            <button
              type="button"
              onClick={handleRead}
              className="px-3 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer shadow-xs"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Baca [{targetIdx}]</span>
            </button>

            <button
              type="button"
              onClick={handleUpdate}
              className="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer shadow-xs"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Ubah [{targetIdx}]</span>
            </button>

            <button
              type="button"
              onClick={handlePop}
              className="px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer shadow-xs"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{langTab === 'python' ? `pop(${targetIdx})` : `splice(${targetIdx},1)`}</span>
            </button>

            <button
              type="button"
              onClick={handleRemoveByValue}
              className="px-3 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer shadow-xs"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{langTab === 'python' ? 'remove(val)' : 'Hapus Nilai'}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="px-2.5 py-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold flex items-center gap-1 cursor-pointer"
              title="Reset List"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Feedback Eksekusi & Kode Sinkron */}
      {errorMsg && (
        <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-800 dark:text-rose-200 text-xs font-mono font-bold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
            <Code2 className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <span>Instruksi {langTab === 'python' ? 'Python' : 'JavaScript'} yang Dieksekusi:</span>
          </div>
          <pre className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-xs text-sky-800 dark:text-sky-300 font-bold overflow-x-auto">
            {langTab === 'python' ? lastOpCode.py : lastOpCode.js}
          </pre>
        </div>

        <div className="p-4 rounded-2xl bg-sky-500/10 border border-sky-500/25 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-sky-800 dark:text-sky-300">
            <Layers className="w-4 h-4" />
            <span>Dampak Pergeseran Memori RAM:</span>
          </div>
          <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
            {lastOpNote}
          </p>
          <div className="text-[11px] font-semibold text-sky-700 dark:text-sky-400 flex items-center gap-1">
            <ArrowRight className="w-3.5 h-3.5" />
            <span>append/pop di ujung belakang: O(1) cepat • insert/pop di tengah: O(n) menggeser elemen.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
