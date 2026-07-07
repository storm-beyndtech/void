import { FileJson, ShieldCheck, Waypoints } from "lucide-react";
import { RouteProof } from "@/components/route-proof";
import { IconBadge } from "@/components/ui/icon-badge";

const proofPoints = [
  {
    title: "Live request shape",
    body: "Keep the request concrete.",
    icon: FileJson,
  },
  {
    title: "Ranked output",
    body: "Return the winner and backups together.",
    icon: Waypoints,
  },
  {
    title: "Operator detail",
    body: "Carry posture into operations.",
    icon: ShieldCheck,
  },
];

export function ProofSection() {
  return (
    <section id="proof" className="section-shell relative py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[0.72fr_0.28fr] lg:items-end">
          <div>
            <span className="inline-flex items-center gap-3 font-mono text-sm text-white/45">
              <span className="h-px w-10 bg-white/18" />
              Capabilities
            </span>
            <h2 className="mt-6 font-display text-[clamp(2.1rem,5vw,4.2rem)] leading-[0.98] tracking-[-0.055em] text-white">
              Show the actual shape.
            </h2>
          </div>
          <p className="max-w-md text-[0.98rem] leading-7 text-white/58">
            The route only lands if it stays readable from request to payout.
          </p>
        </div>

        <div className="mt-16 border border-white/10 bg-white/[0.02]">
          <div className="grid lg:grid-cols-[0.42fr_0.58fr]">
            <div className="border-b border-white/10 p-6 sm:p-8 lg:border-b-0 lg:border-r lg:p-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/38">
                Route evidence
              </p>
              <h3 className="mt-6 max-w-[11ch] font-display text-[clamp(1.8rem,4vw,3.2rem)] leading-[1] tracking-[-0.045em] text-white">
                Proof, not promise.
              </h3>
              <p className="mt-5 max-w-md text-[0.98rem] leading-7 text-white/56">
                Read it like a live tool, not a soft diagram.
              </p>

              <div className="mt-10 grid gap-4">
                {proofPoints.map((point) => (
                  <div
                    key={point.title}
                    className="border border-white/10 bg-black/44 p-5"
                  >
                    <div className="flex items-start gap-4">
                      <IconBadge icon={point.icon} tone="subtle" />
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/44">
                          {point.title}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-white/60">
                          {point.body}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 lg:p-5">
              <RouteProof />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
