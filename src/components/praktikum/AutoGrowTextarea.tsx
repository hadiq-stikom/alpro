"use client";

import React, { useEffect, useRef, useCallback } from "react";

export interface AutoGrowTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  value: string;
}

/**
 * Textarea yang otomatis menyesuaikan tinggi terhadap seluruh isi teks
 * sehingga semua baris terbaca utuh tanpa scrollbar internal maupun resize manual.
 */
export default function AutoGrowTextarea({
  value,
  className = "",
  ...rest
}: AutoGrowTextareaProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const prevWidthRef = useRef<number>(0);

  const adjustHeight = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, []);

  useEffect(() => {
    adjustHeight();
  }, [value, adjustHeight]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        adjustHeight();
      });
    }

    if (typeof ResizeObserver === "undefined") return;
    prevWidthRef.current = el.clientWidth;
    const observer = new ResizeObserver(() => {
      if (el.clientWidth !== prevWidthRef.current) {
        prevWidthRef.current = el.clientWidth;
        adjustHeight();
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [adjustHeight]);

  return (
    <textarea
      ref={textareaRef}
      rows={1}
      value={value}
      onInput={adjustHeight}
      className={`overflow-hidden resize-none ${className}`}
      {...rest}
    />
  );
}
