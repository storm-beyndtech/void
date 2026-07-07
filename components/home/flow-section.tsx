import { BadgeCheck, Radar, SendHorizontal } from "lucide-react";
import { FlowGraphic } from "@/components/motion-graphics";
import { IconBadge } from "@/components/ui/icon-badge";

const flowSteps = [
  {
    number: "01",
    title: "Capture the request",
    subtitle: "Amount, corridor, and mode.",
    code: `POST /v1/route
{
  amount: 12450,
  from: "USD",
  to: "NGN"
}`,
    visual: "request" as const,
    icon: SendHorizontal,
  },
  {
    number: "02",
    title: "Rank live rails",
    subtitle: "Score live rails in real time.",
    code: `score =
  fee
  + latency
  + reliability
  + corridor_health`,
    visual: "rank" as const,
    icon: Radar,
  },
  {
    number: "03",
    title: "Return the proof",
    subtitle: "Ship the winner with backups.",
    code: `{
  winner,
  fallbacks,
  decisionMs,
  metadata
}`,
    visual: "settle" as const,
    icon: BadgeCheck,
  },
];

export function FlowSection() {
  return (
    <section
      id="flow"
      className="section-shell relative border-y border-white/10 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[0.74fr_0.26fr] lg:items-end">
          <div>
            <span className="inline-flex items-center gap-3 font-mono text-sm text-white/45">
              <span className="h-px w-10 bg-white/18" />
              Process
            </span>
            <h2 className="mt-6 font-display text-[clamp(2.1rem,5vw,4.2rem)] leading-[0.98] tracking-[-0.055em] text-white">
              Request. Rank. Settle.
            </h2>
          </div>
          <p className="max-w-sm text-[0.98rem] leading-7 text-white/58">
            Show the mechanics, then get out of the way.
          </p>
        </div>

        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          {flowSteps.map((step, index) => {
            const highlighted = index === 1;
            return (
              <div
                key={step.number}
                className={`border p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-8 lg:p-10 ${
                  highlighted
                    ? "border-black/10 bg-[#f1ede4] text-black shadow-[0_24px_60px_rgba(0,0,0,0.08)]"
                    : "border-white/10 bg-black/52 text-white"
                }`}
              >
                <div
                  className={`flex h-36 items-center justify-center border sm:h-40 ${
                    highlighted
                      ? "border-black/10 bg-white/70 text-black"
                      : "border-white/10 bg-white/[0.02] text-white"
                  }`}
                >
                  <div className="h-24 w-full max-w-[11rem] sm:h-28 sm:max-w-[12rem]">
                    <FlowGraphic kind={step.visual} />
                  </div>
                </div>
                <div className="mt-8 flex items-center gap-4">
                  <IconBadge
                    icon={step.icon}
                    tone={highlighted ? "light" : "subtle"}
                  />
                  <span
                    className={`font-display text-5xl tracking-[-0.05em] ${
                      highlighted ? "text-black/20" : "text-white/22"
                    }`}
                  >
                    {step.number}
                  </span>
                  <span
                    className={`h-px flex-1 ${
                      highlighted ? "bg-black/12" : "bg-white/12"
                    }`}
                  />
                </div>
                <h3 className="mt-7 font-display text-[1.6rem] leading-[1] tracking-[-0.04em] sm:text-[1.95rem]">
                  {step.title}
                </h3>
                <p
                  className={`mt-4 max-w-md text-[0.98rem] leading-7 ${
                    highlighted ? "text-black/62" : "text-white/56"
                  }`}
                >
                  {step.subtitle}
                </p>
                <pre
                  className={`mt-8 overflow-x-auto border p-4 font-mono text-[12px] leading-7 ${
                    highlighted
                      ? "border-black/10 bg-white/72 text-black/76"
                      : "border-white/10 bg-white/[0.02] text-white/72"
                  }`}
                >
                  {step.code}
                </pre>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
