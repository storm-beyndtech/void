import type { Metadata } from "next";
import Link from "next/link";
import { BriefcaseBusiness, Headset, Network, Send } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { PageIntro } from "@/components/page-intro";
import { SiteFooter } from "@/components/site-footer";
import { IconBadge } from "@/components/ui/icon-badge";

const channels = [
  {
    label: "Implementation",
    title: "For builders shipping route logic",
    body: "Use this route for contract, SDK, or integration help.",
    href: "mailto:builders@voeid.dev",
    cta: "builders@voeid.dev",
    icon: Send,
  },
  {
    label: "Operations",
    title: "For live corridor questions",
    body: "Use this route for payout posture, fallbacks, or degraded rails.",
    href: "mailto:ops@voeid.dev",
    cta: "ops@voeid.dev",
    icon: Headset,
  },
  {
    label: "Partnerships",
    title: "For market and rail conversations",
    body: "Use this route for corridor expansion and rail coverage.",
    href: "mailto:partners@voeid.dev",
    cta: "partners@voeid.dev",
    icon: BriefcaseBusiness,
  },
];

const expectations = [
  "Product requests: reply target within one business day.",
  "Live escalations: use the operations route.",
  "Expansion requests: include markets and payout types.",
];

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact VŒID for implementation, operations, and partnership conversations.",
};

export default function ContactPage() {
  return (
    <>
      <Navigation />
      <main className="flex-1 overflow-hidden">
        <PageIntro
          eyebrow="Contact / open channel"
          title="Talk to the route team."
          description="Builders, operators, and partners need different entry points, so the contact surface stays split."
          panelEyebrow="Channel posture"
          panelTitle="Open the right thread."
          panelBody="Implementation, live operations, and partnerships move at different speeds."
          signals={[
            { label: "Builders", value: "api-first" },
            { label: "Operators", value: "corridor live" },
            { label: "Partners", value: "market scope" },
          ]}
        />

        <section className="py-20 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
            <div className="grid gap-4 lg:grid-cols-3">
              {channels.map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  className="group border border-(--void-border) bg-(--void-surface)/72 p-6 transition-colors duration-200 hover:bg-(--void-surface)"
                >
                  <IconBadge icon={channel.icon} tone="subtle" />
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-(--void-muted)">
                    {channel.label}
                  </p>
                  <h2 className="mt-4 font-display text-[1.7rem] leading-[1] tracking-[-0.045em] text-foreground">
                    {channel.title}
                  </h2>
                  <p className="mt-4 text-sm leading-6 text-(--void-text)">
                    {channel.body}
                  </p>
                  <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.16em] text-white/48 transition-colors duration-200 group-hover:text-white/78">
                    {channel.cta}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-(--void-border) py-20 lg:py-24">
          <div className="mx-auto grid max-w-[1440px] gap-10 px-6 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:px-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-(--void-muted)">
                What helps
              </p>
              <div className="mt-4 flex items-center gap-4">
                <IconBadge icon={Network} tone="subtle" />
                <h2 className="max-w-[12ch] font-display text-[clamp(1.8rem,4vw,3rem)] leading-[0.98] tracking-[-0.05em] text-foreground">
                  Come with corridor context.
                </h2>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-[1fr_0.92fr]">
              <div className="border border-(--void-border) bg-(--void-surface)/72 p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-(--void-muted)">
                  Best first message
                </p>
                <div className="mt-5 space-y-4 font-mono text-[12px] leading-7 text-foreground">
                  <p>{">"} corridor / source currency / payout target</p>
                  <p>{">"} expected volume / latency or fee priority</p>
                  <p>{">"} current route surface / fallback constraints</p>
                  <p>{">"} implementation or operating blocker</p>
                </div>
              </div>

              <div className="border border-black/10 bg-[#f2efe8] p-6 text-black">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-black/42">
                  Response posture
                </p>
                <div className="mt-5 grid gap-3">
                  {expectations.map((item) => (
                    <div
                      key={item}
                      className="border border-black/10 bg-white/72 px-4 py-4 text-sm leading-7 text-black/72"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-24">
          <div className="mx-auto grid max-w-[1440px] gap-px border border-(--void-border) bg-(--void-border) lg:grid-cols-2">
            <Link
              href="/auth/sign-up"
              className="bg-background px-6 py-8 transition-colors duration-150 hover:bg-(--void-surface) lg:px-8 lg:py-10"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-(--void-muted)">
                Account path
              </p>
              <p className="mt-4 font-display text-[1.8rem] leading-[0.96] tracking-[-0.05em] text-foreground">
                Create a workspace
              </p>
              <p className="mt-4 max-w-lg text-sm leading-7 text-(--void-text)">
                Open the sign-up surface if you want to move from inquiry into a real implementation track.
              </p>
            </Link>
            <Link
              href="/about"
              className="bg-background px-6 py-8 transition-colors duration-150 hover:bg-(--void-surface) lg:px-8 lg:py-10"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-(--void-muted)">
                Product stance
              </p>
              <p className="mt-4 font-display text-[1.8rem] leading-[0.96] tracking-[-0.05em] text-foreground">
                Read the product thesis
              </p>
              <p className="mt-4 max-w-lg text-sm leading-7 text-(--void-text)">
                See how the route surface, API contract, and operator tooling fit together.
              </p>
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
