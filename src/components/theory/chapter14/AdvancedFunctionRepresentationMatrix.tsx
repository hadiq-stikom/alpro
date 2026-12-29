'use client';

import React, { useState } from 'react';
import {
  FileText,
  GitBranch,
  Code2,
  Terminal,
  Play,
  RotateCcw,
  StepForward,
  Maximize2,
  Minimize2,
  LayoutGrid,
  Copy,
  Check,
  Database,
  Layers,
} from 'lucide-react';

type StudyCase = 'nested' | 'search';
type Lang = 'python' | 'javascript';

interface TraceRow {
  step: number;
  event: string;
  value: string;
  scope: string;
  note: string;
}

const NESTED_TRACE: TraceRow[] = [
  {
    step: 1,
    event: 'volume dipanggil',
    value: 'p=4, l=3, t=2',
    scope: 'volume Frame',
    note: 'Program utama memanggil volume(4, 3, 2). Parameter p, l, t menerima 4, 3, 2.',
  },
  {
    step: 2,
    event: 'volume memanggil luas',
    value: 'p=4, l=3',
    scope: 'luas Frame (di atas volume)',
    note: 'Di dalam volume, fungsi luas(p, l) dipanggil sehingga menerima p=4 dan l=3.',
  },
  {
    step: 3,
    event: 'luas mengembalikan p * l ke volume',
    value: '12',
    scope: 'Return -> volume',
    note: 'luas(4, 3) selesai menghitung 4 * 3 dan mengembalikan 12 ke pemanggilnya (volume).',
  },
  {
    step: 4,
    event: 'volume mengembalikan 12 * t',
    value: '24',
    scope: 'Return -> Main',
    note: 'volume mengalikan nilai kembalian 12 dengan t=2, lalu mengembalikan 24 ke program utama.',
  },
  {
    step: 5,
    event: 'hasil ditampilkan',
    value: '24',
    scope: 'Stdout Layar',
    note: 'Program utama mencetak 24 ke layar konsol.',
  },
];

const SEARCH_TRACE: TraceRow[] = [
  {
    step: 1,
    event: 'Siapkan List of Dictionaries',
    value: '[{nim:"2401",ipk:3.6}, {nim:"2402",ipk:3.9}]',
    scope: 'GLOBAL (Main)',
    note: 'Data kelas berisi 2 record mahasiswa disiapkan lalu memanggil cari_mhs_by_nim(kelas, "2402").',
  },
  {
    step: 2,
    event: 'Inisialisasi SESE di Frame Lokal',
    value: 'i=0, ditemukan=False, hasil=None',
    scope: 'cari_mhs_by_nim',
    note: 'Menyiapkan variabel flag ditemukan = False dan hasil = None (Single-Entry Single-Exit).',
  },
  {
    step: 3,
    event: 'Cek indeks i = 0 ("2401")',
    value: '"2401" != "2402" -> i=1',
    scope: 'Loop SESE',
    note: 'Tidak cocok; ditemukan tetap False dan indeks i naik ke 1.',
  },
  {
    step: 4,
    event: 'Cek indeks i = 1 ("2402")',
    value: 'ditemukan=True, hasil={nim:"2402",ipk:3.9}',
    scope: 'Loop SESE (Tanpa break!)',
    note: 'Cocok! hasil menyimpan dictionary Bima, lalu ditemukan diset True agar loop berhenti alami.',
  },
  {
    step: 5,
    event: 'Return hasil & cetak output',
    value: 'Bima IPK: 3.9',
    scope: 'GLOBAL (Main)',
    note: '1 return di akhir mengembalikan dictionary mahasiswa ke pemanggil untuk ditampilkan.',
  },
];

export default function AdvancedFunctionRepresentationMatrix() {
  const [studyCase, setStudyCase] = useState<StudyCase>('nested');
  const [lang, setLang] = useState<Lang>('python');
  const [viewMode, setViewMode] = useState<'matrix' | 'focus'>('matrix');
  const [focusedPanel, setFocusedPanel] = useState<'naratif' | 'flowchart' | 'pseudocode' | 'code'>('naratif');
  const [activeStep, setActiveStep] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);

  const traceRows = studyCase === 'nested' ? NESTED_TRACE : SEARCH_TRACE;
  const currentTrace = traceRows[Math.min(activeStep, traceRows.length - 1)];

  const handleSwitchCase = (c: StudyCase) => {
    setStudyCase(c);
    setActiveStep(0);
  };

  const getRawCode = (): string => {
    if (studyCase === 'nested') {
      if (lang === 'python') {
        return `def luas(p, l):
    return p * l

def volume(p, l, t):
    return luas(p, l) * t

print(volume(4, 3, 2))  # 24`;
      }
      return `function luas(p, l) {
    return p * l;
}

function volume(p, l, t) {
    return luas(p, l) * t;
}

console.log(volume(4, 3, 2)); // 24`;
    }

    if (lang === 'python') {
      return `def cari_mhs_by_nim(daftar, target_nim):
    hasil = None
    ditemukan = False
    i = 0
    while i < len(daftar) and ditemukan == False:
        if daftar[i]["nim"] == target_nim:
            hasil = daftar[i]
            ditemukan = True
        i = i + 1
    return hasil

kelas = [
    {"nim": "2401", "nama": "Alya", "ipk": 3.60},
    {"nim": "2402", "nama": "Bima", "ipk": 3.90}
]
mhs = cari_mhs_by_nim(kelas, "2402")
if mhs != None:
    print("Ditemukan:", mhs["nama"], "IPK:", mhs["ipk"])`;
    }

    return `function cariMhsByNim(daftar, targetNim) {
    let hasil = null;
    let ditemukan = false;
    let i = 0;
    while (i < daftar.length && ditemukan === false) {
        if (daftar[i].nim === targetNim) {
            hasil = daftar[i];
            ditemukan = true;
        }
        i = i + 1;
    }
    return hasil;
}

const kelas = [
    { nim: "2401", nama: "Alya", ipk: 3.60 },
    { nim: "2402", nama: "Bima", ipk: 3.90 }
];
const mhs = cariMhsByNim(kelas, "2402");
if (mhs !== null) {
    console.log("Ditemukan:", mhs.nama, "IPK:", mhs.ipk);
}`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getRawCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const renderPanelCard = (
    id: 'naratif' | 'flowchart' | 'pseudocode' | 'code',
    title: string,
    icon: React.ReactNode,
    body: React.ReactNode,
    headerExtra?: React.ReactNode
  ) => {
    if (viewMode === 'focus' && focusedPanel !== id) return null;
    return (
      <div
        className={`rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden shadow-sm flex flex-col ${
          viewMode === 'focus' ? 'col-span-1 lg:col-span-2' : ''
        }`}
      >
        <div className="px-4 py-2.5 bg-slate-100/90 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
            {icon}
            <span>{title}</span>
          </div>
          <div className="flex items-center gap-1.5">
            {headerExtra}
            <button
              type="button"
              onClick={() => {
                if (viewMode === 'focus' && focusedPanel === id) {
                  setViewMode('matrix');
                } else {
                  setFocusedPanel(id);
                  setViewMode('focus');
                }
              }}
              title={viewMode === 'focus' ? 'Kembali ke 2 Kolom' : 'Perbesar Panel'}
              className="p-1.5 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors"
            >
              {viewMode === 'focus' ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
        <div className="p-4 flex-1 overflow-x-auto">{body}</div>
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {/* Control Toolbar + Trace Table */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Case Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleSwitchCase('nested')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-2 cursor-pointer ${
                studyCase === 'nested'
                  ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm'
                  : 'bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>1. Studi Kasus B.4: Trace volume() Memanggil luas()</span>
            </button>
            <button
              type="button"
              onClick={() => handleSwitchCase('search')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-2 cursor-pointer ${
                studyCase === 'search'
                  ? 'bg-violet-600 text-white border-violet-700 shadow-sm'
                  : 'bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>2. Fungsi Pengolah List of Dictionaries (SESE)</span>
            </button>
          </div>

          {/* Layout & Stepper Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setViewMode(viewMode === 'matrix' ? 'focus' : 'matrix')}
              className="px-3 py-1.5 rounded-lg text-xs font-bold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1.5 cursor-pointer"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>{viewMode === 'matrix' ? 'Matriks 2 Kolom' : 'Mode Fokus'}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveStep((prev) => (prev + 1) % traceRows.length)}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-600 hover:bg-amber-700 text-white shadow-sm flex items-center gap-1.5 cursor-pointer"
            >
              {activeStep === 0 ? <Play className="w-3.5 h-3.5" /> : <StepForward className="w-3.5 h-3.5" />}
              <span>
                Langkah {activeStep + 1}/{traceRows.length}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setActiveStep(0)}
              title="Reset Trace"
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Tabel Penelusuran Langkah Interaktif (Persis Format Tabel B.5 PDF) */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-x-auto bg-white dark:bg-slate-950">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="p-2.5 font-bold w-16">Langkah</th>
                <th className="p-2.5 font-bold">Kejadian</th>
                <th className="p-2.5 font-bold">Nilai / Return</th>
                <th className="p-2.5 font-bold">Lokasi Memori</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {traceRows.map((row, idx) => (
                <tr
                  key={row.step}
                  onClick={() => setActiveStep(idx)}
                  className={`cursor-pointer transition-colors ${
                    activeStep === idx
                      ? 'bg-amber-100/80 dark:bg-amber-950/50 font-bold text-slate-900 dark:text-slate-100'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <td className="p-2.5 font-mono">{row.step}</td>
                  <td className="p-2.5">{row.event}</td>
                  <td className="p-2.5 font-mono text-emerald-700 dark:text-emerald-400 font-bold">{row.value}</td>
                  <td className="p-2.5 font-mono text-[11px]">{row.scope}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="px-3 py-2 bg-amber-50/70 dark:bg-amber-950/30 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-800 dark:text-slate-200">
            <strong>Keterangan Langkah {currentTrace.step}: </strong>
            {currentTrace.note}
          </div>
        </div>
      </div>

      {/* 2-Column Matrix Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* PANEL 1: NARATIF */}
        {renderPanelCard(
          'naratif',
          '1. Algoritma Naratif (Subprogram & Pemanggil)',
          <FileText className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />,
          studyCase === 'nested' ? (
            <div className="space-y-4 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <div className="font-bold text-sky-700 dark:text-sky-300">Subprogram 1: luas(p, l)</div>
                <p>Mulai subprogram</p>
                <p className={activeStep === 2 ? 'bg-amber-200/60 dark:bg-amber-900/50 px-1.5 py-0.5 rounded font-bold' : ''}>
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold">1.</span> Hitung dan kembalikan nilai <code className="font-mono font-bold">p * l</code>.
                </p>
                <p className="font-semibold text-slate-600 dark:text-slate-400">Selesai subprogram</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <div className="font-bold text-emerald-700 dark:text-emerald-400">Subprogram 2: volume(p, l, t)</div>
                <p>Mulai subprogram</p>
                <p className={activeStep === 1 ? 'bg-amber-200/60 dark:bg-amber-900/50 px-1.5 py-0.5 rounded font-bold' : ''}>
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold">1.</span> Panggil fungsi <code className="font-mono font-bold">luas(p, l)</code> untuk memperoleh luas alas.
                </p>
                <p className={activeStep === 3 ? 'bg-amber-200/60 dark:bg-amber-900/50 px-1.5 py-0.5 rounded font-bold' : ''}>
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold">2.</span> Kembalikan nilai <code className="font-mono font-bold">alas * t</code> ke program pemanggil.
                </p>
                <p className="font-semibold text-slate-600 dark:text-slate-400">Selesai subprogram</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <div className="font-bold text-violet-700 dark:text-violet-400">Program Utama (Main)</div>
                <p>Mulai</p>
                <p className={activeStep === 0 || activeStep === 4 ? 'bg-amber-200/60 dark:bg-amber-900/50 px-1.5 py-0.5 rounded font-bold' : ''}>
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold">1.</span> Panggil <code className="font-mono font-bold">volume(4, 3, 2)</code> dan tampilkan hasilnya ke layar.
                </p>
                <p className="font-semibold text-slate-600 dark:text-slate-400">Selesai</p>
              </div>
            </div>
          ) : (
            <div className="space-y-4 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <div className="font-bold text-emerald-700 dark:text-emerald-400">
                  Subprogram: cari_mhs_by_nim(daftar, target_nim)
                </div>
                <p>Mulai subprogram</p>
                <p className={activeStep === 1 ? 'bg-amber-200/60 dark:bg-amber-900/50 px-1.5 py-0.5 rounded font-bold' : ''}>
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold">1.</span> Tetapkan <code>hasil = Kosong</code>, <code>ditemukan = Salah</code>, dan <code>i = 0</code>.
                </p>
                <p className={activeStep === 2 || activeStep === 3 ? 'bg-amber-200/60 dark:bg-amber-900/50 px-1.5 py-0.5 rounded font-bold' : ''}>
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold">2.</span> Selama <code>i &lt; jumlah elemen daftar</code> dan <code>ditemukan == Salah</code>, lakukan:
                </p>
                <div className="pl-5 space-y-1 border-l-2 border-emerald-300 dark:border-emerald-700">
                  <p>
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold">2.1</span> Jika NIM pada <code>daftar[i]</code> sama dengan <code>target_nim</code> maka: simpan <code>daftar[i]</code> ke <code>hasil</code> dan ubah <code>ditemukan = Benar</code>.
                  </p>
                  <p>
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold">2.2</span> Naikkan indeks <code>i = i + 1</code>.
                  </p>
                </div>
                <p className={activeStep === 4 ? 'bg-amber-200/60 dark:bg-amber-900/50 px-1.5 py-0.5 rounded font-bold' : ''}>
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold">3.</span> Kembalikan nilai <code>hasil</code> ke program pemanggil.
                </p>
                <p className="font-semibold text-slate-600 dark:text-slate-400">Selesai subprogram</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <div className="font-bold text-violet-700 dark:text-violet-400">Program Utama (Main)</div>
                <p>Mulai</p>
                <p>
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold">1.</span> Panggil <code>mhs = cari_mhs_by_nim(kelas, &quot;2402&quot;)</code>.
                </p>
                <p>
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold">2.</span> Jika <code>mhs</code> tidak kosong maka: tampilkan nama dan IPK; Selain itu: tampilkan &ldquo;Data tidak ditemukan&rdquo;.
                </p>
                <p className="font-semibold text-slate-600 dark:text-slate-400">Selesai</p>
              </div>
            </div>
          )
        )}

        {/* PANEL 2: FLOWCHART ANSI/ISO */}
        {renderPanelCard(
          'flowchart',
          '2. Flowchart ANSI/ISO (Predefined Process & Return)',
          <GitBranch className="w-4 h-4 text-amber-700 dark:text-amber-400" />,
          <div className="flex flex-col items-center">
            {studyCase === 'nested' ? (
              <svg viewBox="0 0 640 300" className="w-full max-w-[640px] h-auto">
                <text x="150" y="18" textAnchor="middle" className="fill-violet-700 dark:fill-violet-300 font-bold text-[11.5px]">
                  MAIN &amp; volume(p, l, t)
                </text>
                <rect x="75" y="28" width="150" height="32" rx="16" className="fill-emerald-100 dark:fill-emerald-950 stroke-emerald-600" strokeWidth="2" />
                <text x="150" y="48" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 font-bold text-[10.5px] font-mono">
                  MULAI (4, 3, 2)
                </text>
                <line x1="150" y1="60" x2="150" y2="86" className="stroke-slate-500" strokeWidth="2" />

                {/* Predefined Process memanggil luas(p, l) */}
                <rect
                  x="25"
                  y="86"
                  width="250"
                  height="46"
                  rx="4"
                  className={
                    activeStep === 1 || activeStep === 2
                      ? 'fill-amber-100 dark:fill-amber-950/90 stroke-amber-500'
                      : 'fill-violet-50 dark:fill-violet-950/70 stroke-violet-600'
                  }
                  strokeWidth="2"
                />
                <line x1="39" y1="86" x2="39" y2="132" className="stroke-violet-600" strokeWidth="2" />
                <line x1="261" y1="86" x2="261" y2="132" className="stroke-violet-600" strokeWidth="2" />
                <text x="150" y="114" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 font-bold text-[10.5px] font-mono">
                  alas = luas(p, l)
                </text>
                <line x1="150" y1="132" x2="150" y2="158" className="stroke-slate-500" strokeWidth="2" />

                {/* Process alas * t */}
                <rect
                  x="40"
                  y="158"
                  width="220"
                  height="40"
                  rx="6"
                  className={
                    activeStep === 3
                      ? 'fill-amber-100 dark:fill-amber-950/90 stroke-amber-500'
                      : 'fill-purple-50 dark:fill-purple-950/70 stroke-purple-600'
                  }
                  strokeWidth="2"
                />
                <text x="150" y="182" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 font-bold text-[10.5px] font-mono">
                  hasil = alas * t
                </text>
                <line x1="150" y1="198" x2="150" y2="222" className="stroke-slate-500" strokeWidth="2" />

                {/* Output */}
                <polygon
                  points="55,222 265,222 245,260 35,260"
                  className={
                    activeStep === 4
                      ? 'fill-emerald-100 dark:fill-emerald-950 stroke-emerald-500'
                      : 'fill-sky-50 dark:fill-sky-950/70 stroke-sky-600'
                  }
                  strokeWidth="2"
                />
                <text x="150" y="245" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 font-bold text-[10.5px] font-mono">
                  output(hasil)
                </text>

                {/* Dashed Call & Return ke Subprogram luas */}
                <path d="M 275 100 L 350 48" fill="none" strokeDasharray="4 3" className="stroke-violet-600" strokeWidth="2" />
                <path d="M 350 220 L 275 118" fill="none" strokeDasharray="4 3" className="stroke-emerald-600" strokeWidth="2" />

                {/* Subprogram luas */}
                <text x="485" y="18" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-bold text-[11.5px]">
                  FUNGSI: luas(p, l)
                </text>
                <rect x="360" y="30" width="250" height="34" rx="17" className="fill-emerald-100 dark:fill-emerald-950 stroke-emerald-600" strokeWidth="2" />
                <text x="485" y="51" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 font-bold text-[10.5px] font-mono">
                  MULAI luas(p, l)
                </text>
                <line x1="485" y1="64" x2="485" y2="108" className="stroke-slate-500" strokeWidth="2" />

                <rect x="370" y="108" width="230" height="44" rx="6" className="fill-purple-50 dark:fill-purple-950/70 stroke-purple-600" strokeWidth="2" />
                <text x="485" y="134" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 font-bold text-[10.5px] font-mono">
                  nilai = p * l
                </text>
                <line x1="485" y1="152" x2="485" y2="200" className="stroke-slate-500" strokeWidth="2" />

                <rect x="365" y="200" width="240" height="36" rx="18" className="fill-emerald-100 dark:fill-emerald-950 stroke-emerald-600" strokeWidth="2" />
                <text x="485" y="222" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 font-bold text-[10.5px] font-mono">
                  KEMBALIKAN nilai (12)
                </text>
              </svg>
            ) : (
              <svg viewBox="0 0 640 340" className="w-full max-w-[640px] h-auto">
                <text x="320" y="18" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-bold text-[12px]">
                  ALUR SUBPROGRAM: cari_mhs_by_nim(daftar, target_nim) [SESE]
                </text>

                <rect x="190" y="28" width="260" height="32" rx="16" className="fill-emerald-100 dark:fill-emerald-950 stroke-emerald-600" strokeWidth="2" />
                <text x="320" y="48" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 font-bold text-[10px] font-mono">
                  MULAI (daftar, target_nim)
                </text>
                <line x1="320" y1="60" x2="320" y2="78" className="stroke-slate-500" strokeWidth="2" />

                <rect x="170" y="78" width="300" height="36" rx="6" className="fill-purple-50 dark:fill-purple-950/70 stroke-purple-600" strokeWidth="2" />
                <text x="320" y="100" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 font-bold text-[10px] font-mono">
                  hasil = None; ditemukan = False; i = 0
                </text>
                <line x1="320" y1="114" x2="320" y2="132" className="stroke-slate-500" strokeWidth="2" />

                <polygon points="320,132 475,172 320,212 165,172" fill="#451a03" stroke="#f59e0b" strokeWidth="2.5" />
                <text x="320" y="168" textAnchor="middle" fill="#fde68a" fontWeight="900" fontFamily="monospace" fontSize="9.5">
                  i &lt; len(daftar)
                </text>
                <text x="320" y="182" textAnchor="middle" fill="#fde68a" fontWeight="900" fontFamily="monospace" fontSize="9.5">
                  AND ditemukan == False?
                </text>

                <line x1="475" y1="172" x2="525" y2="172" className="stroke-emerald-600" strokeWidth="2.5" />
                <text x="498" y="165" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-bold text-[10px]">Ya</text>
                <rect x="435" y="218" width="190" height="44" rx="6" className="fill-amber-50 dark:fill-amber-950/70 stroke-amber-600" strokeWidth="2" />
                <line x1="525" y1="172" x2="525" y2="218" className="stroke-emerald-600" strokeWidth="2.5" />
                <text x="530" y="236" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 font-bold text-[9.5px] font-mono">
                  Jika cocok: set hasil &amp;
                </text>
                <text x="530" y="250" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 font-bold text-[9.5px] font-mono">
                  ditemukan = True; i = i + 1
                </text>
                <path d="M 530 262 L 530 282 L 628 282 L 628 122 L 320 122" fill="none" className="stroke-slate-500" strokeWidth="1.8" strokeDasharray="4 3" />

                <line x1="320" y1="212" x2="320" y2="255" className="stroke-rose-600" strokeWidth="2.5" />
                <text x="295" y="236" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 font-bold text-[10px]">Tidak</text>

                <rect x="195" y="255" width="250" height="38" rx="19" className="fill-emerald-100 dark:fill-emerald-950 stroke-emerald-600" strokeWidth="2" />
                <text x="320" y="278" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 font-bold text-[11px] font-mono">
                  KEMBALIKAN hasil
                </text>
              </svg>
            )}
          </div>
        )}

        {/* PANEL 3: PSEUDOCODE CLRS 3 BLOK */}
        {renderPanelCard(
          'pseudocode',
          '3. Pseudocode Baku (CLRS 3 Blok + Function)',
          <Code2 className="w-4 h-4 text-sky-700 dark:text-sky-400" />,
          studyCase === 'nested' ? (
            <pre className="font-mono text-xs sm:text-[13px] leading-relaxed text-slate-900 dark:text-slate-100">
              <span className="text-violet-700 dark:text-violet-400 font-bold">PROGRAM</span> HitungVolumeBalok{' '}
              <span className="text-slate-500 dark:text-slate-400 italic">{'// Nested Function Call'}</span>
              {'\n'}
              <span className="text-violet-700 dark:text-violet-400 font-bold">KAMUS:</span>
              {'\n    hasil : real\n\n'}
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">FUNCTION</span> luas(p, l : real) {'->'} real{'\n'}
              <span className="text-violet-700 dark:text-violet-400 font-bold">ALGORITMA:</span>
              {'\n    '}
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">return</span> p * l
              {'\n'}
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">endfunction</span>
              {'\n\n'}
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">FUNCTION</span> volume(p, l, t : real) {'->'} real{'\n'}
              <span className="text-violet-700 dark:text-violet-400 font-bold">ALGORITMA:</span>
              {'\n    '}
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">return</span> luas(p, l) * t
              {'\n'}
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">endfunction</span>
              {'\n\n'}
              <span className="text-violet-700 dark:text-violet-400 font-bold">ALGORITMA:</span>
              {'\n    hasil = volume(4, 3, 2)\n    '}
              <span className="text-emerald-700 dark:text-emerald-300 font-bold">output</span>(hasil)
            </pre>
          ) : (
            <pre className="font-mono text-xs sm:text-[13px] leading-relaxed text-slate-900 dark:text-slate-100">
              <span className="text-violet-700 dark:text-violet-400 font-bold">PROGRAM</span> CariMahasiswaNim{' '}
              <span className="text-slate-500 dark:text-slate-400 italic">{'// List of Dictionaries + SESE'}</span>
              {'\n'}
              <span className="text-violet-700 dark:text-violet-400 font-bold">KAMUS:</span>
              {'\n    kelas : array of dictionary\n    mhs   : dictionary / null\n\n'}
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">FUNCTION</span> cariMhsByNim(daftar, targetNim) {'->'} dictionary{'\n'}
              <span className="text-violet-700 dark:text-violet-400 font-bold">KAMUS LOKAL:</span>
              {'\n    hasil : dictionary / null; ditemukan : boolean; i : integer\n'}
              <span className="text-violet-700 dark:text-violet-400 font-bold">ALGORITMA:</span>
              {'\n    hasil = null\n    ditemukan = false\n    i = 0\n    '}
              <span className="text-amber-700 dark:text-amber-300 font-bold">while</span> i &lt; length(daftar) <span className="text-rose-600 dark:text-rose-400 font-bold">and</span> ditemukan == false <span className="text-amber-700 dark:text-amber-300 font-bold">do</span>
              {'\n        '}
              <span className="text-amber-700 dark:text-amber-300 font-bold">if</span> daftar[i][&quot;nim&quot;] == targetNim <span className="text-amber-700 dark:text-amber-300 font-bold">then</span>
              {'\n            hasil = daftar[i]\n            ditemukan = true\n        '}
              <span className="text-amber-700 dark:text-amber-300 font-bold">endif</span>
              {'\n        i = i + 1\n    '}
              <span className="text-amber-700 dark:text-amber-300 font-bold">endwhile</span>
              {'\n    '}
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">return</span> hasil
              {'\n'}
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">endfunction</span>
              {'\n\n'}
              <span className="text-violet-700 dark:text-violet-400 font-bold">ALGORITMA:</span>
              {'\n    mhs = cariMhsByNim(kelas, &quot;2402&quot;)\n    '}
              <span className="text-amber-700 dark:text-amber-300 font-bold">if</span> mhs != null <span className="text-amber-700 dark:text-amber-300 font-bold">then</span>
              {'\n        '}
              <span className="text-emerald-700 dark:text-emerald-300 font-bold">output</span>(&quot;Ditemukan:&quot;, mhs[&quot;nama&quot;], mhs[&quot;ipk&quot;])
              {'\n    '}
              <span className="text-amber-700 dark:text-amber-300 font-bold">endif</span>
            </pre>
          )
        )}

        {/* PANEL 4: KODE DWIBAHASA PYTHON & JAVASCRIPT */}
        {renderPanelCard(
          'code',
          '4. Kode Eksekusi (Python & JavaScript)',
          <Terminal className="w-4 h-4 text-violet-700 dark:text-violet-400" />,
          <div className="space-y-2.5">
            <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 overflow-x-auto">
              <div className="flex font-mono text-xs sm:text-[13px] leading-relaxed">
                <div className="select-none pr-3 mr-3 border-r border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-600 text-right">
                  {getRawCode()
                    .split('\n')
                    .map((_, idx) => (
                      <div key={idx}>{idx + 1}</div>
                    ))}
                </div>
                <pre className="text-slate-900 dark:text-slate-100 whitespace-pre">{getRawCode()}</pre>
              </div>
            </div>

            <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-3 font-mono text-xs text-emerald-900 dark:text-emerald-200 flex items-center justify-between">
              <span>Output Eksekusi Nyata:</span>
              <span className="font-bold">
                {studyCase === 'nested' ? '24' : 'Ditemukan: Bima IPK: 3.9'}
              </span>
            </div>
          </div>,
          <div className="flex items-center gap-1.5">
            <div className="flex bg-white dark:bg-slate-950 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700">
              <button
                type="button"
                onClick={() => setLang('python')}
                className={`px-2 py-1 rounded text-[11px] font-bold cursor-pointer ${
                  lang === 'python' ? 'bg-violet-600 text-white' : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                Py
              </button>
              <button
                type="button"
                onClick={() => setLang('javascript')}
                className={`px-2 py-1 rounded text-[11px] font-bold cursor-pointer ${
                  lang === 'javascript' ? 'bg-amber-600 text-white' : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                JS
              </button>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="px-2 py-1 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1 cursor-pointer"
            >
              {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? 'Tersalin' : 'Salin'}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
