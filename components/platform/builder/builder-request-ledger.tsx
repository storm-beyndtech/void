import Link from "next/link";
import { builderRecentRequests } from "@/lib/platform/dashboard-content";

const POSTURE_TONE: Record<string, string> = {
  live:       "signal",
  monitoring: "warm",
  watch:      "warm",
  fallback:   "warm",
};

export function BuilderRequestLedger() {
  return (
    <section className="platform-panel overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 px-5 py-4 sm:px-6 border-b" style={{ borderColor: "var(--platform-border)" }}>
        <div>
          <p className="platform-kicker">Request ledger</p>
          <h2 className="type-h3 platform-heading mt-1">Recent calls.</h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="platform-chip">all</span>
          <span className="platform-chip" data-tone="signal">live</span>
          <span className="platform-chip" data-tone="warm">fallback</span>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        {/* Column headers */}
        <div
          className="hidden sm:grid min-w-160 gap-4 px-5 py-2.5 font-mono text-[0.625rem] uppercase tracking-widest platform-subtle"
          style={{
            gridTemplateColumns: "96px 120px 140px 1fr 88px 52px",
            borderBottom: "1px solid var(--platform-border)",
            background: "rgba(255,255,255,0.018)",
          }}
        >
          <span>Request</span>
          <span>Corridor</span>
          <span>Surface</span>
          <span>Winner</span>
          <span>Posture</span>
          <span>Seen</span>
        </div>

        {/* Rows */}
        <div className="divide-y" style={{ borderColor: "var(--platform-border)" }}>
          {builderRecentRequests.map((req) => (
            <article
              key={req.requestId}
              className="grid gap-3 px-5 py-3.5 transition-colors hover:bg-white/[0.018] sm:min-w-160 sm:grid-cols-none sm:items-center"
              style={{ gridTemplateColumns: "96px 120px 140px 1fr 88px 52px" } as React.CSSProperties}
            >
              {/* Request ID */}
              <span className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] platform-heading">
                {req.requestId}
              </span>

              {/* Corridor */}
              <span className="type-small platform-copy">
                <span className="sm:hidden platform-kicker block mb-0.5">Corridor</span>
                {req.corridor}
              </span>

              {/* Surface */}
              <span className="type-small platform-subtle">
                <span className="sm:hidden platform-kicker block mb-0.5">Surface</span>
                {req.surface}
              </span>

              {/* Winner */}
              <span className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] platform-heading truncate">
                <span className="sm:hidden platform-kicker block mb-0.5">Winner</span>
                {req.winner}
              </span>

              {/* Posture */}
              <span>
                <span className="sm:hidden platform-kicker block mb-1">Posture</span>
                <span
                  className="platform-chip"
                  data-tone={POSTURE_TONE[req.posture] ?? undefined}
                >
                  {req.posture}
                </span>
              </span>

              {/* Seen */}
              <span className="font-mono text-[0.625rem] platform-subtle">
                {req.updated}
              </span>
            </article>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div
        className="flex items-center justify-between gap-3 px-5 py-3 sm:px-6"
        style={{ borderTop: "1px solid var(--platform-border)", background: "rgba(255,255,255,0.012)" }}
      >
        <p className="type-small platform-subtle">
          Ledger exposes the same ranked truth the API returns.
        </p>
        <Link
          href="/platform/operator"
          className="platform-btn platform-btn-ghost"
        >
          Operator room →
        </Link>
      </div>
    </section>
  );
}
