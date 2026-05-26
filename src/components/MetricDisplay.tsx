"use client";

import { useEffect, useRef } from "react";

function fmt(v: number, hasC: boolean, hasD: boolean): string {
  if (hasC) return Math.round(v).toLocaleString("en-US");
  if (hasD) return v.toFixed(1);
  return String(Math.round(v));
}

interface MetricDisplayProps {
  value: string;
  animate: boolean;
}

export default function MetricDisplay({ value, animate }: MetricDisplayProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!animate || !ref.current) return;
    const m = value.match(/^(\D*)([\d.,]+)(.*)$/);
    if (!m) {
      ref.current.textContent = value;
      return;
    }
    const pre = m[1], numStr = m[2], suf = m[3];
    const hasC = numStr.indexOf(",") >= 0;
    const hasD = numStr.indexOf(".") >= 0;
    const target = parseFloat(numStr.replace(/,/g, ""));
    const DUR = 900;
    let start: number | null = null;
    let raf: number;

    function tick(ts: number) {
      if (!start) start = ts;
      const p = Math.min((ts - start) / DUR, 1);
      const e = 1 - Math.pow(1 - p, 3);
      if (ref.current) ref.current.textContent = pre + fmt(target * e, hasC, hasD) + suf;
      if (p < 1) raf = requestAnimationFrame(tick);
    }
    if (ref.current) ref.current.textContent = pre + fmt(0, hasC, hasD) + suf;
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, animate]);

  return <div className="mv" ref={ref}>{!animate ? value : null}</div>;
}
