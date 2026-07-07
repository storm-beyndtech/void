import { Activity, BadgeCheck, TimerReset, Waves } from "lucide-react";
import { AnimatedWave } from "@/components/animated-wave";
import { IconBadge } from "@/components/ui/icon-badge";

const precisionMetrics = [
  {
    value: "14",
    label: "transfer types",
    body: "Stablecoin, OTC, bank, mobile, and treasury.",
    icon: Activity,
  },
  {
    value: "340ms",
    label: "response target",
    body: "Fast enough for the core product path.",
    icon: TimerReset,
  },
  {
    value: "99.96%",
    label: "routing availability",
    body: "Available enough to trust in live flow.",
    icon: BadgeCheck,
  },
];

const pulseNotes = [
  { label: "Winner", value: "Circle / Bank NGN" },
  { label: "Fallback", value: "OTC / Mobile NGN" },
  { label: "State", value: "corridor healthy" },
];

export function MetricsSection() {
  return (
    <section className="section-shell relative py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[0.78fr_0.22fr] lg:items-end">
          <div>
            <span className="inline-flex items-center gap-3 font-mono text-sm text-white/45">
              <span className="h-px w-10 bg-white/18" />
              Live metrics
            </span>
            <h2 className="mt-6 font-display text-[clamp(2.1rem,5vw,4.2rem)] leading-[0.98] tracking-[-0.055em] text-white">
              Precision as product proof.
            </h2>
          </div>
          <p className="max-w-sm text-[0.98rem] leading-7 text-white/58">
            Timing and coverage belong in the interface.
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-[0.72fr_0.28fr]">
          <div className="grid gap-4 md:grid-cols-3">
            {precisionMetrics.map((metric) => (
              <div
                key={metric.label}
                className="border border-white/10 bg-white/[0.02] p-6 sm:p-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <IconBadge icon={metric.icon} tone="subtle" />
                </div>
                <p className="font-display text-[clamp(2.6rem,5vw,5rem)] leading-none tracking-[-0.07em] text-white">
                  {metric.value}
                </p>
                <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-white/40">
                  {metric.label}
                </p>
                <p className="mt-4 text-sm leading-6 text-white/58">
                  {metric.body}
                </p>
              </div>
            ))}
          </div>

          <div className="relative overflow-hidden border border-black/10 bg-[#f1ede4] p-6 text-black shadow-[0_24px_60px_rgba(0,0,0,0.08)]">
            <div className="pointer-events-none absolute inset-0 opacity-30">
              <AnimatedWave theme="dark" />
            </div>
            <div className="relative">
              <div className="flex items-center gap-3">
                <IconBadge icon={Waves} tone="light" />
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-black/42">
                  Corridor pulse
                </p>
              </div>
              <h3 className="mt-4 max-w-[11ch] font-display text-[1.85rem] leading-[1] tracking-[-0.045em] text-black sm:text-[2.2rem]">
                Watch the surface breathe.
              </h3>
              <p className="mt-4 text-[0.98rem] leading-7 text-black/66">
                A light card can still carry signal when the motion stays calm.
              </p>

              <div className="mt-8 grid gap-3">
                {pulseNotes.map((note) => (
                  <div
                    key={note.label}
                    className="flex items-center justify-between gap-4 border border-black/10 bg-white/70 px-4 py-3"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-black/42">
                      {note.label}
                    </p>
                    <p className="text-right text-sm text-black/78">{note.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
