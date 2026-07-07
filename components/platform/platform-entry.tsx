import Link from "next/link";
import { ArrowRight, Radar, Wrench } from "lucide-react";
import { LiveMarketBoard } from "@/components/platform/live-market-board";
import { IconBadge } from "@/components/ui/icon-badge";

export function PlatformEntry() {
  return (
    <div className="mx-auto max-w-[1640px] px-4 pb-12 sm:px-6 lg:px-8">
      <section className="grid gap-4 xl:grid-cols-[1.04fr_0.96fr]">
        <div className="platform-panel-strong rounded-[0.9rem] p-6 sm:p-8 lg:p-10">
          <p className="platform-kicker">Route workspace</p>
          <h1 className="mt-6 max-w-[14ch] text-[clamp(2.15rem,5.1vw,4rem)] leading-[0.94] tracking-[-0.06em] platform-heading">
            Enter the route surface.
          </h1>
          <p className="mt-4 max-w-md text-[0.96rem] leading-7 platform-copy">
            Builder shapes the contract. Operator watches the live corridor. Both rooms inherit the same route truth.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/platform/operator" className="platform-btn platform-btn-primary">
              Open operator
            </Link>
            <Link href="/platform/builder" className="platform-btn platform-btn-accent">
              Open builder
            </Link>
          </div>

          <div className="mt-12 grid gap-3 border-t border-(--platform-border) pt-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
            <p className="max-w-xl text-sm leading-6 platform-copy">
              Start in the room that matches the task. Builder holds the request surface. Operator holds corridor posture.
            </p>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] platform-subtle">
              2 mock endpoints
            </div>
          </div>
        </div>

        <LiveMarketBoard variant="compact" />
      </section>

      <section className="mt-4 grid gap-4 lg:grid-cols-2">
        <Link
          href="/platform/operator"
          className="platform-panel group rounded-[0.9rem] p-6 transition-transform duration-200 hover:-translate-y-0.5 sm:p-8"
        >
          <p className="platform-kicker">Operations</p>
          <div className="mt-5 flex items-center gap-4">
            <IconBadge icon={Radar} tone="subtle" />
            <h2 className="max-w-[14ch] text-[clamp(1.55rem,3vw,2.4rem)] leading-[1] tracking-[-0.05em] platform-heading">
              Live monitoring
            </h2>
          </div>
          <p className="mt-5 max-w-md text-sm leading-6 platform-copy">
            Corridor posture, intervention queue, and route theater in one room.
          </p>
          <div className="mt-8 flex items-center justify-between gap-4 border-t border-(--platform-border) pt-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] platform-subtle">
              monitoring dashboard
            </span>
            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] platform-heading">
              open
              <ArrowRight size={12} />
            </span>
          </div>
        </Link>

        <Link
          href="/platform/builder"
          className="platform-inverse-panel group rounded-[0.9rem] p-6 transition-transform duration-200 hover:-translate-y-0.5 sm:p-8"
        >
          <p className="platform-kicker">Development</p>
          <div className="mt-5 flex items-center gap-4">
            <IconBadge icon={Wrench} tone="signal" />
            <h2 className="max-w-[14ch] text-[clamp(1.55rem,3vw,2.4rem)] leading-[1] tracking-[-0.05em] platform-heading">
              Route configuration
            </h2>
          </div>
          <p className="mt-5 max-w-md text-sm leading-6 platform-copy">
            Request testing, ranked response proof, and contract design.
          </p>
          <div className="mt-8 flex items-center justify-between gap-4 border-t border-(--platform-border) pt-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] platform-subtle">
              configuration studio
            </span>
            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] platform-heading">
              open
              <ArrowRight size={12} />
            </span>
          </div>
        </Link>
      </section>
    </div>
  );
}
