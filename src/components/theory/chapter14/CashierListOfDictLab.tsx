'use client';

import React, { useState } from 'react';
import {
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  RotateCcw,
  Copy,
  Check,
  Receipt,
  Database,
  Code2,
  ArrowRight,
  Play,
  StepForward,
  Sparkles,
  Layers,
} from 'lucide-react';

type Lang = 'python' | 'javascript';

interface CartItem {
  id: number;
  nama: string;
  harga: number;
  qty: number;
}

const DEFAULT_CART: CartItem[] = [
  { id: 1, nama: 'Buku Alpro', harga: 50000, qty: 2 },
  { id: 2, nama: 'Pulpen Gel', harga: 10000, qty: 3 },
  { id: 3, nama: 'Map Plastik', harga: 15000, qty: 1 },
];

const QUICK_ADD_OPTIONS = [
  { nama: 'Flashdisk 32GB', harga: 65000, qty: 1 },
  { nama: 'Sticky Notes', harga: 12000, qty: 2 },
  { nama: 'Kertas HVS A4', harga: 55000, qty: 1 },
];

const MIN_DISCOUNT_TOTAL = 100000;

function formatRupiah(amount: number): string {
  return `Rp${Math.round(amount).toLocaleString('id-ID')}`;
}

export default function CashierListOfDictLab() {
  const [lang, setLang] = useState<Lang>('python');
  const [cart, setCart] = useState<CartItem[]>(DEFAULT_CART);
  const [discountPercent, setDiscountPercent] = useState<number>(10);
  const [newNama, setNewNama] = useState<string>('');
  const [newHarga, setNewHarga] = useState<string>('');
  const [newQty, setNewQty] = useState<string>('1');
  const [copied, setCopied] = useState<boolean>(false);
  const [traceIdx, setTraceIdx] = useState<number>(0);

  // Kalkulasi nyata mengikuti alur modular kasir
  const getSubtotal = (item: CartItem) => item.harga * item.qty;
  const totalBelanja = cart.reduce((acc, item) => acc + getSubtotal(item), 0);
  const eligibleDiscount = totalBelanja >= MIN_DISCOUNT_TOTAL;
  const potongan = eligibleDiscount ? (totalBelanja * discountPercent) / 100 : 0;
  const totalBayar = totalBelanja - potongan;

  // Langkah penelusuran dinamis mengikuti isi keranjang saat ini
  const traceSteps: { title: string; fnCall: string; result: string; desc: string }[] = [
    {
      title: '1. Siapkan keranjang (List of Dictionary)',
      fnCall: `len(keranjang) = ${cart.length} item`,
      result: `${cart.length} dict di RAM`,
      desc: 'Setiap barang direpresentasikan sebagai satu dictionary {nama, harga, qty} di dalam list keranjang.',
    },
    ...cart.map((item, idx) => ({
      title: `${idx + 2}. Loop item[${idx}] -> hitung_subtotal()`,
      fnCall:
        lang === 'python'
          ? `hitung_subtotal(keranjang[${idx}])`
          : `hitungSubtotal(keranjang[${idx}])`,
      result: formatRupiah(getSubtotal(item)),
      desc: `Mengirim dictionary "${item.nama}" ke parameter item: ${formatRupiah(item.harga)} × ${item.qty} = ${formatRupiah(getSubtotal(item))}.`,
    })),
    {
      title: `${cart.length + 2}. Return hitung_total_belanja()`,
      fnCall:
        lang === 'python'
          ? 'total = hitung_total_belanja(keranjang)'
          : 'const total = hitungTotalBelanja(keranjang);',
      result: formatRupiah(totalBelanja),
      desc: `Seluruh subtotal dijumlahkan ke variabel akumulator total, lalu dikembalikan dengan 1 pernyataan return di akhir.`,
    },
    {
      title: `${cart.length + 3}. Return hitung_diskon_dan_akhir()`,
      fnCall:
        lang === 'python'
          ? `potongan, akhir = hitung_bayar_akhir(${totalBelanja}, ${discountPercent})`
          : `const [potongan, akhir] = hitungBayarAkhir(${totalBelanja}, ${discountPercent});`,
      result: `Potongan ${formatRupiah(potongan)} | Akhir ${formatRupiah(totalBayar)}`,
      desc: eligibleDiscount
        ? `Karena total ${formatRupiah(totalBelanja)} >= Rp100.000, berlaku diskon ${discountPercent}%. Dua nilai dikembalikan sekaligus (tuple/array).`
        : `Karena total ${formatRupiah(totalBelanja)} < Rp100.000, potongan bernilai Rp0 dan total bayar sama dengan total belanja.`,
    },
  ];

  const safeTraceIdx = Math.min(traceIdx, traceSteps.length - 1);
  const currentTrace = traceSteps[safeTraceIdx];

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanNama = newNama.trim();
    const parsedHarga = Number(newHarga);
    const parsedQty = newQty.trim() === '' ? 1 : Number(newQty);
    if (!cleanNama || !Number.isFinite(parsedHarga) || parsedHarga <= 0 || !Number.isFinite(parsedQty) || parsedQty <= 0) {
      return;
    }
    const nextId = cart.length > 0 ? Math.max(...cart.map((c) => c.id)) + 1 : 1;
    setCart((prev) => [...prev, { id: nextId, nama: cleanNama, harga: Math.round(parsedHarga), qty: Math.round(parsedQty) }]);
    setNewNama('');
    setNewHarga('');
    setNewQty('1');
    setTraceIdx(0);
  };

  const handleQuickAdd = (preset: { nama: string; harga: number; qty: number }) => {
    const nextId = cart.length > 0 ? Math.max(...cart.map((c) => c.id)) + 1 : 1;
    setCart((prev) => [...prev, { id: nextId, ...preset }]);
    setTraceIdx(0);
  };

  const handleUpdateQty = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
    setTraceIdx(0);
  };

  const handleRemove = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    setTraceIdx(0);
  };

  const handleReset = () => {
    setCart(DEFAULT_CART);
    setDiscountPercent(10);
    setTraceIdx(0);
  };

  const buildCartLiteral = (): string => {
    if (cart.length === 0) return '[]';
    if (lang === 'python') {
      return cart
        .map(
          (item) =>
            `    tambah_barang(keranjang, ${JSON.stringify(item.nama)}, ${item.harga}${item.qty === 1 ? '' : `, ${item.qty}`})`
        )
        .join('\n');
    }
    return cart
      .map(
        (item) =>
          `tambahBarang(keranjang, ${JSON.stringify(item.nama)}, ${item.harga}${item.qty === 1 ? '' : `, ${item.qty}`});`
      )
      .join('\n');
  };

  const getRawCode = (): string => {
    const callsBlock = buildCartLiteral();
    if (lang === 'python') {
      return `# 1. Tambah barang (mutasi list of dict + default qty=1)
def tambah_barang(keranjang, nama, harga, qty=1):
    item = {"nama": nama, "harga": harga, "qty": qty}
    keranjang.append(item)

# 2. Hitung subtotal satu barang (Pure Function)
def hitung_subtotal(item):
    return item["harga"] * item["qty"]

# 3. Hitung total belanja (loop list of dict + nested call)
def hitung_total_belanja(keranjang):
    total = 0
    for item in keranjang:
        total = total + hitung_subtotal(item)
    return total

# 4. Hitung diskon & total akhir (SESE + multi-return tuple)
def hitung_bayar_akhir(total, persen_diskon=10):
    if total >= 100000:
        potongan = total * (persen_diskon / 100)
    else:
        potongan = 0
    total_akhir = total - potongan
    return potongan, total_akhir

# 5. Cetak struk kasir lengkap (gabungan semua function)
def cetak_struk(keranjang, persen_diskon=10):
    print("=== STRUK KASIR SEDERHANA ===")
    for item in keranjang:
        subtotal = hitung_subtotal(item)
        print(item["nama"], "x", item["qty"], "=", subtotal)
    total = hitung_total_belanja(keranjang)
    potongan, akhir = hitung_bayar_akhir(total, persen_diskon)
    print("-----------------------------")
    print("Total Belanja :", total)
    print("Diskon        :", potongan)
    print("Total Bayar   :", akhir)

# Program Utama
keranjang = []
${callsBlock ? callsBlock.replace(/^    /gm, '') : '# (keranjang masih kosong)'}
cetak_struk(keranjang, ${discountPercent})`;
    }

    return `// 1. Tambah barang (mutasi array of object + default qty = 1)
function tambahBarang(keranjang, nama, harga, qty = 1) {
    const item = { nama: nama, harga: harga, qty: qty };
    keranjang.push(item);
}

// 2. Hitung subtotal satu barang (Pure Function)
function hitungSubtotal(item) {
    return item.harga * item.qty;
}

// 3. Hitung total belanja (loop array of object + nested call)
function hitungTotalBelanja(keranjang) {
    let total = 0;
    for (const item of keranjang) {
        total = total + hitungSubtotal(item);
    }
    return total;
}

// 4. Hitung diskon & total akhir (SESE + multi-return array)
function hitungBayarAkhir(total, persenDiskon = 10) {
    let potongan = 0;
    if (total >= 100000) {
        potongan = total * (persenDiskon / 100);
    } else {
        potongan = 0;
    }
    const totalAkhir = total - potongan;
    return [potongan, totalAkhir];
}

// 5. Cetak struk kasir lengkap (gabungan semua function)
function cetakStruk(keranjang, persenDiskon = 10) {
    console.log("=== STRUK KASIR SEDERHANA ===");
    for (const item of keranjang) {
        const subtotal = hitungSubtotal(item);
        console.log(item.nama, "x", item.qty, "=", subtotal);
    }
    const total = hitungTotalBelanja(keranjang);
    const [potongan, akhir] = hitungBayarAkhir(total, persenDiskon);
    console.log("-----------------------------");
    console.log("Total Belanja :", total);
    console.log("Diskon        :", potongan);
    console.log("Total Bayar   :", akhir);
}

// Program Utama
const keranjang = [];
${callsBlock || '// (keranjang masih kosong)'}
cetakStruk(keranjang, ${discountPercent});`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getRawCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const renderCartStateCode = (): string => {
    if (cart.length === 0) return 'keranjang = []';
    if (lang === 'python') {
      return `keranjang = [\n${cart
        .map((i) => `    {"nama": ${JSON.stringify(i.nama)}, "harga": ${i.harga}, "qty": ${i.qty}}`)
        .join(',\n')}\n]`;
    }
    return `const keranjang = [\n${cart
      .map((i) => `    { nama: ${JSON.stringify(i.nama)}, harga: ${i.harga}, qty: ${i.qty} }`)
      .join(',\n')}\n];`;
  };

  const rawCode = getRawCode();

  return (
    <div className="space-y-6">
      {/* Header & Bilingual Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-slate-50/80 dark:bg-slate-900/80 p-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300">
            <ShoppingCart className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-slate-100">
              Implementasi Lengkap: Aplikasi Kasir Sederhana (Function + List of Dictionary)
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Menggabungkan seluruh konsep Bab 14 (Parameter Default, Mutasi Referensi, Return Value, Multi-Return, Nested Call &amp; SESE) dalam satu program nyata.
            </p>
          </div>
        </div>

        <div className="flex items-center rounded-xl bg-white dark:bg-slate-950 p-1 border border-slate-200 dark:border-slate-800 text-xs font-bold">
          <button
            type="button"
            onClick={() => setLang('python')}
            className={`px-3 py-1.5 rounded-lg cursor-pointer transition-all ${
              lang === 'python' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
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

      {/* Peta 5 Function Modular */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4 space-y-3">
        <div className="text-xs font-black uppercase tracking-wider text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
          <Layers className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          <span>Arsitektur 5 Function yang Bekerja Sama pada List of Dictionary</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2.5 text-xs">
          {[
            {
              step: '1',
              fn: lang === 'python' ? 'tambah_barang(...)' : 'tambahBarang(...)',
              tag: 'Default qty=1 + Mutasi',
              desc: 'Menambah dict baru ke keranjang.',
              color: 'border-indigo-300 dark:border-indigo-800 bg-indigo-50/70 dark:bg-indigo-950/30 text-indigo-900 dark:text-indigo-200',
            },
            {
              step: '2',
              fn: lang === 'python' ? 'hitung_subtotal(item)' : 'hitungSubtotal(item)',
              tag: 'Pure Function (Return)',
              desc: 'harga × qty untuk 1 dict barang.',
              color: 'border-sky-300 dark:border-sky-800 bg-sky-50/70 dark:bg-sky-950/30 text-sky-900 dark:text-sky-200',
            },
            {
              step: '3',
              fn: lang === 'python' ? 'hitung_total_belanja()' : 'hitungTotalBelanja()',
              tag: 'Loop + Nested Call',
              desc: 'Menjumlahkan semua subtotal.',
              color: 'border-teal-300 dark:border-teal-800 bg-teal-50/70 dark:bg-teal-950/30 text-teal-900 dark:text-teal-200',
            },
            {
              step: '4',
              fn: lang === 'python' ? 'hitung_bayar_akhir()' : 'hitungBayarAkhir()',
              tag: 'SESE + Multi-Return',
              desc: 'Diskon jika ≥ Rp100.000.',
              color: 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200',
            },
            {
              step: '5',
              fn: lang === 'python' ? 'cetak_struk()' : 'cetakStruk()',
              tag: 'Prosedur Output',
              desc: 'Menampilkan struk akhir.',
              color: 'border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200',
            },
          ].map((box, i) => (
            <div key={box.step} className={`relative rounded-xl border p-3 space-y-1 ${box.color}`}>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase px-1.5 py-0.5 rounded bg-white/80 dark:bg-slate-950/80">
                  Fn {box.step}
                </span>
                {i < 4 && <ArrowRight className="w-3.5 h-3.5 opacity-60 hidden md:block" />}
              </div>
              <div className="font-mono font-bold text-[11px] truncate" title={box.fn}>
                {box.fn}
              </div>
              <div className="text-[10px] font-bold opacity-85">{box.tag}</div>
              <p className="text-[11px] opacity-90 leading-snug">{box.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* SIMULATOR KASIR INTERAKTIF */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Kiri: Kontrol Tambah Barang & Daftar Item */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4 sm:p-5 space-y-4 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="font-extrabold text-sm text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <ShoppingCart className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Simulasi Input Kasir</span>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Keranjang</span>
            </button>
          </div>

          {/* Form Tambah Barang -> memanggil tambah_barang() */}
          <form onSubmit={handleAddItem} className="grid grid-cols-12 gap-2">
            <input
              type="text"
              value={newNama}
              onChange={(e) => setNewNama(e.target.value)}
              placeholder="Nama barang..."
              className="col-span-5 px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
            />
            <input
              type="number"
              min={100}
              value={newHarga}
              onChange={(e) => setNewHarga(e.target.value)}
              placeholder="Harga"
              className="col-span-3 px-2.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
            />
            <input
              type="number"
              min={1}
              value={newQty}
              onChange={(e) => setNewQty(e.target.value)}
              placeholder="Qty"
              className="col-span-2 px-2 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
            />
            <button
              type="submit"
              className="col-span-2 inline-flex items-center justify-center gap-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer transition-colors"
              title="Panggil tambah_barang()"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Add</span>
            </button>
          </form>

          {/* Tombol Tambah Cepat */}
          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className="text-slate-500 dark:text-slate-400 font-semibold">Tambah cepat:</span>
            {QUICK_ADD_OPTIONS.map((opt) => (
              <button
                key={opt.nama}
                type="button"
                onClick={() => handleQuickAdd(opt)}
                className="px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-900 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold cursor-pointer transition-colors"
              >
                + {opt.nama}
              </button>
            ))}
          </div>

          {/* Daftar Keranjang */}
          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {cart.length === 0 ? (
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 text-center text-xs text-slate-500 dark:text-slate-400 italic">
                Keranjang kosong. Tambahkan barang di atas untuk memanggil tambah_barang().
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 text-xs"
                >
                  <div className="min-w-0">
                    <div className="font-bold text-slate-900 dark:text-slate-100 truncate">{item.nama}</div>
                    <div className="font-mono text-[11px] text-slate-600 dark:text-slate-400">
                      {formatRupiah(item.harga)} &times; {item.qty} ={' '}
                      <span className="text-emerald-700 dark:text-emerald-400 font-bold">
                        {formatRupiah(getSubtotal(item))}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleUpdateQty(item.id, -1)}
                      className="p-1 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                      aria-label="Kurangi qty"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-5 text-center font-mono font-bold text-slate-900 dark:text-slate-100">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleUpdateQty(item.id, 1)}
                      className="p-1 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                      aria-label="Tambah qty"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemove(item.id)}
                      className="p-1 ml-1 rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-950 cursor-pointer"
                      aria-label="Hapus item"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Pilihan Parameter Default Diskon */}
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold text-slate-700 dark:text-slate-300">
              Parameter <code className="font-mono">persen_diskon</code> (syarat &ge; Rp100.000):
            </span>
            <div className="flex gap-1.5">
              {[0, 10, 20].map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => {
                    setDiscountPercent(pct);
                    setTraceIdx(0);
                  }}
                  className={`px-2.5 py-1 rounded-lg font-mono font-bold border cursor-pointer ${
                    discountPercent === pct
                      ? 'bg-emerald-600 text-white border-emerald-700'
                      : 'bg-slate-50 dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {pct}%{pct === 10 ? ' (Default)' : ''}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Kanan: Isi RAM (List of Dict) + Struk Kasir */}
        <div className="lg:col-span-6 space-y-4">
          {/* Live List of Dictionary State */}
          <div className="rounded-2xl border border-indigo-200 dark:border-indigo-800/80 bg-white dark:bg-slate-950 p-4 space-y-2 shadow-xs">
            <div className="flex items-center justify-between text-xs font-bold text-indigo-800 dark:text-indigo-300">
              <span className="flex items-center gap-1.5">
                <Database className="w-4 h-4" />
                <span>Isi Struktur Data di RAM ({lang === 'python' ? 'List of Dict' : 'Array of Object'})</span>
              </span>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950">
                len = {cart.length}
              </span>
            </div>
            <pre className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-[11px] sm:text-xs text-slate-900 dark:text-slate-100 overflow-x-auto leading-relaxed">
              {renderCartStateCode()}
            </pre>
          </div>

          {/* Struk Kasir Output */}
          <div className="rounded-2xl border-2 border-dashed border-emerald-400/70 dark:border-emerald-700 bg-emerald-50/40 dark:bg-emerald-950/20 p-4 sm:p-5 space-y-2.5 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-emerald-300/70 dark:border-emerald-800 pb-2">
              <span className="font-black text-emerald-900 dark:text-emerald-200 flex items-center gap-1.5 text-sm font-sans">
                <Receipt className="w-4 h-4" />
                <span>Output cetak_struk()</span>
              </span>
              <span className="text-[10px] font-sans font-bold px-2 py-0.5 rounded bg-white dark:bg-slate-950 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300">
                {eligibleDiscount ? `Diskon ${discountPercent}% Aktif` : 'Belum Memenuhi Diskon'}
              </span>
            </div>

            {cart.length === 0 ? (
              <div className="text-slate-500 dark:text-slate-400 italic py-2">(Tidak ada item belanja)</div>
            ) : (
              <div className="space-y-1 text-slate-800 dark:text-slate-200">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between gap-2">
                    <span className="truncate">
                      {item.nama} <span className="text-slate-500 dark:text-slate-400">&times; {item.qty}</span>
                    </span>
                    <span className="font-bold shrink-0">{formatRupiah(getSubtotal(item))}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="border-t border-emerald-300/70 dark:border-emerald-800 pt-2 space-y-1 text-slate-900 dark:text-slate-100">
              <div className="flex justify-between">
                <span>Total Belanja</span>
                <span className="font-bold">{formatRupiah(totalBelanja)}</span>
              </div>
              <div className="flex justify-between text-amber-800 dark:text-amber-300">
                <span>Potongan Diskon ({eligibleDiscount ? `${discountPercent}%` : '0%'})</span>
                <span className="font-bold">- {formatRupiah(potongan)}</span>
              </div>
              <div className="flex justify-between text-sm font-black text-emerald-800 dark:text-emerald-300 pt-1 border-t border-emerald-300/50 dark:border-emerald-800/70">
                <span>Total Bayar Akhir</span>
                <span>{formatRupiah(totalBayar)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TRACE LANGKAH EKSEKUSI INTERAKTIF */}
      <div className="rounded-2xl border border-amber-300 dark:border-amber-800/80 bg-amber-50/60 dark:bg-amber-950/25 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-amber-950 dark:text-amber-200">
            <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>Penelusuran Langkah Pemanggilan Function Kasir</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTraceIdx((prev) => (prev + 1) % traceSteps.length)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold cursor-pointer shadow-xs"
            >
              {safeTraceIdx === 0 ? <Play className="w-3.5 h-3.5" /> : <StepForward className="w-3.5 h-3.5" />}
              <span>
                Langkah {safeTraceIdx + 1}/{traceSteps.length}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setTraceIdx(0)}
              className="p-1.5 rounded-lg bg-white dark:bg-slate-950 border border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-200 cursor-pointer"
              title="Reset trace"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 text-xs items-center">
          <div className="md:col-span-5 p-3 rounded-xl bg-white dark:bg-slate-950 border border-amber-200 dark:border-amber-800 space-y-1">
            <div className="font-black text-slate-900 dark:text-slate-100">{currentTrace.title}</div>
            <div className="font-mono font-bold text-indigo-700 dark:text-indigo-300 break-words">
              {currentTrace.fnCall}
            </div>
          </div>
          <div className="md:col-span-3 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-800 font-mono font-black text-emerald-800 dark:text-emerald-200 text-center">
            {currentTrace.result}
          </div>
          <div className="md:col-span-4 text-slate-800 dark:text-slate-200 leading-relaxed">
            {currentTrace.desc}
          </div>
        </div>
      </div>

      {/* KODE LENGKAP SIAP SALIN (PYTHON / JAVASCRIPT) */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden shadow-xs">
        <div className="px-4 py-3 bg-slate-100/90 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
            <Code2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
            <span>
              Kode Lengkap Siap Dijalankan ({lang === 'python' ? 'Python 3' : 'JavaScript / Node.js'})
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Kode Tersalin!' : 'Salin Kode Mentah'}</span>
          </button>
        </div>

        <div className="p-4 overflow-x-auto bg-slate-50 dark:bg-slate-950">
          <div className="flex font-mono text-xs sm:text-[13px] leading-relaxed">
            <div className="select-none pr-3 mr-3 border-r border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-600 text-right">
              {rawCode.split('\n').map((_, idx) => (
                <div key={idx}>{idx + 1}</div>
              ))}
            </div>
            <pre className="text-slate-900 dark:text-slate-100 whitespace-pre">{rawCode}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}
