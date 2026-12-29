"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap,
  MousePointerClick,
  BookOpen,
  BookMarked,
  Layers,
  ArrowRight,
  CheckCircle2,
  Cpu,
  RotateCcw,
  SlidersHorizontal
} from 'lucide-react';

type CurtainPhase = 'idle' | 'closing' | 'opening';

export default function ParamAndReturnCurtainDefinition() {
  const [showVisual, setShowVisual] = useState(false);
  const [curtainPhase, setCurtainPhase] = useState<CurtainPhase>('idle');
  const [langTab, setLangTab] = useState<'python' | 'javascript'>('python');

  // State simulasi pabrik fungsi dinamis (Parameter -> Proses Lokal -> Return Value)
  const [inputNama, setInputNama] = useState<'Rani' | 'Bagas' | 'Sinta'>('Rani');
  const [inputBelanja, setInputBelanja] = useState<number>(200000);
  const [animStage, setAnimStage] = useState<'idle' | 'send' | 'compute' | 'return'>('idle');

  const timersRef = useRef<NodeJS.Timeout[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const triggerCurtainToggle = () => {
    if (curtainPhase !== 'idle') return;
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];

    setCurtainPhase('closing');
    const t1 = setTimeout(() => {
      setShowVisual((prev) => !prev);
      setCurtainPhase('opening');
    }, 280);
    const t2 = setTimeout(() => {
      setCurtainPhase('idle');
    }, 820);

    timersRef.current.push(t1, t2);
  };

  const runFactoryPulse = (e: React.MouseEvent) => {
    e.stopPropagation();
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];

    setAnimStage('send');
    const t1 = setTimeout(() => setAnimStage('compute'), 550);
    const t2 = setTimeout(() => setAnimStage('return'), 1150);
    timersRef.current.push(t1, t2);
  };

  const potongan = Math.round(inputBelanja * 0.1);
  const hasilAkhir = inputBelanja - potongan;
  const isCurtainVisible = curtainPhase !== 'idle';

  return (
    <div
      onClick={!showVisual ? triggerCurtainToggle : undefined}
      className={`relative rounded-3xl border-2 border-fuchsia-500/35 dark:border-fuchsia-500/30 bg-card dark:bg-slate-950 shadow-lg dark:shadow-[0_18px_45px_rgba(0,0,0,0.75)] overflow-hidden transition-all ${
        !showVisual ? 'cursor-pointer hover:border-fuchsia-500/70 hover:shadow-xl' : ''
      }`}
    >
      {/* ─── ANIMASI TIRAI PANGGUNG KIRI & KANAN (SPLIT CURTAIN REVEAL) ──────── */}
      <AnimatePresence>
        {isCurtainVisible && (
          <div className="absolute inset-0 z-40 pointer-events-none flex overflow-hidden">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: curtainPhase === 'closing' ? '0%' : '-105%' }}
              transition={{ duration: curtainPhase === 'closing' ? 0.26 : 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="w-1/2 h-full relative bg-gradient-to-r from-fuchsia-800 via-purple-800 to-fuchsia-900 dark:from-fuchsia-950 dark:via-purple-950 dark:to-slate-900 border-r-4 border-amber-400 shadow-2xl flex items-center justify-end pr-4"
            >
              <div className="absolute inset-0 opacity-25 bg-[repeating-linear-gradient(90deg,transparent,transparent_18px,rgba(255,255,255,0.2)_18px,rgba(255,255,255,0.2)_24px)]" />
              <span className="relative z-10 text-[11px] font-mono font-black tracking-widest text-amber-300 uppercase">
                MEMBUKA
              </span>
            </motion.div>

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: curtainPhase === 'closing' ? '0%' : '105%' }}
              transition={{ duration: curtainPhase === 'closing' ? 0.26 : 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="w-1/2 h-full relative bg-gradient-to-l from-fuchsia-800 via-purple-800 to-fuchsia-900 dark:from-fuchsia-950 dark:via-purple-950 dark:to-slate-900 border-l-4 border-amber-400 shadow-2xl flex items-center justify-start pl-4"
            >
              <div className="absolute inset-0 opacity-25 bg-[repeating-linear-gradient(90deg,transparent,transparent_18px,rgba(255,255,255,0.2)_18px,rgba(255,255,255,0.2)_24px)]" />
              <span className="relative z-10 text-[11px] font-mono font-black tracking-widest text-amber-300 uppercase">
                VISUALISASI
              </span>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ─── HEADER BAR DEFINISI / VISUALISASI ───────────────────────────────── */}
      <div className="px-5 md:px-7 py-4 border-b border-border/70 bg-gradient-to-r from-fuchsia-500/10 via-purple-500/5 to-transparent flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-fuchsia-500/15 text-fuchsia-800 dark:text-fuchsia-300 text-xs font-extrabold uppercase tracking-wider border border-fuchsia-500/30">
          <GraduationCap className="w-4 h-4" />
          <span>Definisi Akademis: Parameter, Scope RAM, &amp; Return Value</span>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            triggerCurtainToggle();
          }}
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-xs active:scale-95 ${
            showVisual
              ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/40 hover:bg-amber-500/25'
              : 'bg-fuchsia-600 hover:bg-fuchsia-700 text-white animate-pulse hover:animate-none'
          }`}
        >
          {showVisual ? (
            <>
              <BookOpen className="w-3.5 h-3.5" />
              <span>Tutup Tirai (Kembali ke Definisi)</span>
            </>
          ) : (
            <>
              <MousePointerClick className="w-3.5 h-3.5" />
              <span>Klik untuk Buka Tirai Visualisasi</span>
            </>
          )}
        </button>
      </div>

      {/* ─── KONTEN BERGANTI DI BALIK TIRAI ───────────────────────────────────── */}
      <div className="p-5 md:p-7">
        {!showVisual ? (
          <div className="space-y-5">
            {/* Referensi Literatur Akademis */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-fuchsia-300/70 dark:border-fuchsia-800/70 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-black text-fuchsia-800 dark:text-fuchsia-300">
                    <BookMarked className="w-4 h-4" />
                    <span>Parameter Passing &amp; Call Stack</span>
                  </span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-fuchsia-500/15 text-fuchsia-800 dark:text-fuchsia-300">
                    Deitel &amp; Deitel
                  </span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                  <strong>Paul &amp; Harvey Deitel</strong> (<em>How to Program</em>, Bab Fungsi &amp; <em>Activation Records</em>) merumuskan fungsi dinamis sebagai modul kotak-hitam yang menerima salinan/referensi masukan melalui{' '}
                  <strong>Parameter Formal</strong>, menyimpannya sementara pada <em>Stack Frame</em> lokal terisolasi, lalu mengirim nilai hasil balik ke pemanggil melalui perintah <strong><code className="font-mono">return</code></strong>.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-indigo-300/70 dark:border-indigo-800/70 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-black text-indigo-800 dark:text-indigo-300">
                    <BookMarked className="w-4 h-4" />
                    <span>Positional, Keyword &amp; Default Args</span>
                  </span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-800 dark:text-indigo-300">
                    Eric Matthes &amp; Python Docs
                  </span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                  <strong>Eric Matthes</strong> (<em>Python Crash Course</em>) &amp; dokumentasi resmi bahasa membedakan{' '}
                  <strong>Parameter</strong> (variabel penerima di definisi fungsi) dari <strong>Argumen</strong> (nilai nyata saat pemanggilan) lewat tiga ragam pengiriman: urutan posisi (<em>positional</em>), nama kunci (<em>keyword</em>), dan nilai bawaan (<em>default</em>).
                </p>
              </div>
            </div>

            {/* Sintesis Definisi + Anti-Wrap Keyword Pills */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-fuchsia-50/70 via-white to-indigo-50/60 dark:from-fuchsia-950/30 dark:via-slate-900/80 dark:to-indigo-950/30 border border-fuchsia-200 dark:border-fuchsia-900/60 text-sm md:text-base text-slate-800 dark:text-slate-100 leading-relaxed font-medium">
              Secara akademis, <strong>Fungsi Lanjutan</strong> memadukan gerbang masukan{' '}
              <span className="inline-block whitespace-nowrap px-2 py-0.5 mx-0.5 rounded-lg bg-fuchsia-600/15 text-fuchsia-800 dark:text-fuchsia-200 border border-fuchsia-500/30 font-bold text-xs md:text-sm">
                Parameter Formal
              </span>{' '}
              untuk menerima{' '}
              <span className="inline-block whitespace-nowrap px-2 py-0.5 mx-0.5 rounded-lg bg-indigo-600/15 text-indigo-800 dark:text-indigo-200 border border-indigo-500/30 font-bold text-xs md:text-sm">
                Argumen Aktual
              </span>
              , ruang kerja aman{' '}
              <span className="inline-block whitespace-nowrap px-2 py-0.5 mx-0.5 rounded-lg bg-sky-600/15 text-sky-800 dark:text-sky-200 border border-sky-500/30 font-bold text-xs md:text-sm">
                Scope Lokal RAM
              </span>
              , dan pintu keluaran{' '}
              <span className="inline-block whitespace-nowrap px-2 py-0.5 mx-0.5 rounded-lg bg-emerald-600/15 text-emerald-800 dark:text-emerald-200 border border-emerald-500/30 font-bold text-xs md:text-sm">
                Return Value
              </span>{' '}
              agar hasil olahan dapat disimpan kembali ke variabel pemanggil maupun diteruskan ke fungsi berikutnya.
            </div>

            {/* Komparasi 3 Evolusi Fungsi (Bab 13 -> Bab 14) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <div className="font-black text-slate-800 dark:text-slate-200 flex items-center justify-between">
                  <span>1. Prosedur Kaku (Bab 13)</span>
                  <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800">() -&gt; None</span>
                </div>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  Tidak menerima data dan tidak mengembalikan nilai. Cocok untuk tugas statis seperti <code className="font-mono font-bold">tampil_header()</code>.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/25 border border-indigo-300 dark:border-indigo-800/60 space-y-1.5">
                <div className="font-black text-indigo-900 dark:text-indigo-200 flex items-center justify-between">
                  <span>2. Prosedur Berparameter</span>
                  <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/15 text-indigo-800 dark:text-indigo-300">(x) -&gt; None</span>
                </div>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  Satu fungsi mampu mencetak banyak nama/angka berbeda lewat argumen masukan, misal <code className="font-mono font-bold">cetak_slip(&quot;Rani&quot;, 200000)</code>.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-300 dark:border-emerald-800/60 space-y-1.5">
                <div className="font-black text-emerald-900 dark:text-emerald-200 flex items-center justify-between">
                  <span>3. Fungsi Berparameter + Return</span>
                  <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-800 dark:text-emerald-300">(x) -&gt; hasil</span>
                </div>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  Menerima masukan dinamis lalu <strong>mengembalikan nilai</strong> ke pemanggil untuk dihitung ulang (<code className="font-mono font-bold">bayar = hitung_total(...)</code>).
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-1.5 text-xs font-bold text-fuchsia-700 dark:text-fuchsia-400">
              <span>Klik area definisi ini untuk membuka tirai visualisasi Pabrik Data Parameter &amp; Return</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        ) : (
          /* ══════════════════════════════════════════════════════════════════ */
          /* SISI 2: SIMULATOR PABRIK FUNGSI (PARAMETER IN -> RETURN OUT)       */
          /* ══════════════════════════════════════════════════════════════════ */
          <div className="space-y-5" onClick={(e) => e.stopPropagation()}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-extrabold text-fuchsia-800 dark:text-fuchsia-300">
                <Cpu className="w-4 h-4" />
                <span>Simulasi Pabrik Data: Argumen Masuk &rarr; Proses Lokal &rarr; Return Value Keluar</span>
              </div>

              <div className="flex items-center rounded-xl bg-slate-100 dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-800 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setLangTab('python')}
                  className={`px-3 py-1 rounded-lg cursor-pointer transition-all ${
                    langTab === 'python' ? 'bg-fuchsia-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Python
                </button>
                <button
                  type="button"
                  onClick={() => setLangTab('javascript')}
                  className={`px-3 py-1 rounded-lg cursor-pointer transition-all ${
                    langTab === 'javascript' ? 'bg-amber-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  JavaScript
                </button>
              </div>
            </div>

            {/* Kontrol Pilih Argumen Aktual */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-border flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
                <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-fuchsia-600" />
                  <span>Pilih Argumen Aktual:</span>
                </span>
                <div className="flex gap-1.5">
                  {(['Rani', 'Bagas', 'Sinta'] as const).map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setInputNama(n)}
                      className={`px-2.5 py-1 rounded-lg font-mono text-xs cursor-pointer border ${
                        inputNama === n
                          ? 'bg-indigo-600 text-white border-indigo-500'
                          : 'bg-white dark:bg-slate-950 border-border text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      &quot;{n}&quot;
                    </button>
                  ))}
                </div>
                <div className="flex gap-1.5">
                  {[200000, 500000].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setInputBelanja(val)}
                      className={`px-2.5 py-1 rounded-lg font-mono text-xs cursor-pointer border ${
                        inputBelanja === val
                          ? 'bg-emerald-600 text-white border-emerald-500'
                          : 'bg-white dark:bg-slate-950 border-border text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      Rp{val.toLocaleString('id-ID')}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={runFactoryPulse}
                  className="px-3.5 py-1.5 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Jalankan Alur Parameter &amp; Return</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAnimStage('idle')}
                  className="p-1.5 rounded-xl bg-white dark:bg-slate-950 border border-border text-slate-600 dark:text-slate-300 cursor-pointer"
                  title="Reset visual"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Aliran 3 Tahap: Pemanggil -> Mesin Lokal -> Return Value */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch text-xs font-mono">
              {/* Tahap 1: Argumen Aktual Pemanggil */}
              <div
                className={`p-4 rounded-2xl border-2 transition-all space-y-2 ${
                  animStage === 'send'
                    ? 'border-indigo-500 bg-indigo-500/15 shadow-lg scale-[1.02]'
                    : 'border-indigo-500/30 bg-white dark:bg-slate-900/70'
                }`}
              >
                <div className="text-[10px] font-sans font-black uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                  1. Pemanggil (Argumen Aktual)
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-border font-bold text-slate-900 dark:text-slate-100">
                  {langTab === 'python'
                    ? `bayar = hitung_netto("${inputNama}", ${inputBelanja})`
                    : `let bayar = hitungNetto("${inputNama}", ${inputBelanja});`}
                </div>
                <p className="font-sans text-[11px] text-slate-600 dark:text-slate-400">
                  Nilai nyata <strong>&quot;{inputNama}&quot;</strong> dan <strong>{inputBelanja}</strong> dikirim ke fungsi.
                </p>
              </div>

              {/* Tahap 2: Mesin Fungsi Terisolasi (Parameter Formal) */}
              <div
                className={`p-4 rounded-2xl border-2 transition-all space-y-2 ${
                  animStage === 'compute'
                    ? 'border-fuchsia-500 bg-fuchsia-500/15 shadow-lg scale-[1.02]'
                    : 'border-fuchsia-500/30 bg-white dark:bg-slate-900/70'
                }`}
              >
                <div className="text-[10px] font-sans font-black uppercase tracking-wider text-fuchsia-700 dark:text-fuchsia-300">
                  2. Stack Frame Lokal (Parameter Formal)
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-border space-y-1 text-slate-900 dark:text-slate-100">
                  <div>
                    nama = <span className="text-indigo-700 dark:text-indigo-300 font-bold">&quot;{inputNama}&quot;</span>
                  </div>
                  <div>
                    total = <span className="text-emerald-700 dark:text-emerald-300 font-bold">{inputBelanja}</span>
                  </div>
                  <div>
                    potongan = <span className="text-amber-700 dark:text-amber-300 font-bold">{potongan}</span>
                  </div>
                  <div className="font-black text-fuchsia-700 dark:text-fuchsia-300">
                    return {hasilAkhir}
                  </div>
                </div>
              </div>

              {/* Tahap 3: Nilai Kembalian Ditangkap Pemanggil */}
              <div
                className={`p-4 rounded-2xl border-2 transition-all space-y-2 ${
                  animStage === 'return'
                    ? 'border-emerald-500 bg-emerald-500/15 shadow-lg scale-[1.02]'
                    : 'border-emerald-500/30 bg-white dark:bg-slate-900/70'
                }`}
              >
                <div className="text-[10px] font-sans font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  3. Nilai Balik (Return Value)
                </div>
                <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 font-black text-emerald-800 dark:text-emerald-200 text-sm">
                  bayar = {hasilAkhir}
                </div>
                <p className="font-sans text-[11px] text-slate-600 dark:text-slate-400 flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Bisa langsung dipakai lagi di rumus lain: bayar + ongkir!</span>
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
