"use client";

import { useMemo } from "react";
import { usePlatformSnapshot } from "@/components/platform/use-platform-snapshot";
import { operatorVolumeTrend } from "@/lib/platform/dashboard-content";

function buildPath(values: number[], width: number, height: number, padding: number) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = Math.max(max - min, 1);

  return values
    .map((value, index) => {
      const x = padding + (index / (values.length - 1)) * (width - padding * 2);
      const y =
        height - padding - ((value - min) / range) * (height - padding * 2);
      return `${index === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`;
    })
    .join(" ");
}

export function OperatorActivityChart() {
  const { snapshot } = usePlatformSnapshot();

  const chartPath = useMemo(
    () => buildPath(operatorVolumeTrend, 420, 180, 18),
    [],
  );

  return (
    <section className="platform-solid-panel rounded-[0.9rem] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="platform-kicker">Route pulse / 60 min</p>
          <h2 className="mt-3 text-[clamp(1.45rem,2.8vw,2.2rem)] leading-[0.98] tracking-[-0.05em] platform-heading">
            Flow stays visible.
          </h2>
        </div>
        <span className="platform-chip" data-tone="sky">
          live cadence
        </span>
      </div>

      <div className="mt-6 overflow-hidden rounded-[0.85rem] border border-white/10 bg-black/18 p-3 sm:p-4">
        <svg viewBox="0 0 420 180" className="h-[180px] w-full">
          <defs>
            <linearGradient id="routePulse" x1="0%" x2="100%" y1="0%" y2="0%">
              <stop offset="0%" stopColor="rgba(103,215,255,0.28)" />
              <stop offset="55%" stopColor="rgba(194,255,217,0.78)" />
              <stop offset="100%" stopColor="rgba(242,209,139,0.72)" />
            </linearGradient>
          </defs>
          {[0, 1, 2, 3].map((line) => (
            <line
              key={line}
              x1="0"
              y1={24 + line * 38}
              x2="420"
              y2={24 + line * 38}
              stroke="rgba(255,255,255,0.08)"
              strokeDasharray="4 8"
            />
          ))}
          <path d={chartPath} fill="none" stroke="url(#routePulse)" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {snapshot.pulses.map((pulse) => (
          <div key={pulse.label} className="rounded-[0.8rem] border border-white/10 bg-black/12 px-4 py-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/52">
              {pulse.label}
            </p>
            <p className="mt-3 text-[1.1rem] leading-none text-white">{pulse.value}</p>
            <p className="mt-2 text-sm leading-6 text-white/66">{pulse.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
