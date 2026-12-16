"use client";

import React, { useState, useRef, useEffect, useCallback } from 'react';

export type DictTokenKind = 'key' | 'colon' | 'value' | 'comma';

interface DictSyntaxTokenProps {
  kind: DictTokenKind;
  children: React.ReactNode;
  lang?: 'python' | 'javascript';
  customTitle?: string;
  customDesc?: string;
  className?: string;
}

const TOOLTIP_WIDTH = 224; // w-56
const SAFE_MARGIN = 16;

const TOKEN_META: Record<
  DictTokenKind,
  {
    badge: string;
    pillClass: string;
    tooltipBorder: string;
    badgeColor: string;
    defaultDesc: (lang: 'python' | 'javascript') => string;
  }
> = {
  key: {
    badge: 'KEY (Kunci Unik)',
    pillClass:
      'px-1.5 py-0.5 rounded bg-indigo-600/12 dark:bg-indigo-500/25 hover:bg-indigo-600/25 text-indigo-800 dark:text-indigo-200 border border-indigo-500/25 hover:border-indigo-500 font-black',
    tooltipBorder: 'border-indigo-500',
    badgeColor: 'bg-indigo-600 text-white',
    defaultDesc: (lang) =>
      lang === 'python'
        ? 'Kunci/label unik untuk memanggil data. Pada Python Dictionary, key bertipe teks wajib ditulis dalam tanda kutip ("...").'
        : 'Kunci/properti unik untuk memanggil data. Pada Object JavaScript, key boleh ditulis tanpa kutip (misal nim:) atau dengan kutip.',
  },
  colon: {
    badge: 'TITIK DUA ( : )',
    pillClass:
      'px-1.5 py-0.5 mx-0.5 rounded bg-amber-500/15 dark:bg-amber-500/20 hover:bg-amber-500/30 text-amber-800 dark:text-amber-200 border border-amber-500/30 hover:border-amber-500 font-black',
    tooltipBorder: 'border-amber-500',
    badgeColor: 'bg-amber-600 text-white',
    defaultDesc: () =>
      'Pemisah sekaligus penghubung antara KEY (di sebelah kiri) dan VALUE (di sebelah kanan) dalam satu pasangan entri.',
  },
  value: {
    badge: 'VALUE (Nilai Data)',
    pillClass:
      'px-1.5 py-0.5 rounded bg-emerald-600/12 dark:bg-emerald-500/25 hover:bg-emerald-600/25 text-emerald-800 dark:text-emerald-200 border border-emerald-500/25 hover:border-emerald-500 font-bold',
    tooltipBorder: 'border-emerald-500',
    badgeColor: 'bg-emerald-600 text-white',
    defaultDesc: () =>
      'Isi atau nilai data yang disimpan dan diambil lewat Key-nya. Nilainya boleh berupa string, angka, boolean, list, maupun kamus lain.',
  },
  comma: {
    badge: 'KOMA ( , )',
    pillClass:
      'px-1.5 py-0.5 ml-0.5 rounded bg-rose-500/12 dark:bg-rose-500/20 hover:bg-rose-500/30 text-rose-700 dark:text-rose-300 border border-rose-500/25 hover:border-rose-500 font-black',
    tooltipBorder: 'border-rose-500',
    badgeColor: 'bg-rose-600 text-white',
    defaultDesc: () =>
      'Pemisah antar elemen pasangan Key : Value di dalam Dictionary / Object agar komputer tahu batas ke entri berikutnya.',
  },
};

/**
 * Token kode Dictionary/Object interaktif dengan tooltip adaptif yang selalu aman di dalam batas layar
 * meskipun berada di dalam kotak kode yang sedang diperbesar 1.5x untuk proyektor.
 */
export default function DictSyntaxToken({
  kind,
  children,
  lang = 'python',
  customTitle,
  customDesc,
  className = '',
}: DictSyntaxTokenProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [pos, setPos] = useState({ shiftX: 0, arrowOffsetX: 0 });
  const triggerRef = useRef<HTMLSpanElement | null>(null);
  const meta = TOKEN_META[kind];

  const updatePlacement = useCallback(() => {
    const el = triggerRef.current;
    if (!el || typeof window === 'undefined') return;

    const rect = el.getBoundingClientRect();
    const scale = el.offsetWidth > 0 ? rect.width / el.offsetWidth : 1;
    const visualTooltipW = TOOLTIP_WIDTH * scale;
    const tokenCenterX = rect.left + rect.width / 2;

    const idealLeft = tokenCenterX - visualTooltipW / 2;
    const maxLeft = Math.max(SAFE_MARGIN, window.innerWidth - visualTooltipW - SAFE_MARGIN);
    const clampedLeft = Math.min(Math.max(idealLeft, SAFE_MARGIN), maxLeft);

    const shiftLocalPx = (clampedLeft - idealLeft) / scale;
    const clampedArrowOffset = Math.max(
      -(TOOLTIP_WIDTH / 2 - 16),
      Math.min(TOOLTIP_WIDTH / 2 - 16, -shiftLocalPx)
    );

    setPos({
      shiftX: shiftLocalPx,
      arrowOffsetX: clampedArrowOffset,
    });
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    // Perbarui ulang saat transisi zoom 1.5x (300ms) berlangsung & selesai
    const t1 = setTimeout(updatePlacement, 60);
    const t2 = setTimeout(updatePlacement, 170);
    const t3 = setTimeout(updatePlacement, 320);
    window.addEventListener('resize', updatePlacement);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      window.removeEventListener('resize', updatePlacement);
    };
  }, [isOpen, updatePlacement]);

  const handleOpen = () => {
    updatePlacement();
    setIsOpen(true);
  };

  return (
    <span
      ref={triggerRef}
      tabIndex={0}
      onMouseEnter={handleOpen}
      onMouseLeave={() => setIsOpen(false)}
      onFocus={handleOpen}
      onBlur={() => setIsOpen(false)}
      className={`relative inline-flex items-center cursor-help transition-colors outline-none ${meta.pillClass} ${className}`}
    >
      {children}

      {isOpen && (
        <span
          role="tooltip"
          style={{
            width: `${TOOLTIP_WIDTH}px`,
            left: '50%',
            transform: `translateX(calc(-50% + ${pos.shiftX}px))`,
          }}
          className={`pointer-events-none absolute bottom-full mb-2 z-[90] p-2.5 rounded-xl bg-white dark:bg-slate-900 border-2 ${meta.tooltipBorder} shadow-2xl whitespace-normal text-left font-sans`}
        >
          <span className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-black tracking-wide mb-1 ${meta.badgeColor}`}>
            {customTitle || meta.badge}
          </span>
          <span className="block text-[11px] font-semibold leading-snug text-slate-700 dark:text-slate-200">
            {customDesc || meta.defaultDesc(lang)}
          </span>
          <span
            style={{ left: `calc(50% + ${pos.arrowOffsetX}px)` }}
            className={`absolute top-full -mt-1.5 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-white dark:bg-slate-900 border-r-2 border-b-2 ${meta.tooltipBorder}`}
          />
        </span>
      )}
    </span>
  );
}
