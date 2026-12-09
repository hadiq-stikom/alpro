"use client";

import React, { useState } from 'react';
import {
  GitFork,
  Sparkles,
  Code2,
  ChevronRight,
  ChevronDown,
  Layers,
  CheckCircle2
} from 'lucide-react';

interface TreeNodeData {
  id: string;
  pyName: string;
  jsName: string;
  title: string;
  role: string;
  pyBody: string[];
  jsBody: string[];
  children?: TreeNodeData[];
}

const KASIR_TREE: TreeNodeData = {
  id: 'main_kasir',
  pyName: 'program_utama()',
  jsName: 'programUtama()',
  title: 'Level 0: Aplikasi Kasir Mini',
  role: 'Koordinator utama yang memanggil seluruh modul berurutan (Top-Down).',
  pyBody: ['tampil_header_toko()', 'tampil_daftar_menu()', 'cetak_footer_terima_kasih()'],
  jsBody: ['tampilHeaderToko();', 'tampilDaftarMenu();', 'cetakFooterTerimaKasih();'],
  children: [
    {
      id: 'header_toko',
      pyName: 'tampil_header_toko()',
      jsName: 'tampilHeaderToko()',
      title: 'Level 1A: Header Toko',
      role: 'Menampilkan judul toko dan memanggil sub-modul pencetak garis pembatas.',
      pyBody: ['cetak_garis()', 'print("  TOKO BUKU ALPRO JAYA")', 'cetak_garis()'],
      jsBody: ['cetakGaris();', 'console.log("  TOKO BUKU ALPRO JAYA");', 'cetakGaris();'],
      children: [
        {
          id: 'garis',
          pyName: 'cetak_garis()',
          jsName: 'cetakGaris()',
          title: 'Level 2: Utilitas Cetak Garis',
          role: 'Sub-modul paling rinci untuk mencetak garis pemisah 30 karakter.',
          pyBody: ['print("=" * 30)'],
          jsBody: ['console.log("=".repeat(30));'],
        },
      ],
    },
    {
      id: 'menu',
      pyName: 'tampil_daftar_menu()',
      jsName: 'tampilDaftarMenu()',
      title: 'Level 1B: Daftar Layanan Menu',
      role: 'Menampilkan pilihan menu kasir secara terstruktur tanpa mencampuri bagian header/footer.',
      pyBody: ['print("1. Cek Katalog Buku")', 'print("2. Cetak Struk Belanja")', 'print("3. Keluar Aplikasi")'],
      jsBody: ['console.log("1. Cek Katalog Buku");', 'console.log("2. Cetak Struk Belanja");', 'console.log("3. Keluar Aplikasi");'],
    },
    {
      id: 'footer',
      pyName: 'cetak_footer_terima_kasih()',
      jsName: 'cetakFooterTerimaKasih()',
      title: 'Level 1C: Penutup Struk',
      role: 'Menampilkan pesan penutup resmi di bagian paling bawah.',
      pyBody: ['cetak_garis()', 'print("Terima kasih telah berbelanja!")'],
      jsBody: ['cetakGaris();', 'console.log("Terima kasih telah berbelanja!");'],
    },
  ],
};

const PORTAL_TREE: TreeNodeData = {
  id: 'main_portal',
  pyName: 'portal_mahasiswa()',
  jsName: 'portalMahasiswa()',
  title: 'Level 0: Portal Akademik Kampus',
  role: 'Menyatukan banner kampus, panduan KRS, dan jadwal ujian ke dalam 3 sub-tugas terpisah.',
  pyBody: ['tampil_banner_kampus()', 'tampil_panduan_krs()', 'tampil_jadwal_ujian()'],
  jsBody: ['tampilBannerKampus();', 'tampilPanduanKrs();', 'tampilJadwalUjian();'],
  children: [
    {
      id: 'banner',
      pyName: 'tampil_banner_kampus()',
      jsName: 'tampilBannerKampus()',
      title: 'Level 1A: Banner Kampus',
      role: 'Menampilkan nama institusi dan periode semester aktif.',
      pyBody: ['print("PORTAL SIAKAD - INFORMATIKA")', 'print("Semester Ganjil 2026/2027")'],
      jsBody: ['console.log("PORTAL SIAKAD - INFORMATIKA");', 'console.log("Semester Ganjil 2026/2027");'],
    },
    {
      id: 'krs',
      pyName: 'tampil_panduan_krs()',
      jsName: 'tampilPanduanKrs()',
      title: 'Level 1B: Panduan KRS',
      role: 'Menampilkan prosedur pengisian Kartu Rencana Studi mahasiswa.',
      pyBody: ['print("- Konsultasi Dosen Wali")', 'print("- Pilih Mata Kuliah Wajib")'],
      jsBody: ['console.log("- Konsultasi Dosen Wali");', 'console.log("- Pilih Mata Kuliah Wajib");'],
    },
    {
      id: 'ujian',
      pyName: 'tampil_jadwal_ujian()',
      jsName: 'tampilJadwalUjian()',
      title: 'Level 1C: Info Jadwal Ujian',
      role: 'Menampilkan jadwal ringkas UTS dan UAS semester.',
      pyBody: ['print("- UTS: Pertemuan 08")', 'print("- UAS: Pertemuan 16")'],
      jsBody: ['console.log("- UTS: Pertemuan 08");', 'console.log("- UAS: Pertemuan 16");'],
    },
  ],
};

export default function TopDownDecomposerLab() {
  const [scenario, setScenario] = useState<'kasir' | 'portal'>('kasir');
  const [langTab, setLangTab] = useState<'python' | 'javascript'>('python');
  const [selectedId, setSelectedId] = useState<string>('header_toko');
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    main_kasir: true,
    header_toko: true,
    main_portal: true,
  });

  const activeTree = scenario === 'kasir' ? KASIR_TREE : PORTAL_TREE;

  const findNode = (node: TreeNodeData, id: string): TreeNodeData | null => {
    if (node.id === id) return node;
    if (!node.children) return null;
    for (const child of node.children) {
      const found = findNode(child, id);
      if (found) return found;
    }
    return null;
  };

  const selectedNode = findNode(activeTree, selectedId) ?? activeTree;

  const flattenLeavesFirst = (node: TreeNodeData, list: TreeNodeData[] = []): TreeNodeData[] => {
    if (node.children) {
      for (const ch of node.children) {
        flattenLeavesFirst(ch, list);
      }
    }
    list.push(node);
    return list;
  };

  const orderedDefs = flattenLeavesFirst(activeTree).filter(
    (node, idx, arr) => arr.findIndex((x) => x.id === node.id) === idx
  );

  const generatedCode =
    langTab === 'python'
      ? orderedDefs
          .map((n) => `def ${n.pyName}:\n${n.pyBody.map((l) => `    ${l}`).join('\n')}`)
          .join('\n\n') + `\n\n# Eksekusi Top-Level\n${activeTree.pyName}`
      : orderedDefs
          .map((n) => `function ${n.jsName} {\n${n.jsBody.map((l) => `    ${l}`).join('\n')}\n}`)
          .join('\n\n') + `\n\n// Eksekusi Top-Level\n${activeTree.jsName};`;

  const renderTree = (node: TreeNodeData, depth = 0) => {
    const isSelected = node.id === selectedNode.id;
    const hasChildren = !!(node.children && node.children.length > 0);
    const isExpanded = !!expanded[node.id];

    return (
      <div key={node.id} className="space-y-2">
        <div
          className={`flex items-center justify-between gap-2 p-3 rounded-xl border-2 cursor-pointer transition-all ${
            isSelected
              ? 'bg-purple-600 text-white border-purple-400 shadow-md'
              : 'bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 border-border hover:border-purple-400'
          }`}
          style={{ marginLeft: `${depth * 20}px` }}
          onClick={() => setSelectedId(node.id)}
        >
          <div className="flex items-center gap-2 min-w-0">
            {hasChildren ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setExpanded((prev) => ({ ...prev, [node.id]: !prev[node.id] }));
                }}
                className="p-0.5 rounded hover:bg-black/10 dark:hover:bg-white/10"
              >
                {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
            ) : (
              <span className="w-4 h-4 inline-flex items-center justify-center text-[10px]">•</span>
            )}
            <div className="min-w-0">
              <div className="text-xs font-black truncate">{node.title}</div>
              <div className={`text-[11px] font-mono font-bold truncate ${isSelected ? 'text-purple-100' : 'text-purple-700 dark:text-purple-300'}`}>
                {langTab === 'python' ? node.pyName : node.jsName}
              </div>
            </div>
          </div>

          <span className={`text-[10px] font-mono px-2 py-0.5 rounded shrink-0 ${
            isSelected ? 'bg-white/20 text-white' : 'bg-purple-500/10 text-purple-800 dark:text-purple-300'
          }`}>
            {hasChildren ? `${node.children!.length} sub` : 'Leaf'}
          </span>
        </div>

        {hasChildren && isExpanded && (
          <div className="space-y-2 border-l-2 border-purple-500/30 ml-4 pl-2">
            {node.children!.map((child) => renderTree(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="w-full rounded-3xl border-2 border-purple-500/30 dark:border-purple-500/20 bg-card dark:bg-slate-950 p-5 md:p-8 shadow-xl dark:shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-border/70">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-700 dark:text-purple-400 font-mono text-xs font-bold border border-purple-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Laboratorium 1: Top-Down Stepwise Refinement</span>
          </div>
          <h3 className="text-xl md:text-2xl font-black text-slate-900 dark:text-slate-100">
            Pohon Dekomposisi Masalah Menjadi Prosedur Modular
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold">
            <button
              type="button"
              onClick={() => {
                setScenario('kasir');
                setSelectedId('header_toko');
              }}
              className={`px-3 py-1.5 rounded-lg cursor-pointer ${
                scenario === 'kasir' ? 'bg-purple-600 text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Kasir Toko Mini
            </button>
            <button
              type="button"
              onClick={() => {
                setScenario('portal');
                setSelectedId('banner');
              }}
              className={`px-3 py-1.5 rounded-lg cursor-pointer ${
                scenario === 'portal' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Portal Kampus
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Pohon Hierarki Kiri */}
        <div className="lg:col-span-6 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-border space-y-3">
          <div className="flex items-center gap-2 text-xs font-black text-purple-800 dark:text-purple-300">
            <GitFork className="w-4 h-4" />
            <span>Hierarki Top-Down (Klik Node untuk Inspeksi):</span>
          </div>
          {renderTree(activeTree)}
        </div>

        {/* Detail Modul + Kerangka Kode Kanan */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/30 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-purple-900 dark:text-purple-200">
              <span className="inline-flex items-center gap-1.5">
                <Layers className="w-4 h-4" />
                <span>{selectedNode.title}</span>
              </span>
              <code className="font-mono bg-white dark:bg-slate-950 px-2 py-0.5 rounded border border-purple-500/30">
                {langTab === 'python' ? selectedNode.pyName : selectedNode.jsName}
              </code>
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
              {selectedNode.role}
            </p>
            <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>100% Tanpa Parameter &amp; Tanpa Return (Fokus Modularitas Bab 13)</span>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-slate-50 dark:bg-slate-900/70 overflow-hidden">
            <div className="px-4 py-2.5 bg-slate-100 dark:bg-slate-900 border-b border-border flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200">
              <Code2 className="w-4 h-4 text-purple-600" />
              <span>Susunan Kode Modular Utuh ({langTab === 'python' ? 'Python — Bottom-Up Definition' : 'JavaScript'})</span>
            </div>
            <pre className="p-4 font-mono text-[11px] text-slate-900 dark:text-slate-100 overflow-x-auto max-h-[290px] leading-relaxed">
              {generatedCode}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
