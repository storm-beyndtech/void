import { Building2, Clock3, Globe2, WalletCards } from "lucide-react";
import { RouteConstellation } from "@/components/route-constellation";
import { IconBadge } from "@/components/ui/icon-badge";

const corridorCards = [
  {
    corridor: "USD -> NGN",
    route: "Circle / local bank",
    note: "2.4s / rank 01",
    icon: Building2,
  },
  {
    corridor: "EUR -> KES",
    route: "OTC / mobile payout",
    note: "11m / monitor",
    icon: Globe2,
  },
  {
    corridor: "GBP -> ZAR",
    route: "Stablecoin / bank",
    note: "6.1s / live",
    icon: WalletCards,
  },
  {
    corridor: "USDC -> XOF",
    route: "Treasury queue",
    note: "~38m / fallback",
    icon: Clock3,
  },
];

export function InfrastructureSection() {
  return (
    <section id="infra" className="section-shell relative py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[0.76fr_0.24fr] lg:items-end">
          <div>
            <span className="inline-flex items-center gap-3 font-mono text-sm text-white/45">
              <span className="h-px w-10 bg-white/18" />
              Infrastructure
            </span>
            <h2 className="mt-6 font-display text-[clamp(2.1rem,5vw,4.2rem)] leading-[0.98] tracking-[-0.055em] text-white">
              Global by corridor.
            </h2>
          </div>
          <p className="max-w-sm text-[0.98rem] leading-7 text-white/58">
            Coverage should read like a map, not a slogan.
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="grid gap-6">
            <div className="border border-white/10 bg-white/[0.02] p-6 sm:p-8 lg:p-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/40">
                Live route surface
              </p>
              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-display text-[4rem] leading-none tracking-[-0.08em] text-white sm:text-[5rem]">
                  42
                </span>
                <span className="text-lg text-white/46 sm:text-xl">corridors</span>
              </div>
              <p className="mt-5 max-w-lg text-[0.98rem] leading-7 text-white/58">
                Stablecoin, OTC, treasury, and payout rails mapped by corridor.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {corridorCards.map((card) => (
                <div
                  key={card.corridor}
                  className="border border-white/10 bg-black/45 p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/38">
                        {card.corridor}
                      </p>
                      <p className="mt-4 text-lg text-white">{card.route}</p>
                      <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-white/44">
                        {card.note}
                      </p>
                    </div>
                    <IconBadge icon={card.icon} tone="subtle" className="h-9 w-9" size={15} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <RouteConstellation className="max-w-none" />
        </div>
      </div>
    </section>
  );
}
