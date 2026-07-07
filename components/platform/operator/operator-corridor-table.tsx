import { operatorCorridors } from "@/lib/platform/dashboard-content";

export function OperatorCorridorTable() {
  return (
    <section className="platform-panel p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="platform-kicker">Corridor ledger</p>
          <h2 className="mt-2 text-[clamp(1.1rem,2vw,1.45rem)] leading-[1.05] tracking-[-0.03em] platform-heading">
            Winner and fallback.
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="platform-chip">live</span>
          <span className="platform-chip" data-tone="sky">watch</span>
          <span className="platform-chip" data-tone="warm">reserve</span>
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-[0.85rem] border border-(--platform-border)">
        <div className="hidden grid-cols-[130px_1.15fr_1fr_90px_80px_80px_120px] gap-3 border-b border-(--platform-border) bg-white/[0.02] px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] platform-subtle lg:grid">
          <span>corridor</span>
          <span>winner</span>
          <span>fallback</span>
          <span>posture</span>
          <span>latency</span>
          <span>fee</span>
          <span>owner</span>
        </div>

        <div className="divide-y divide-(--platform-border)">
          {operatorCorridors.map((row) => (
            <article
              key={row.corridor}
              className="grid gap-3 px-4 py-4 lg:grid-cols-[130px_1.15fr_1fr_90px_80px_80px_120px] lg:items-center"
            >
              <div>
                <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.18em] platform-subtle lg:hidden">
                  corridor
                </span>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] platform-heading lg:text-[11px]">
                  {row.corridor}
                </p>
              </div>
              <div className="min-w-0">
                <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.18em] platform-subtle lg:hidden">
                  winner
                </span>
                <p className="truncate font-mono text-[11px] uppercase tracking-[0.14em] platform-heading">
                  {row.winner}
                </p>
              </div>
              <div className="min-w-0">
                <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.18em] platform-subtle lg:hidden">
                  fallback
                </span>
                <p className="truncate font-mono text-[11px] uppercase tracking-[0.14em] platform-subtle">
                  {row.fallback}
                </p>
              </div>
              <div>
                <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] platform-subtle lg:hidden">
                  posture
                </span>
                <span
                  className="platform-chip"
                  data-tone={
                    row.posture === "live"
                      ? "signal"
                      : row.posture === "watch"
                        ? "sky"
                        : "warm"
                  }
                >
                  {row.posture}
                </span>
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] platform-heading">
                <span className="mb-1 block text-[10px] tracking-[0.18em] platform-subtle lg:hidden">
                  latency
                </span>
                {row.latency}
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] platform-heading">
                <span className="mb-1 block text-[10px] tracking-[0.18em] platform-subtle lg:hidden">
                  fee
                </span>
                {row.fee}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] platform-subtle">
                <span className="mb-1 block text-[10px] tracking-[0.18em] lg:hidden">
                  owner
                </span>
                {row.owner}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
