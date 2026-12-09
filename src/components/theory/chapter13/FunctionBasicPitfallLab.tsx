"use client";

import React, { useState } from 'react';
import {
  AlertTriangle,
  ShieldAlert,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Code2
} from 'lucide-react';

export default function FunctionBasicPitfallLab() {
  const [langTab, setLangTab] = useState<'python' | 'javascript'>('python');
  const [parenMode, setParenMode] = useState<'withoutParens' | 'withParens'>('withoutParens');
  const [orderMode, setOrderMode] = useState<'callBeforeDef' | 'defBeforeCall'>('callBeforeDef');
  const [duplicateMode, setDuplicateMode] = useState<'neverCalled' | 'overwritten'>('neverCalled');

  return (
    <div className="w-full rounded-3xl border-2 border-rose-500/30 dark:border-rose-500/20 bg-card dark:bg-slate-950 p-5 md:p-8 shadow-xl dark:shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-border/70">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-400 font-mono text-xs font-bold border border-rose-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Laboratorium 4: Klinik Jebakan Pemula Fungsi Dasar</span>
          </div>
          <h3 className="text-xl md:text-2xl font-black text-slate-900 dark:text-slate-100">
            Lupa Kurung (), Urutan Deklarasi, &amp; Prosedur Menganggur
          </h3>
        </div>

        <div className="flex items-center rounded-xl bg-slate-100 dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setLangTab('python')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
              langTab === 'python' ? 'bg-purple-600 text-white' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Python
          </button>
          <button
            type="button"
            onClick={() => setLangTab('javascript')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
              langTab === 'javascript' ? 'bg-amber-600 text-white' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            JavaScript
          </button>
        </div>
      </div>

      {/* Klinik 1 & 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Klinik 1: Lupa () */}
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-border space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-black text-rose-700 dark:text-rose-400">
              <AlertTriangle className="w-4 h-4" />
              <span>Jebakan #1: Lupa Tanda Kurung ()</span>
            </span>
            <div className="flex p-0.5 rounded-lg bg-white dark:bg-slate-950 border border-border text-[11px] font-bold">
              <button
                type="button"
                onClick={() => setParenMode('withoutParens')}
                className={`px-2.5 py-1 rounded cursor-pointer ${
                  parenMode === 'withoutParens' ? 'bg-rose-600 text-white' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Tanpa ()
              </button>
              <button
                type="button"
                onClick={() => setParenMode('withParens')}
                className={`px-2.5 py-1 rounded cursor-pointer ${
                  parenMode === 'withParens' ? 'bg-emerald-600 text-white' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Dengan ()
              </button>
            </div>
          </div>

          <pre className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-border font-mono text-xs text-slate-900 dark:text-slate-100 overflow-x-auto">
{langTab === 'python'
  ? `def sapa_pagi():\n    print("Selamat pagi, Mahasiswa!")\n\n${parenMode === 'withoutParens' ? 'sapa_pagi        # Lupa tanda kurung ()!' : 'sapa_pagi()      # Memanggil & mengeksekusi'}`
  : `function sapaPagi() {\n    console.log("Selamat pagi, Mahasiswa!");\n}\n\n${parenMode === 'withoutParens' ? 'sapaPagi;        // Lupa tanda kurung ()!' : 'sapaPagi();      // Memanggil & mengeksekusi'}`}
          </pre>

          <div className={`p-3 rounded-xl border text-xs font-bold flex items-start gap-2 ${
            parenMode === 'withoutParens'
              ? 'bg-rose-500/10 border-rose-500/30 text-rose-800 dark:text-rose-200'
              : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-200'
          }`}>
            {parenMode === 'withoutParens' ? (
              <>
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                <span>
                  {langTab === 'python'
                    ? 'Fungsi TIDAK dijalankan dan layar kosong! sapa_pagi tanpa () hanya menunjuk objek <function sapa_pagi at 0x...>.'
                    : 'Fungsi TIDAK dijalankan! sapaPagi tanpa () hanya merujuk ke objek fungsi ƒ sapaPagi().'}
                </span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                <span>
                  Output: <code className="font-mono font-bold">&quot;Selamat pagi, Mahasiswa!&quot;</code> tercetak sempurna!
                </span>
              </>
            )}
          </div>
        </div>

        {/* Klinik 2: Urutan Definisi vs Pemanggilan */}
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-border space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-black text-amber-700 dark:text-amber-400">
              <AlertCircle className="w-4 h-4" />
              <span>Jebakan #2: Panggil Sebelum Definisi</span>
            </span>
            <div className="flex p-0.5 rounded-lg bg-white dark:bg-slate-950 border border-border text-[11px] font-bold">
              <button
                type="button"
                onClick={() => setOrderMode('callBeforeDef')}
                className={`px-2.5 py-1 rounded cursor-pointer ${
                  orderMode === 'callBeforeDef' ? 'bg-amber-600 text-white' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Panggil Dulu
              </button>
              <button
                type="button"
                onClick={() => setOrderMode('defBeforeCall')}
                className={`px-2.5 py-1 rounded cursor-pointer ${
                  orderMode === 'defBeforeCall' ? 'bg-emerald-600 text-white' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Definisi Dulu
              </button>
            </div>
          </div>

          <pre className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-border font-mono text-xs text-slate-900 dark:text-slate-100 overflow-x-auto">
{orderMode === 'callBeforeDef'
  ? langTab === 'python'
    ? `tampil_info()  # Dipanggil di atas sebelum def!\n\ndef tampil_info():\n    print("Info Kampus")`
    : `tampilInfo();  // Dipanggil di atas sebelum function!\n\nfunction tampilInfo() {\n    console.log("Info Kampus");\n}`
  : langTab === 'python'
  ? `def tampil_info():\n    print("Info Kampus")\n\ntampil_info()  # Urutan aman & portabel`
  : `function tampilInfo() {\n    console.log("Info Kampus");\n}\n\ntampilInfo();  // Rapi & mudah dibaca`}
          </pre>

          <div className={`p-3 rounded-xl border text-xs font-bold flex items-start gap-2 ${
            orderMode === 'callBeforeDef' && langTab === 'python'
              ? 'bg-rose-500/10 border-rose-500/30 text-rose-800 dark:text-rose-200'
              : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-200'
          }`}>
            {orderMode === 'callBeforeDef' ? (
              langTab === 'python' ? (
                <>
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                  <span>
                    <strong>NameError: name &apos;tampil_info&apos; is not defined!</strong> Python membaca dari atas ke bawah: saat panggilan dibaca, definisi di bawah belum dikenal.
                  </span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                  <span>
                    JavaScript mengizinkan hal ini lewat <strong>Function Hoisting</strong> (deklarasi diangkat sebelum eksekusi), tetapi mendefinisikan di atas tetap praktik terbaik!
                  </span>
                </>
              )
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                <span>Aman di Python maupun JavaScript: definisi selalu siap di memori sebelum dipanggil.</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Klinik 3: Definisi Menganggur vs Nama Ganda Menimpa */}
      <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-border space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-black text-purple-800 dark:text-purple-300">
            <Code2 className="w-4 h-4" />
            <span>Jebakan #3: Prosedur Tidak Pernah Dipanggil vs Konflik Nama Ganda</span>
          </span>

          <div className="flex p-1 rounded-xl bg-white dark:bg-slate-950 border border-border text-xs font-bold gap-1">
            <button
              type="button"
              onClick={() => setDuplicateMode('neverCalled')}
              className={`px-3 py-1 rounded-lg cursor-pointer ${
                duplicateMode === 'neverCalled' ? 'bg-purple-600 text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Definisi Tanpa Call
            </button>
            <button
              type="button"
              onClick={() => setDuplicateMode('overwritten')}
              className={`px-3 py-1 rounded-lg cursor-pointer ${
                duplicateMode === 'overwritten' ? 'bg-rose-600 text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Nama Prosedur Kembar
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <pre className="p-3.5 rounded-xl bg-white dark:bg-slate-950 border border-border font-mono text-xs text-slate-900 dark:text-slate-100 overflow-x-auto">
{duplicateMode === 'neverCalled'
  ? langTab === 'python'
    ? `def tampil_menu():\n    print("1. Mulai")\n    print("2. Keluar")\n# Program berakhir tanpa memanggil tampil_menu()`
    : `function tampilMenu() {\n    console.log("1. Mulai");\n    console.log("2. Keluar");\n}\n// Tidak ada pemanggilan tampilMenu();`
  : langTab === 'python'
  ? `def cetak_pesan():\n    print("Versi A")\n\ndef cetak_pesan():  # Nama sama menimpa Versi A!\n    print("Versi B")\n\ncetak_pesan()`
  : `function cetakPesan() { console.log("Versi A"); }\nfunction cetakPesan() { console.log("Versi B"); }\n\ncetakPesan(); // "Versi B" menimpa "Versi A"!`}
          </pre>

          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-slate-800 dark:text-slate-200 font-semibold space-y-2">
            <div className="font-black text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Diagnosis Layar Output:</span>
            </div>
            <p className="leading-relaxed">
              {duplicateMode === 'neverCalled'
                ? 'Layar konsol 100% KOSONG tanpa error! Mendefinisikan sub-program ibarat menulis buku resep—masakan tidak akan pernah tersaji sebelum Anda memanggilnya.'
                : 'Output yang tercetak hanya "Versi B"! Mendefinisikan dua sub-program bernama identik membuat definisi terbaru menimpa definisi sebelumnya.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
