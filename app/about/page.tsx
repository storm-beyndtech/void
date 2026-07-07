import type { Metadata } from "next";
import Link from "next/link";
import { Eye, Layers3, Network, ShieldCheck } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { PageIntro } from "@/components/page-intro";
import { SiteFooter } from "@/components/site-footer";
import { IconBadge } from "@/components/ui/icon-badge";

const principles = [
  {
    title: "Readable route logic",
    body: "Keep rails, fallbacks, and timing visible.",
    icon: Eye,
  },
  {
    title: "Infrastructure tone",
    body: "Look like a live system, not soft SaaS.",
    icon: Layers3,
  },
  {
    title: "Corridor-first thinking",
    body: "Scope posture and failure by corridor.",
    icon: Network,
  },
];

const surfaces = [
  {
    label: "Product stance",
    value: "Expose the decision",
    body: "Route ranking is product, not plumbing.",
    tone: "dark",
  },
  {
    label: "Operational promise",
    value: "Fallbacks stay attached",
    body: "The next path should already be visible.",
    tone: "light",
  },
  {
    label: "Builder promise",
    value: "The contract stays narrow",
    body: "One route request. One ranked response.",
    tone: "dark",
  },
  {
    label: "Visual rule",
    value: "Minimal but not flat",
    body: "Stay restrained, but keep enough bite.",
    tone: "dark",
  },
];

export const metadata: Metadata = {
  title: "About",
  description: "Product stance and operating principles behind VŒID.",
};

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main className="flex-1 overflow-hidden">
        <PageIntro
          eyebrow="About / product stance"
          title="Keep the routing decision visible."
          description="If the route is core product infrastructure, it should stay readable to builders, operators, and finance teams."
          panelEyebrow="Operating thesis"
          panelTitle="The route should survive every handoff."
          panelBody="From product promise to API contract to operator tooling, the same path should stay inspectable."
          signals={[
            { label: "Surface", value: "ranked" },
            { label: "Mode", value: "corridor-first" },
            { label: "Bias", value: "explicit" },
          ]}
        />

        <section className="py-20 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
            <div className="mb-10 grid gap-8 lg:grid-cols-[0.76fr_0.24fr] lg:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--void-muted)]">
                  Core principles
                </p>
                <h2 className="mt-4 font-display text-[clamp(1.8rem,4vw,3.2rem)] leading-[0.98] tracking-[-0.05em] text-[var(--void-heading)]">
                  Built for teams that need route logic to stay legible.
                </h2>
              </div>
              <p className="text-sm leading-7 text-[var(--void-text)]">
                The visual system and the response contract should stay aligned.
              </p>
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              {principles.map((principle) => (
                <div
                  key={principle.title}
                  className="border border-(--void-border) bg-[var(--void-surface)]/70 p-6"
                >
                  <IconBadge icon={principle.icon} tone="subtle" />
                  <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--void-muted)]">
                    {principle.title}
                  </p>
                  <p className="mt-4 text-sm leading-6 text-[var(--void-text)]">
                    {principle.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-(--void-border) py-20 lg:py-24">
          <div className="mx-auto grid max-w-[1440px] gap-10 px-6 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:px-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--void-muted)]">
                Surface principles
              </p>
              <div className="mt-4 flex items-center gap-4">
                <IconBadge icon={ShieldCheck} tone="subtle" />
                <h2 className="max-w-[12ch] font-display text-[clamp(1.8rem,4vw,3rem)] leading-[0.98] tracking-[-0.05em] text-[var(--void-heading)]">
                  The page language should match the product.
                </h2>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {surfaces.map((surface) => (
                <div
                  key={surface.label}
                  className={`border p-6 ${
                    surface.tone === "light"
                      ? "border-black/10 bg-[#f2efe8] text-black"
                      : "border-(--void-border) bg-[var(--void-surface)]/72 text-white"
                  }`}
                >
                  <p
                    className={`font-mono text-[11px] uppercase tracking-[0.18em] ${
                      surface.tone === "light"
                        ? "text-black/42"
                        : "text-[var(--void-muted)]"
                    }`}
                  >
                    {surface.label}
                  </p>
                  <h3 className="mt-4 font-display text-[2rem] leading-[0.96] tracking-[-0.05em]">
                    {surface.value}
                  </h3>
                  <p
                    className={`mt-4 text-sm leading-7 ${
                      surface.tone === "light"
                        ? "text-black/68"
                        : "text-[var(--void-text)]"
                    }`}
                  >
                    {surface.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-24">
          <div className="mx-auto grid max-w-[1440px] gap-px border border-(--void-border) bg-[var(--void-border)] lg:grid-cols-2">
            <Link
              href="/docs"
              className="bg-[var(--void-black)] px-6 py-8 transition-colors duration-150 hover:bg-[var(--void-surface)] lg:px-8 lg:py-10"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--void-muted)]">
                Developer path
              </p>
              <p className="mt-4 font-display text-[1.8rem] leading-[0.96] tracking-[-0.05em] text-[var(--void-heading)]">
                Read the response contract
              </p>
              <p className="mt-4 max-w-lg text-sm leading-7 text-[var(--void-text)]">
                Move from product stance into the exact route-response shape.
              </p>
            </Link>
            <Link
              href="/contact"
              className="bg-[var(--void-black)] px-6 py-8 transition-colors duration-150 hover:bg-[var(--void-surface)] lg:px-8 lg:py-10"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--void-muted)]">
                Contact
              </p>
              <p className="mt-4 font-display text-[1.8rem] leading-[0.96] tracking-[-0.05em] text-[var(--void-heading)]">
                Talk to the route team
              </p>
              <p className="mt-4 max-w-lg text-sm leading-7 text-[var(--void-text)]">
                Use the contact surface for partnerships, implementation, or live corridor conversations.
              </p>
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

