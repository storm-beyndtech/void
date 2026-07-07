"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Box, FileJson, ShieldCheck, Waypoints } from "lucide-react";
import { AnimatedWave } from "@/components/animated-wave";
import { ApiTabGraphic } from "@/components/motion-graphics";
import { IconBadge } from "@/components/ui/icon-badge";

const codeExamples = [
  {
    label: "Install",
    code: `npm install @voeid/sdk

# or
pnpm add @voeid/sdk`,
    assets: [
      { label: "Package", value: "@voeid/sdk" },
      { label: "Runtime", value: "Node / Edge" },
      { label: "Surface", value: "TypeScript first" },
    ],
    description: "Start small. The SDK stays narrow and typed.",
    icon: Box,
  },
  {
    label: "Request",
    code: `import { route } from "@voeid/sdk";

const ranked = await route({
  amount: 12450,
  from: "USD",
  to: "NGN",
  mode: "ranked",
  markupBps: 50,
});`,
    assets: [
      { label: "Endpoint", value: "POST /v1/route" },
      { label: "Mode", value: "ranked" },
      { label: "Inputs", value: "amount / from / to" },
    ],
    description: "One request captures intent and posture.",
    icon: FileJson,
  },
  {
    label: "Response",
    code: `{
  winner: {
    rail: "circle_usdc_bank_ngn",
    latency: "2.4s",
    feePct: 0.15
  },
  fallbacks: 4,
  decisionMs: 340
}`,
    assets: [
      { label: "Winner", value: "live path" },
      { label: "Fallbacks", value: "included" },
      { label: "Decision", value: "340ms" },
    ],
    description: "The output keeps the proof attached.",
    icon: Waypoints,
  },
];

const contractNotes = [
  {
    label: "Typed request surface",
    description: "One route request from sandbox to prod.",
    icon: FileJson,
  },
  {
    label: "Ranked response shape",
    description: "Return the winner plus real backups.",
    icon: Waypoints,
  },
  {
    label: "Operational metadata",
    description: "Expose fee, latency, and posture.",
    icon: ShieldCheck,
  },
  {
    label: "Low-friction integration",
    description: "Use HTTP or the SDK. Keep it narrow.",
    icon: Box,
  },
];

const codeAnimationStyles = `
  .dev-code-line {
    opacity: 0;
    transform: translateX(-10px);
    animation: devLineReveal 0.42s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }

  @keyframes devLineReveal {
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  .dev-code-char {
    opacity: 0;
    filter: blur(8px);
    animation: devCharReveal 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }

  @keyframes devCharReveal {
    to {
      opacity: 1;
      filter: blur(0);
    }
  }

  .tab-progress {
    transform-origin: left;
    animation: tabProgress 4.2s linear forwards;
  }

  @keyframes tabProgress {
    from {
      transform: scaleX(0);
    }
    to {
      transform: scaleX(1);
    }
  }

  .asset-stage {
    opacity: 0;
    transform: translateY(12px) scale(0.985);
    animation: assetStageIn 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }

  @keyframes assetStageIn {
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
`;

export function DeveloperApiSection() {
  const [activeTab, setActiveTab] = useState(1);
  const [copied, setCopied] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveTab((current) => (current + 1) % codeExamples.length);
    }, 4200);

    return () => window.clearInterval(interval);
  }, [isPaused]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(codeExamples[activeTab].code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="developers"
      className="section-shell relative overflow-hidden border-y border-white/10 py-24 lg:py-32"
    >
      <style dangerouslySetInnerHTML={{ __html: codeAnimationStyles }} />
      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.76fr_1.24fr] lg:items-start lg:gap-16">
          <div>
            <span className="mb-6 inline-flex items-center gap-3 font-mono text-sm text-white/48">
              <span className="h-px w-8 bg-white/18" />
              Developer API
            </span>
            <h2 className="font-display text-[clamp(2.1rem,5vw,4.2rem)] leading-[0.98] tracking-[-0.05em] text-white">
              Route from the API.
            </h2>
            <p className="mt-7 max-w-lg text-[0.98rem] leading-7 text-white/60">
              Keep the request typed, the result ranked, and the proof attached.
            </p>

            <div className="mt-12 grid gap-x-8 gap-y-8 border-t border-white/10 pt-6 sm:grid-cols-2">
              {contractNotes.map((note, index) => (
                <div
                  key={note.label}
                  className="border-t border-white/10 pt-4 first:border-t-0 first:pt-0 sm:first:border-t sm:first:pt-4"
                >
                  <div className="flex items-start gap-4">
                    <IconBadge icon={note.icon} tone="subtle" />
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/28">
                        0{index + 1}
                      </span>
                      <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/68">
                        {note.label}
                      </p>
                      <p className="mt-2 max-w-sm text-sm leading-6 text-white/54">
                        {note.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="lg:sticky lg:top-28"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="overflow-hidden border border-white/10 bg-[#0b0b0d]">
              <div className="grid gap-3 border-b border-white/10 px-4 py-4 sm:flex sm:flex-wrap sm:items-center">
                <div className="flex flex-wrap items-center gap-2">
                  {codeExamples.map((example, index) => (
                    <button
                      key={example.label}
                      type="button"
                      onClick={() => setActiveTab(index)}
                      className={`group relative overflow-hidden rounded-full px-3 py-2 font-mono text-[12px] uppercase tracking-[0.16em] transition-colors duration-300 ${
                        activeTab === index
                          ? "bg-white/[0.06] text-white"
                          : "text-white/42 hover:text-white/78"
                      }`}
                    >
                      {example.label}
                      <span className="absolute inset-x-0 -bottom-2 h-px bg-white/10" />
                      {activeTab === index ? (
                        <span
                          key={`${example.label}-${activeTab}`}
                          className="tab-progress absolute inset-x-0 -bottom-2 h-px bg-white"
                        />
                      ) : null}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="w-full border border-white/10 px-4 py-2 font-mono text-[12px] uppercase tracking-[0.14em] text-white/52 transition-colors hover:text-white sm:ml-auto sm:w-auto"
                >
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="grid xl:grid-cols-[0.58fr_0.42fr]">
                <div className="min-h-[280px] border-b border-white/10 bg-black p-5 sm:p-6 xl:border-b-0 xl:border-r xl:p-8">
                  <pre className="overflow-x-auto font-mono text-[12px] leading-7 text-white/78 sm:text-sm sm:leading-8">
                    {codeExamples[activeTab].code.split("\n").map((line, lineIndex) => (
                      <div
                        key={`${activeTab}-${lineIndex}`}
                        className="dev-code-line"
                        style={{ animationDelay: `${lineIndex * 90}ms` }}
                      >
                        <span className="inline-flex">
                          {line.split("").map((char, charIndex) => (
                            <span
                              key={`${activeTab}-${lineIndex}-${charIndex}`}
                              className="dev-code-char"
                              style={{
                                animationDelay: `${lineIndex * 90 + charIndex * 12}ms`,
                              }}
                            >
                              {char === " " ? "\u00A0" : char}
                            </span>
                          ))}
                        </span>
                      </div>
                    ))}
                  </pre>

                  <div className="mt-8 flex flex-wrap gap-x-4 gap-y-3 border-t border-white/10 pt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-white/42 sm:gap-x-6">
                    <span>post /v1/route</span>
                    <span>ranked mode</span>
                    <span>decision target / 340ms</span>
                  </div>
                </div>

                <div
                  key={codeExamples[activeTab].label}
                  className="relative overflow-hidden bg-[#f2eee6] p-5 text-black sm:p-6 xl:p-8"
                >
                  <div className="pointer-events-none absolute inset-0 opacity-24">
                    <AnimatedWave theme="dark" />
                  </div>

                <div
                  key={`asset-${codeExamples[activeTab].label}`}
                  className="asset-stage relative border border-black/10 bg-white/76 p-4"
                >
                    <div className="flex items-center justify-between gap-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-black/42">
                        Animated asset
                      </p>
                      <IconBadge
                        icon={codeExamples[activeTab].icon}
                        tone="light"
                        className="h-9 w-9"
                        size={15}
                      />
                    </div>
                    <div className="mx-auto mt-4 flex h-30 w-full max-w-[18rem] items-center justify-center text-black sm:h-36">
                      <ApiTabGraphic
                        kind={
                          codeExamples[activeTab].label as
                            | "Install"
                            | "Request"
                            | "Response"
                        }
                      />
                    </div>
                  </div>

                  <p className="relative mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-black/42">
                    {codeExamples[activeTab].label} surface
                  </p>
                  <p className="relative mt-3 text-[0.98rem] leading-7 text-black/68">
                    {codeExamples[activeTab].description}
                  </p>

                  <div className="relative mt-6 grid gap-4 border-t border-black/10 pt-5 sm:grid-cols-3">
                    {codeExamples[activeTab].assets.map((asset) => (
                      <div
                        key={`${codeExamples[activeTab].label}-${asset.label}`}
                        className="border-t border-black/10 pt-3 first:border-t-0 first:pt-0 sm:first:border-t sm:first:pt-3"
                      >
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-black/42">
                          {asset.label}
                        </p>
                        <p className="mt-2 text-sm text-black/78">{asset.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start gap-4 border-t border-white/10 px-4 py-4 font-mono text-[12px] uppercase tracking-[0.14em] text-white/44 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                  <Link href="/docs" className="transition-colors hover:text-white">
                    Read the docs
                  </Link>
                  <Link
                    href="/platform"
                    className="transition-colors hover:text-white"
                  >
                    Open the platform
                  </Link>
                </div>
                <span>{isPaused ? "tab cycle paused" : "tab cycle live"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
