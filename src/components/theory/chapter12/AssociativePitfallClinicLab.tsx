"use client";

import React, { useState } from 'react';
import {
  AlertTriangle,
  KeyRound,
  ShieldAlert,
  Copy,
  Link2,
  RotateCcw,
  Sparkles,
  Code2,
  CheckCircle2,
  ShieldCheck
} from 'lucide-react';

export default function AssociativePitfallClinicLab() {
  const [langTab, setLangTab] = useState<'python' | 'javascript'>('python');

  // Klinik 1: KeyError vs .get()
  const [lookupKey, setLookupKey] = useState<string>('alamat');

  // Klinik 2: Hashable Key (List vs Tuple)
  const [keyCandidate, setKeyCandidate] = useState<'tuple' | 'list'>('list');

  // Klinik 3: Aliasing vs Shallow Copy vs Deep Copy pada Nested Dict
  const [copyMode, setCopyMode] = useState<'alias' | 'shallow' | 'deep'>('shallow');
  const [origTopScore, setOrigTopScore] = useState<string>('Rani');
  const [origNestedSkill, setOrigNestedSkill] = useState<string>('Python');
  const [copyTopScore, setCopyTopScore] = useState<string>('Rani');
  const [copyNestedSkill, setCopyNestedSkill] = useState<string>('Python');
  const [isMutated, setIsMutated] = useState<boolean>(false);

  const handleMutateClone = () => {
    setIsMutated(true);
    setCopyTopScore('Sinta');
    setCopyNestedSkill('Rust');

    if (copyMode === 'alias') {
      setOrigTopScore('Sinta');
      setOrigNestedSkill('Rust');
    } else if (copyMode === 'shallow') {
      // Top-level aman, namun nested array/dict ikut terhubung!
      setOrigTopScore('Rani');
      setOrigNestedSkill('Rust');
    } else {
      // Deep copy: 100% terisolasi
      setOrigTopScore('Rani');
      setOrigNestedSkill('Python');
    }
  };

  const handleResetCopy = () => {
    setIsMutated(false);
    setOrigTopScore('Rani');
    setOrigNestedSkill('Python');
    setCopyTopScore('Rani');
    setCopyNestedSkill('Python');
  };

  const VALID_DICT: Record<string, string> = {
    nim: '1126001',
    nama: 'Rani',
    ipk: '3.85',
  };
  const keyExists = Object.prototype.hasOwnProperty.call(VALID_DICT, lookupKey.trim());

  return (
    <div className="w-full rounded-3xl border-2 border-rose-500/30 dark:border-rose-500/20 bg-card dark:bg-slate-950 p-5 md:p-8 shadow-xl dark:shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-border/70">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-400 font-mono text-xs font-bold border border-rose-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Laboratorium 4: Klinik Jebakan Memori Asosiatif</span>
          </div>
          <h3 className="text-xl md:text-2xl font-black text-slate-900 dark:text-slate-100">
            KeyError, Unhashable Key, &amp; Shallow vs Deep Copy
          </h3>
        </div>

        <div className="flex items-center rounded-xl bg-slate-100 dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setLangTab('python')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
              langTab === 'python' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-400'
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

      {/* Klinik 1 & 2 Berdampingan */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Klinik 1: KeyError vs undefined */}
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-border space-y-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-black text-rose-700 dark:text-rose-400">
              <AlertTriangle className="w-4 h-4" />
              <span>Jebakan #1: Key Tidak Ditemukan</span>
            </span>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
              Key: &quot;nim&quot;, &quot;nama&quot;, &quot;ipk&quot;
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {['nama', 'ipk', 'alamat', 'telepon'].map((k) => (
              <button
                type="button"
                key={k}
                onClick={() => setLookupKey(k)}
                className={`px-3 py-1 rounded-lg border font-mono text-xs font-bold cursor-pointer ${
                  lookupKey === k
                    ? 'bg-indigo-600 text-white border-indigo-500'
                    : 'bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-border'
                }`}
              >
                &quot;{k}&quot;
              </button>
            ))}
          </div>

          <div className="space-y-2 text-xs">
            <div className={`p-3 rounded-xl border font-mono font-bold ${
              keyExists
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-300'
                : 'bg-rose-500/10 border-rose-500/30 text-rose-800 dark:text-rose-300'
            }`}>
              {keyExists ? (
                <span>
                  Akses Langsung mhs[&quot;{lookupKey}&quot;] &rarr; &quot;{VALID_DICT[lookupKey]}&quot; (Valid)
                </span>
              ) : langTab === 'python' ? (
                <span>
                  Akses Langsung mhs[&quot;{lookupKey}&quot;] &rarr; KeyError: &apos;{lookupKey}&apos; (Program CRASH!)
                </span>
              ) : (
                <span>
                  Akses Langsung mhs[&quot;{lookupKey}&quot;] &rarr; undefined (Silent Bug!)
                </span>
              )}
            </div>

            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-900 dark:text-emerald-200 font-mono text-[11px] font-bold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                {langTab === 'python'
                  ? `Solusi Aman: mhs.get("${lookupKey}", "N/A") -> "${keyExists ? VALID_DICT[lookupKey] : 'N/A'}"`
                  : `Solusi Aman: mhs["${lookupKey}"] ?? "N/A" -> "${keyExists ? VALID_DICT[lookupKey] : 'N/A'}"`}
              </span>
            </div>
          </div>
        </div>

        {/* Klinik 2: Syarat Hashable Key (List dilarang, Tuple boleh) */}
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-border space-y-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-black text-amber-700 dark:text-amber-400">
              <KeyRound className="w-4 h-4" />
              <span>Jebakan #2: Syarat Kunci Hashable</span>
            </span>
            <div className="flex p-0.5 rounded-lg bg-white dark:bg-slate-950 border border-border text-[11px] font-bold">
              <button
                type="button"
                onClick={() => setKeyCandidate('list')}
                className={`px-2.5 py-1 rounded cursor-pointer ${
                  keyCandidate === 'list' ? 'bg-rose-600 text-white' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Kunci List [...]
              </button>
              <button
                type="button"
                onClick={() => setKeyCandidate('tuple')}
                className={`px-2.5 py-1 rounded cursor-pointer ${
                  keyCandidate === 'tuple' ? 'bg-emerald-600 text-white' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Kunci Tuple (...)
              </button>
            </div>
          </div>

          <pre className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-border font-mono text-xs text-slate-900 dark:text-slate-100 overflow-x-auto">
            {keyCandidate === 'list'
              ? langTab === 'python'
                ? `lokasi = { [-8.2, 114.3]: "Banyuwangi" }`
                : `// Key Object di JS otomatis terkonversi ke string "-8.2,114.3"\n// Namun di Map JS, dua array [-8.2, 114.3] punya referensi berbeda!`
              : langTab === 'python'
              ? `lokasi = { (-8.2, 114.3): "Banyuwangi" }`
              : `const lokasi = { "-8.2,114.3": "Banyuwangi" }; // String key stabil`}
          </pre>

          <div className={`p-3 rounded-xl border text-xs font-bold flex items-start gap-2 ${
            keyCandidate === 'list'
              ? 'bg-rose-500/10 border-rose-500/30 text-rose-800 dark:text-rose-200'
              : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-200'
          }`}>
            {keyCandidate === 'list' ? (
              <>
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                <span>
                  {langTab === 'python'
                    ? "TypeError: unhashable type: 'list' — List bisa berubah isi sehingga hash-nya tidak stabil, mutlak ditolak sebagai Key Dictionary maupun anggota Set!"
                    : 'Di JavaScript, Object memaksa key jadi string ("-8.2,114.3"), sedangkan di Python List langsung ditolak dengan TypeError karena mutable.'}
                </span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                <span>
                  Tuple bersifat <strong>immutable (stabil)</strong> sehingga nilai <em>hash</em>-nya tetap! Itulah salah satu kegunaan strategis Tuple (25% Bab 11) sebagai kunci Dictionary/Set.
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Klinik 3: Aliasing vs Shallow Copy (.copy) vs Deep Copy pada Nested Dictionary */}
      <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-border space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-black text-indigo-800 dark:text-indigo-300">
              <Copy className="w-4 h-4" />
              <span>Jebakan #3: Aliasing vs Shallow Copy vs Deep Copy pada Nested Dictionary</span>
            </span>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
              Uji dampak mutasi <code className="font-mono font-bold">salinan[&quot;nama&quot;] = &quot;Sinta&quot;</code> dan{' '}
              <code className="font-mono font-bold">salinan[&quot;skill&quot;][0] = &quot;Rust&quot;</code> terhadap data asli!
            </p>
          </div>

          <div className="flex flex-wrap p-1 rounded-xl bg-white dark:bg-slate-950 border border-border text-xs font-bold gap-1">
            <button
              type="button"
              onClick={() => {
                setCopyMode('alias');
                handleResetCopy();
              }}
              className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                copyMode === 'alias' ? 'bg-rose-600 text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Alias (=)
            </button>
            <button
              type="button"
              onClick={() => {
                setCopyMode('shallow');
                handleResetCopy();
              }}
              className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                copyMode === 'shallow' ? 'bg-amber-600 text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Shallow (.copy / &#123;...a&#125;)
            </button>
            <button
              type="button"
              onClick={() => {
                setCopyMode('deep');
                handleResetCopy();
              }}
              className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                copyMode === 'deep' ? 'bg-emerald-600 text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Deep Copy
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
          <div className="p-4 rounded-xl bg-white dark:bg-slate-950 border-2 border-indigo-400/50 space-y-1.5">
            <div className="flex items-center justify-between text-indigo-700 dark:text-indigo-300 font-black">
              <span>asli (Data Utama)</span>
              {isMutated && copyMode !== 'deep' && (
                <span className="text-[10px] px-2 py-0.5 rounded bg-rose-500/15 text-rose-700 dark:text-rose-300 flex items-center gap-1">
                  <Link2 className="w-3 h-3" /> Ikut Berubah!
                </span>
              )}
            </div>
            <div>&quot;nama&quot;: <span className="font-black text-sky-700 dark:text-sky-300">&quot;{origTopScore}&quot;</span></div>
            <div>&quot;skill&quot;: [<span className="font-black text-rose-700 dark:text-rose-300">&quot;{origNestedSkill}&quot;</span>, &quot;SQL&quot;]</div>
          </div>

          <div className="p-4 rounded-xl bg-white dark:bg-slate-950 border-2 border-purple-400/50 space-y-1.5">
            <div className="text-purple-700 dark:text-purple-300 font-black">salinan (Yang Diedit)</div>
            <div>&quot;nama&quot;: <span className="font-black text-sky-700 dark:text-sky-300">&quot;{copyTopScore}&quot;</span></div>
            <div>&quot;skill&quot;: [<span className="font-black text-rose-700 dark:text-rose-300">&quot;{copyNestedSkill}&quot;</span>, &quot;SQL&quot;]</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleMutateClone}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer shadow-xs"
          >
            Jalankan Mutasi pada `salinan`
          </button>
          <button
            type="button"
            onClick={handleResetCopy}
            className="px-3 py-2 rounded-xl bg-white dark:bg-slate-950 border border-border text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>

          <div className="flex-1 min-w-[240px] flex items-center gap-2 text-xs font-mono text-slate-700 dark:text-slate-300">
            <Code2 className="w-4 h-4 text-indigo-600 shrink-0" />
            <span>
              {copyMode === 'alias'
                ? 'salinan = asli  # 100% terikat pointer sama'
                : copyMode === 'shallow'
                ? langTab === 'python'
                  ? 'salinan = asli.copy()  # Level-1 aman, nested list masih terhubung!'
                  : 'let salinan = { ...asli }; // Level-1 aman, nested array masih terhubung!'
                : langTab === 'python'
                ? 'import copy; salinan = copy.deepcopy(asli)  # 100% terisolasi aman!'
                : 'let salinan = structuredClone(asli); // 100% terisolasi aman!'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
