import type { Metadata } from "next";
import Link from "next/link";
import { Cable, FileJson2, GitBranch, Radar } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { RouteProof } from "@/components/route-proof";
import { SiteFooter } from "@/components/site-footer";
import { IconBadge } from "@/components/ui/icon-badge";

const anatomy = [
  {
    label: "Ranking inputs",
    body: "Speed, fee, and rail health are scored at request time.",
    icon: Radar,
  },
  {
    label: "Response contract",
    body: "Return the ranked list and the reason it won.",
    icon: FileJson2,
  },
  {
    label: "Fallback posture",
    body: "Make the fallback obvious when a rail degrades.",
    icon: GitBranch,
  },
];

const fieldGroups = [
  {
    title: "Request fields",
    items: ["amount", "from", "to", "markup_bps", "mode"],
  },
  {
    title: "Returned route data",
    items: ["rail", "latency", "fee", "settlement path", "availability signal"],
  },
  {
    title: "Failure handling",
    items: ["timeout reason", "degraded rail state", "fallback candidate", "operator escalation"],
  },
];

export const metadata: Metadata = {
  title: "VŒID Docs",
  description: "Response anatomy for ranked payout path decisioning.",
};

export default function DocsPage() {
  return (
    <>
      <Navigation />
      <main className="flex-1 overflow-hidden pt-28">
        <section className="border-b border-(--void-border) pb-16">
          <div className="mx-auto grid max-w-[1440px] gap-10 px-6 lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.8fr)] lg:px-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--void-muted)]">
                Docs / response anatomy
              </p>
              <h1 className="mt-6 max-w-[11ch] font-display text-[clamp(2.35rem,6vw,4.7rem)] leading-[0.94] tracking-[-0.05em] text-[var(--void-heading)]">
                Response as contract.
              </h1>
              <p className="mt-5 max-w-2xl text-[0.98rem] leading-7 text-[var(--void-text)]">
                Start with the response shape. If developers cannot inspect the decision, the claim does not matter.
              </p>
            </div>

            <div className="grid gap-px border border-(--void-border) bg-[var(--void-border)] self-start">
              <div className="bg-[var(--void-black)] px-5 py-4">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--void-muted)]">
                  Endpoint
                </p>
                <p className="mt-3 text-sm uppercase tracking-[0.16em] text-[var(--void-heading)]">
                  POST /v1/route
                </p>
              </div>
              <div className="bg-[var(--void-black)] px-5 py-4">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--void-muted)]">
                  Use case
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--void-text)]">
                  Return ranked payout paths for a single corridor request with
                  explicit tradeoffs across speed, fee, and fallback posture.
                </p>
              </div>
              <div className="bg-[var(--void-black)] px-5 py-4">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--void-muted)]">
                  Output
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--void-text)]">
                  Ranked route list, route metadata, and the active route detail
                  required for logging, UI display, or operator review.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-(--void-border) py-20 lg:py-24">
          <div className="mx-auto grid max-w-[1440px] gap-12 px-6 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:px-10">
            <div className="space-y-8">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--void-muted)]">
                  Interactive proof
                </p>
                <div className="mt-4 flex items-center gap-4">
                  <IconBadge icon={Cable} tone="subtle" />
                  <h2 className="max-w-[12ch] font-display text-[clamp(1.8rem,4vw,3rem)] leading-[0.98] tracking-[-0.05em] text-[var(--void-heading)]">
                    Inspect the ranked result.
                  </h2>
                </div>
              </div>

              <div className="grid gap-4">
                {anatomy.map((item) => (
                  <div
                    key={item.label}
                    className="border border-(--void-border) bg-[var(--void-surface)]/60 p-5"
                  >
                    <div className="flex items-start gap-4">
                      <IconBadge icon={item.icon} tone="subtle" className="h-9 w-9" size={15} />
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--void-heading)]">
                          {item.label}
                        </p>
                        <p className="mt-3 text-sm leading-6 text-[var(--void-text)]">
                          {item.body}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <RouteProof />
          </div>
        </section>

        <section className="border-b border-(--void-border) py-20 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
            <div className="mb-10">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--void-muted)]">
                Contract surface
              </p>
              <h2 className="mt-4 font-display text-[clamp(1.8rem,4vw,3rem)] leading-[0.98] tracking-[-0.05em] text-[var(--void-heading)]">
                Route data that carries the claim.
              </h2>
            </div>

            <div className="grid gap-px overflow-hidden border border-(--void-border) bg-[var(--void-border)] lg:grid-cols-3">
              {fieldGroups.map((group) => (
                <div key={group.title} className="bg-[var(--void-black)] px-6 py-6">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--void-muted)]">
                    {group.title}
                  </p>
                  <div className="mt-5 space-y-3">
                    {group.items.map((item) => (
                      <div
                        key={item}
                        className="border border-(--void-border) bg-[var(--void-surface)]/55 px-4 py-3 text-[12px] uppercase tracking-[0.16em] text-[var(--void-heading)]"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-24">
          <div className="mx-auto grid max-w-[1440px] gap-px border border-(--void-border) bg-[var(--void-border)] px-0 lg:grid-cols-2 lg:px-0">
            <Link
              href="/"
              className="bg-[var(--void-black)] px-6 py-8 transition-colors duration-150 hover:bg-[var(--void-surface)] lg:px-8 lg:py-10"
            >
              <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--void-muted)]">
                Back to landing
              </p>
              <p className="mt-4 font-display text-[1.8rem] uppercase tracking-[0.06em] text-[var(--void-heading)]">
                See the home system
              </p>
              <p className="mt-4 max-w-lg text-sm leading-7 text-[var(--void-text)]">
                Return to the overview page and the corridor hero composition.
              </p>
            </Link>
            <Link
              href="/platform"
              className="bg-[var(--void-black)] px-6 py-8 transition-colors duration-150 hover:bg-[var(--void-surface)] lg:px-8 lg:py-10"
            >
              <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--void-muted)]">
                Operator posture
              </p>
              <p className="mt-4 font-display text-[1.8rem] uppercase tracking-[0.06em] text-[var(--void-heading)]">
                Open the platform view
              </p>
              <p className="mt-4 max-w-lg text-sm leading-7 text-[var(--void-text)]">
                Move from response anatomy into corridor coverage and control.
              </p>
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

