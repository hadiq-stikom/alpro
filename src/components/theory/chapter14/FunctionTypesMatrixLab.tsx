'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Grid,
  ArrowRight,
  RotateCw,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  LogIn,
  Cpu,
  Monitor,
  Layers,
} from 'lucide-react';

type Lang = 'python' | 'javascript';
type FnTypeId = 't1' | 't2' | 't3' | 't4';

interface FnTypeSpec {
  id: FnTypeId;
  order: string;
  shortTitle: string;
  fullTitle: string;
  hasParam: boolean;
  hasReturn: boolean;
  signature: string;
  ipoRole: 'OUTPUT' | 'OUTPUT / PROSES MUTASI' | 'INPUT' | 'PROSES';
  ipoColor: string;
  ipoBorder: string;
  ipoDetail: string;
  peran: string;
  caraPanggilPy: string;
  caraPanggilJs: string;
  jebakan: string;
  contohUmumPy: string;
  contohUmumJs: string;
  contohKasirPy: string;
  contohKasirJs: string;
  accentCard: string;
  badgeClass: string;
}

const FUNCTION_TYPES: FnTypeSpec[] = [
  {
    id: 't1',
    order: 'Jenis 1',
    shortTitle: 'Tanpa Param, Tanpa Return',
    fullTitle: 'Tanpa Parameter dan Tanpa Return Value',
    hasParam: false,
    hasReturn: false,
    signature: '()  →  None / undefined',
    ipoRole: 'OUTPUT',
    ipoColor: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/30',
    ipoBorder: 'border-emerald-400/70 dark:border-emerald-700',
    ipoDetail: 'Mengisi tahap OUTPUT statis: langsung menampilkan teks/garis yang selalu sama tanpa masukan dari pemanggil.',
    peran: 'Prosedur statis / pembantu tampilan tetap (banner, pembatas baris, menu aplikasi yang isinya tidak berubah).',
    caraPanggilPy: 'cetak_header()          # Berdiri sendiri',
    caraPanggilJs: 'cetakHeader();          // Berdiri sendiri',
    jebakan: 'Jangan ditampung ke variabel (x = cetak_header()), karena nilainya pasti None / undefined.',
    contohUmumPy: `def garis():\n    print("--------")\n\ngaris()`,
    contohUmumJs: `function garis() {\n    console.log("--------");\n}\ngaris();`,
    contohKasirPy: `def cetak_header_kasir():\n    print("=== STRUK TOKO ===")\n\ncetak_header_kasir()`,
    contohKasirJs: `function cetakHeaderKasir() {\n    console.log("=== STRUK TOKO ===");\n}\ncetakHeaderKasir();`,
    accentCard: 'border-slate-300 dark:border-slate-700 hover:border-emerald-500/60',
    badgeClass: 'bg-slate-200 text-slate-900 dark:bg-slate-800 dark:text-slate-100',
  },
  {
    id: 't2',
    order: 'Jenis 2',
    shortTitle: 'Dengan Param, Tanpa Return',
    fullTitle: 'Dengan Parameter dan Tanpa Return Value',
    hasParam: true,
    hasReturn: false,
    signature: '(input)  →  None / undefined',
    ipoRole: 'OUTPUT / PROSES MUTASI',
    ipoColor: 'bg-amber-500/15 text-amber-900 dark:text-amber-300 border-amber-500/35',
    ipoBorder: 'border-amber-400/70 dark:border-amber-700',
    ipoDetail: 'Dominan di tahap OUTPUT dinamis (mencetak data berbeda sesuai parameter), atau PROSES mutasi bila mengubah isi list/dict secara langsung.',
    peran: 'Prosedur aksi dinamis: menampilkan laporan/struk terformat, mencatat log, atau menambah item ke koleksi.',
    caraPanggilPy: 'sapa("Budi")            # Berdiri sendiri',
    caraPanggilJs: 'sapa("Budi");           // Berdiri sendiri',
    jebakan: 'Menulis hasil = sapa("Budi") lalu memakainya berhitung akan menghasilkan None / undefined.',
    contohUmumPy: `def sapa(nama):\n    print("Halo,", nama)\n\nsapa("Budi")`,
    contohUmumJs: `function sapa(nama) {\n    console.log("Halo,", nama);\n}\nsapa("Budi");`,
    contohKasirPy: `def tambah_barang(keranjang, nama, harga, qty=1):\n    keranjang.append({"nama": nama, "harga": harga, "qty": qty})\n# atau: cetak_struk(keranjang, 10)`,
    contohKasirJs: `function tambahBarang(keranjang, nama, harga, qty = 1) {\n    keranjang.push({ nama, harga, qty });\n}\n// atau: cetakStruk(keranjang, 10);`,
    accentCard: 'border-amber-300 dark:border-amber-800 hover:border-amber-500',
    badgeClass: 'bg-amber-100 text-amber-900 dark:bg-amber-900/60 dark:text-amber-200',
  },
  {
    id: 't3',
    order: 'Jenis 3',
    shortTitle: 'Tanpa Param, Dengan Return',
    fullTitle: 'Tanpa Parameter dan Dengan Return Value',
    hasParam: false,
    hasReturn: true,
    signature: '()  →  return nilai',
    ipoRole: 'INPUT',
    ipoColor: 'bg-blue-500/15 text-blue-800 dark:text-blue-300 border-blue-500/35',
    ipoBorder: 'border-blue-400/70 dark:border-blue-700',
    ipoDetail: 'Mengisi tahap INPUT / sumber data: menyediakan nilai konstanta, konfigurasi, waktu sistem, atau pembacaan input pengguna untuk diolah bagian lain.',
    peran: 'Penyedia nilai (*getter*/generator): membungkus asal data agar pemanggil tinggal menerima nilainya.',
    caraPanggilPy: 'nilai_pi = pi()         # Wajib ditampung!',
    caraPanggilJs: 'const nilaiPi = pi();   // Wajib ditampung!',
    jebakan: 'Memanggil pi() sendirian tanpa variabel penampung atau ekspresi membuat nilai kembalian hilang sia-sia.',
    contohUmumPy: `def pi():\n    return 3.14\n\nbatas = pi() * 2`,
    contohUmumJs: `function pi() {\n    return 3.14;\n}\nconst batas = pi() * 2;`,
    contohKasirPy: `def ambil_min_diskon():\n    return 100000\n\nsyarat = ambil_min_diskon()`,
    contohKasirJs: `function ambilMinDiskon() {\n    return 100000;\n}\nconst syarat = ambilMinDiskon();`,
    accentCard: 'border-blue-300 dark:border-blue-800 hover:border-blue-500',
    badgeClass: 'bg-blue-100 text-blue-900 dark:bg-blue-900/60 dark:text-blue-200',
  },
  {
    id: 't4',
    order: 'Jenis 4',
    shortTitle: 'Dengan Param, Dengan Return',
    fullTitle: 'Dengan Parameter dan Dengan Return Value',
    hasParam: true,
    hasReturn: true,
    signature: '(input)  →  return nilai',
    ipoRole: 'PROSES',
    ipoColor: 'bg-purple-500/15 text-purple-800 dark:text-purple-300 border-purple-500/35',
    ipoBorder: 'border-purple-400/70 dark:border-purple-700',
    ipoDetail: 'Inti tahap PROSES komputasi: menerima bahan lewat parameter, mengolah rumus/logika secara bersih, lalu mengembalikan hasilnya.',
    peran: 'Mesin pengolah murni (*pure function*): paling fleksibel, mudah diuji, dan dapat dirangkai (*nested call*).',
    caraPanggilPy: 'hasil = luas(5)         # Ditampung / dirangkai',
    caraPanggilJs: 'const hasil = luas(5);  // Ditampung / dirangkai',
    jebakan: 'Memanggil luas(5) tanpa menyimpan nilai baliknya (atau lupa memakai return di dalam fungsi).',
    contohUmumPy: `def luas(s):\n    return s * s\n\nhasil = luas(5)  # 25`,
    contohUmumJs: `function luas(s) {\n    return s * s;\n}\nconst hasil = luas(5); // 25`,
    contohKasirPy: `def hitung_subtotal(item):\n    return item["harga"] * item["qty"]\n# total = hitung_total_belanja(keranjang)`,
    contohKasirJs: `function hitungSubtotal(item) {\n    return item.harga * item.qty;\n}\n// const total = hitungTotalBelanja(keranjang);`,
    accentCard: 'border-purple-300 dark:border-purple-800 hover:border-purple-500',
    badgeClass: 'bg-purple-100 text-purple-900 dark:bg-purple-900/60 dark:text-purple-200',
  },
];

export default function FunctionTypesMatrixLab() {
  const [lang, setLang] = useState<Lang>('python');
  const [selectedId, setSelectedId] = useState<FnTypeId>('t4');
  const [flipped, setFlipped] = useState<Record<FnTypeId, boolean>>({
    t1: false,
    t2: false,
    t3: false,
    t4: false,
  });

  const active = FUNCTION_TYPES.find((item) => item.id === selectedId) || FUNCTION_TYPES[3];

  const toggleFlip = (id: FnTypeId) => {
    setFlipped((prev) => ({ ...prev, [id]: !prev[id] }));
    setSelectedId(id);
  };

  return (
    <div className="space-y-6">
      {/* Header & Switcher Bahasa */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-violet-200 dark:border-violet-900/60 bg-slate-50/80 dark:bg-slate-900/80 p-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-violet-100 dark:bg-violet-950/80 text-violet-700 dark:text-violet-300">
            <Grid className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-slate-100">
              Klasifikasi 4 Jenis Function &amp; Posisinya pada Pola I-P-O (Input &ndash; Proses &ndash; Output)
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Kombinasi ada/tidaknya Parameter &times; Return Value menentukan peran function dalam alur program.
            </p>
          </div>
        </div>

        <div className="flex items-center rounded-xl bg-white dark:bg-slate-950 p-1 border border-slate-200 dark:border-slate-800 text-xs font-bold">
          <button
            type="button"
            onClick={() => setLang('python')}
            className={`px-3 py-1.5 rounded-lg cursor-pointer transition-all ${
              lang === 'python' ? 'bg-violet-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Python
          </button>
          <button
            type="button"
            onClick={() => setLang('javascript')}
            className={`px-3 py-1.5 rounded-lg cursor-pointer transition-all ${
              lang === 'javascript' ? 'bg-amber-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            JavaScript
          </button>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* 1. PETA VISUAL ALUR INPUT -> PROSES -> OUTPUT (I-P-O PIPELINE)          */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-violet-600 dark:text-violet-400" />
            <span>Peta Posisi Masing-Masing Jenis Function pada Alur Input &rarr; Proses &rarr; Output</span>
          </div>
          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            Klik kotak jenis function untuk inspeksi detail
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
          {/* KOLOM INPUT */}
          <div className="rounded-2xl border-2 border-blue-300 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-950/25 p-4 flex flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase text-blue-800 dark:text-blue-300">
                  <LogIn className="w-4 h-4" />
                  <span>INPUT (Sumber Data)</span>
                </span>
                <ArrowRight className="w-4 h-4 text-blue-500 hidden lg:block" />
              </div>
              <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed">
                Menyediakan nilai awal, konstanta, konfigurasi, atau input pengguna untuk dikirim ke tahap berikutnya.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSelectedId('t3')}
              className={`w-full text-left p-3 rounded-xl border-2 bg-white dark:bg-slate-950 cursor-pointer transition-all ${
                selectedId === 't3'
                  ? 'border-blue-600 ring-2 ring-blue-400/30 shadow-sm'
                  : 'border-blue-200 dark:border-blue-800 hover:border-blue-400'
              }`}
            >
              <div className="text-[10px] font-black uppercase text-blue-700 dark:text-blue-300">
                Jenis 3 &bull; Tanpa Param, Dengan Return
              </div>
              <div className="font-mono text-xs font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                () &rarr; return nilai
              </div>
              <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
                Contoh: <code className="font-mono font-bold">pi()</code>, <code className="font-mono font-bold">ambil_min_diskon()</code>
              </div>
            </button>
          </div>

          {/* KOLOM PROSES */}
          <div className="rounded-2xl border-2 border-purple-300 dark:border-purple-800 bg-purple-50/50 dark:bg-purple-950/25 p-4 flex flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase text-purple-800 dark:text-purple-300">
                  <Cpu className="w-4 h-4" />
                  <span>PROSES (Pengolahan Data)</span>
                </span>
                <ArrowRight className="w-4 h-4 text-purple-500 hidden lg:block" />
              </div>
              <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed">
                Mengolah masukan menjadi hasil baru (murni), atau mengubah isi koleksi <em>list/dict</em> secara langsung.
              </p>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setSelectedId('t4')}
                className={`w-full text-left p-3 rounded-xl border-2 bg-white dark:bg-slate-950 cursor-pointer transition-all ${
                  selectedId === 't4'
                    ? 'border-purple-600 ring-2 ring-purple-400/30 shadow-sm'
                    : 'border-purple-200 dark:border-purple-800 hover:border-purple-400'
                }`}
              >
                <div className="text-[10px] font-black uppercase text-purple-700 dark:text-purple-300 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>Jenis 4 (Utama) &bull; Param + Return</span>
                </div>
                <div className="font-mono text-xs font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                  (input) &rarr; return hasil
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
                  Contoh: <code className="font-mono font-bold">luas(s)</code>, <code className="font-mono font-bold">hitung_subtotal(item)</code>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedId('t2')}
                className={`w-full text-left px-3 py-2 rounded-xl border bg-amber-50/70 dark:bg-amber-950/30 cursor-pointer transition-all text-[11px] ${
                  selectedId === 't2'
                    ? 'border-amber-600 ring-2 ring-amber-400/30'
                    : 'border-amber-300 dark:border-amber-800 hover:border-amber-500'
                }`}
              >
                <span className="font-bold text-amber-900 dark:text-amber-300">Catatan Jenis 2 (Mutasi):</span>{' '}
                <span className="text-slate-700 dark:text-slate-300">
                  <code className="font-mono font-bold">tambah_barang(keranjang, ...)</code> mengubah list di tempat tanpa return.
                </span>
              </button>
            </div>
          </div>

          {/* KOLOM OUTPUT */}
          <div className="rounded-2xl border-2 border-emerald-300 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/25 p-4 flex flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase text-emerald-800 dark:text-emerald-300">
                <Monitor className="w-4 h-4" />
                <span>OUTPUT (Penampilan Hasil)</span>
              </span>
              <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed">
                Menampilkan informasi ke layar/pengguna tanpa mengembalikan nilai untuk perhitungan lanjutan.
              </p>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setSelectedId('t1')}
                className={`w-full text-left p-2.5 rounded-xl border-2 bg-white dark:bg-slate-950 cursor-pointer transition-all ${
                  selectedId === 't1'
                    ? 'border-emerald-600 ring-2 ring-emerald-400/30 shadow-sm'
                    : 'border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                }`}
              >
                <div className="text-[10px] font-black uppercase text-slate-700 dark:text-slate-300">
                  Jenis 1 (Statis) &bull; Tanpa Param, Tanpa Return
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                  Contoh: <code className="font-mono font-bold">garis()</code>, <code className="font-mono font-bold">cetak_header_kasir()</code>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedId('t2')}
                className={`w-full text-left p-2.5 rounded-xl border-2 bg-white dark:bg-slate-950 cursor-pointer transition-all ${
                  selectedId === 't2'
                    ? 'border-amber-600 ring-2 ring-amber-400/30 shadow-sm'
                    : 'border-amber-200 dark:border-amber-800 hover:border-amber-400'
                }`}
              >
                <div className="text-[10px] font-black uppercase text-amber-800 dark:text-amber-300">
                  Jenis 2 (Dinamis) &bull; Param, Tanpa Return
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                  Contoh: <code className="font-mono font-bold">sapa(nama)</code>, <code className="font-mono font-bold">cetak_struk(keranjang)</code>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* 2. 4 KARTU FLIP 2D (STRICT 1.2x ZOOM & ZERO 3D BLUR)                    */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <div className="space-y-3 overflow-visible">
        <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
          <span className="font-bold">Arahkan kursor (zoom 1.2&times;) atau klik kartu untuk membalik dan melihat contoh kode &amp; jebakan:</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 overflow-visible py-2">
          {FUNCTION_TYPES.map((item) => {
            const isBack = flipped[item.id];
            return (
              <div
                key={item.id}
                onClick={() => toggleFlip(item.id)}
                className={`relative z-0 hover:z-50 min-h-[255px] h-[265px] cursor-pointer rounded-2xl border-2 bg-white dark:bg-slate-950 p-4 flex flex-col justify-between shadow-sm hover:scale-[1.2] hover:-translate-y-2 hover:shadow-2xl dark:hover:shadow-[0_25px_60px_rgba(0,0,0,0.85)] transition-transform duration-300 ease-out origin-center ${item.accentCard}`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {!isBack ? (
                    <motion.div
                      key="front"
                      initial={{ opacity: 0, rotateY: -90 }}
                      animate={{ opacity: 1, rotateY: 0 }}
                      exit={{ opacity: 0, rotateY: 90 }}
                      transition={{ duration: 0.18 }}
                      className="flex flex-col justify-between h-full gap-2"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-1">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${item.badgeClass}`}>
                            {item.order}
                          </span>
                          <span className={`px-2 py-0.5 rounded-md border text-[10px] font-black ${item.ipoColor}`}>
                            {item.ipoRole}
                          </span>
                        </div>

                        <h4 className="font-extrabold text-sm text-slate-950 dark:text-white leading-snug">
                          {item.fullTitle}
                        </h4>

                        <div className="font-mono text-[11px] font-bold px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200">
                          {item.signature}
                        </div>

                        <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed line-clamp-3 font-medium">
                          {item.peran}
                        </p>
                      </div>

                      <div className="flex items-center justify-between text-[10px] font-bold text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200/80 dark:border-slate-800">
                        <span>Klik lihat contoh</span>
                        <RotateCw className="w-3.5 h-3.5" />
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="back"
                      initial={{ opacity: 0, rotateY: 90 }}
                      animate={{ opacity: 1, rotateY: 0 }}
                      exit={{ opacity: 0, rotateY: -90 }}
                      transition={{ duration: 0.18 }}
                      className="flex flex-col justify-between h-full gap-2"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[10px] font-black uppercase text-violet-700 dark:text-violet-300">
                            {item.order} &bull; {lang === 'python' ? 'Python' : 'JS'}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[9.5px] font-black border ${item.ipoColor}`}>
                            {item.ipoRole}
                          </span>
                        </div>

                        <pre className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-[10px] text-slate-900 dark:text-slate-100 overflow-x-auto leading-snug whitespace-pre">
                          {lang === 'python' ? item.contohUmumPy : item.contohUmumJs}
                        </pre>

                        <p className="text-[10.5px] text-slate-700 dark:text-slate-300 leading-snug line-clamp-3 font-semibold">
                          {item.jebakan}
                        </p>
                      </div>

                      <div className="flex items-center justify-between text-[10px] font-bold text-violet-700 dark:text-violet-400 pt-2 border-t border-slate-200/80 dark:border-slate-800">
                        <span>Kembali ke ringkasan</span>
                        <RotateCcw className="w-3.5 h-3.5" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* 3. INSPEKTOR DETAIL + KAITAN KE APLIKASI KASIR SEDERHANA                */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${active.id}-${lang}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.16 }}
          className={`rounded-2xl border-2 p-4 sm:p-5 bg-slate-50/70 dark:bg-slate-900/70 space-y-4 ${active.ipoBorder}`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-black uppercase text-slate-500 dark:text-slate-400">
                Inspeksi Mendalam &bull; {active.order}
              </span>
              <h4 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                {active.fullTitle}
              </h4>
            </div>
            <span className={`px-3 py-1 rounded-full border text-xs font-black ${active.ipoColor}`}>
              Posisi I-P-O: {active.ipoRole}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
            {active.ipoDetail}
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-6 p-3.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="text-[11px] font-black uppercase text-slate-500 dark:text-slate-400">
                Contoh Posisi pada Aplikasi Kasir ({lang === 'python' ? 'Python' : 'JavaScript'})
              </div>
              <pre className="font-mono text-xs text-slate-900 dark:text-slate-100 overflow-x-auto whitespace-pre leading-relaxed">
                {lang === 'python' ? active.contohKasirPy : active.contohKasirJs}
              </pre>
            </div>

            <div className="lg:col-span-6 space-y-2.5 text-xs">
              <div className="p-3 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-800 space-y-1">
                <div className="font-bold text-emerald-900 dark:text-emerald-200 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Cara Memanggil yang Benar</span>
                </div>
                <code className="block font-mono font-bold text-slate-900 dark:text-slate-100">
                  {lang === 'python' ? active.caraPanggilPy : active.caraPanggilJs}
                </code>
              </div>

              <div className="p-3 rounded-xl bg-rose-50/80 dark:bg-rose-950/30 border border-rose-300 dark:border-rose-800 flex items-start gap-2 text-rose-950 dark:text-rose-200">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Kesalahan Umum:</strong> {active.jebakan}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* 4. TABEL RINGKASAN LENGKAP (MATRIKS 2x2 + POSISI I-P-O)                 */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="bg-slate-900 text-white">
              <th className="p-3 font-bold">Jenis Function</th>
              <th className="p-3 font-bold">Posisi I-P-O</th>
              <th className="p-3 font-bold">Alur Data</th>
              <th className="p-3 font-bold">Peran &amp; Kegunaan Utama</th>
              <th className="p-3 font-bold">Cara Panggil</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-950">
            {FUNCTION_TYPES.map((t) => (
              <tr
                key={t.id}
                onClick={() => setSelectedId(t.id)}
                className={`cursor-pointer transition-colors ${
                  selectedId === t.id
                    ? 'bg-violet-50/70 dark:bg-violet-950/30'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-900/60'
                }`}
              >
                <td className="p-3 font-bold text-slate-900 dark:text-slate-100 whitespace-nowrap">
                  {t.order}: {t.shortTitle}
                </td>
                <td className="p-3">
                  <span className={`inline-block whitespace-nowrap px-2 py-0.5 rounded border text-[11px] font-black ${t.ipoColor}`}>
                    {t.ipoRole}
                  </span>
                </td>
                <td className="p-3 font-mono text-xs text-slate-800 dark:text-slate-200 whitespace-nowrap">
                  {t.signature}
                </td>
                <td className="p-3 text-slate-700 dark:text-slate-300 text-xs leading-relaxed">
                  {t.peran}
                </td>
                <td className="p-3 font-mono text-xs text-emerald-700 dark:text-emerald-400 font-bold whitespace-nowrap">
                  {t.hasReturn ? (t.hasParam ? 'y = fn(x)' : 'x = fn()') : t.hasParam ? 'fn(x)' : 'fn()'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
