"use client";

import { useState } from "react";

type RouteItem = {
  rail: string;
  status: "LIVE" | "QUEUE" | "SLOW";
  latency: string;
  fee: string;
  amount: string;
  corridor: string;
  signal: "fast" | "standard" | "economy";
};

const routes: RouteItem[] = [
  {
    rail: "Circle USDC",
    status: "LIVE",
    latency: "2.4s",
    fee: "0.15%",
    amount: "₦19,348,750",
    corridor: "Stablecoin → local bank payout",
    signal: "fast",
  },
  {
    rail: "Bridge USDT",
    status: "LIVE",
    latency: "18s",
    fee: "0.12%",
    amount: "₦19,340,010",
    corridor: "Bridge settlement → bank transfer",
    signal: "fast",
  },
  {
    rail: "Flutterwave",
    status: "QUEUE",
    latency: "~45min",
    fee: "0.08%",
    amount: "₦19,331,600",
    corridor: "Aggregator queue → local payout",
    signal: "standard",
  },
  {
    rail: "Yellow Card",
    status: "QUEUE",
    latency: "~2hr",
    fee: "0.03%",
    amount: "₦19,320,000",
    corridor: "OTC execution → manual release",
    signal: "economy",
  },
];

const requestBody = `POST /v1/route

{
  "amount": 12450.00,
  "from": "USD",
  "to": "NGN",
  "markup_bps": 50,
  "mode": "ranked"
}`;

export function RouteProof() {
  const [revealed, setRevealed] = useState(false);
  const [activeRoute, setActiveRoute] = useState(0);

  const selected = routes[activeRoute];

  return (
    <div className="border border-(--void-border-strong) bg-[rgba(255,255,255,0.02)] p-4 sm:p-5">
      <div className="flex flex-col gap-4 border border-(--void-border) bg-[var(--void-black)] p-4 sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--void-muted)]">
              Mock request
            </div>
            <div className="mt-2 font-mono text-[12px] uppercase tracking-[0.16em] text-[var(--void-heading)]">
              USD to NGN routing
            </div>
          </div>
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="h-10 w-full border border-(--void-heading) bg-[var(--void-heading)] px-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--void-black)] transition-colors duration-150 hover:bg-[var(--void-black)] hover:text-[var(--void-heading)] sm:w-auto sm:px-4 sm:text-[11px] sm:whitespace-nowrap"
          >
            {revealed ? "Response live" : "Send request"}
          </button>
        </div>

        <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-[12px] leading-6 text-[var(--void-text)] sm:text-[13px] sm:leading-7">
          {requestBody}
        </pre>
      </div>

      <div className="mt-4 border border-(--void-border)">
        <div className="hidden grid-cols-[1.6fr_0.9fr_0.9fr_0.9fr] gap-3 border-b border-(--void-border) bg-[var(--void-black)] px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--void-muted)] sm:grid">
          <span>Rail</span>
          <span>Status</span>
          <span>Latency</span>
          <span>Fee</span>
        </div>

        {revealed ? (
          <>
            <div className="sm:hidden">
              {routes.map((route, index) => (
                <button
                  key={route.rail}
                  type="button"
                  onClick={() => setActiveRoute(index)}
                  className={`w-full border-b border-(--void-border) px-4 py-4 text-left transition-colors duration-150 last:border-b-0 ${
                    activeRoute === index
                      ? "bg-[rgba(255,255,255,0.04)]"
                      : "bg-transparent hover:bg-[rgba(255,255,255,0.03)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm text-[var(--void-heading)]">{route.rail}</span>
                    <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--void-text)]">
                      <span
                        className="h-2 w-2"
                        style={{
                          backgroundColor:
                            route.signal === "fast"
                              ? "var(--signal-fast)"
                              : route.signal === "standard"
                                ? "var(--signal-standard)"
                                : "var(--signal-economy)",
                        }}
                      />
                      {route.status}
                    </span>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--void-muted)]">
                    <div>
                      <span className="block">Latency</span>
                      <span className="mt-2 block text-sm normal-case tracking-normal text-[var(--void-text)]">
                        {route.latency}
                      </span>
                    </div>
                    <div>
                      <span className="block">Fee</span>
                      <span className="mt-2 block text-sm normal-case tracking-normal text-[var(--void-text)]">
                        {route.fee}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="hidden sm:block">
              {routes.map((route, index) => (
                <button
                  key={route.rail}
                  type="button"
                  onClick={() => setActiveRoute(index)}
                  className={`grid w-full grid-cols-[1.6fr_0.9fr_0.9fr_0.9fr] gap-3 border-b border-(--void-border) px-4 py-4 text-left transition-colors duration-150 last:border-b-0 ${
                    activeRoute === index
                      ? "bg-[rgba(255,255,255,0.04)]"
                      : "bg-transparent hover:bg-[rgba(255,255,255,0.03)]"
                  }`}
                >
                  <span className="text-sm text-[var(--void-heading)]">{route.rail}</span>
                  <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--void-text)]">
                    <span
                      className="h-2 w-2"
                      style={{
                        backgroundColor:
                          route.signal === "fast"
                            ? "var(--signal-fast)"
                            : route.signal === "standard"
                              ? "var(--signal-standard)"
                              : "var(--signal-economy)",
                      }}
                    />
                    {route.status}
                  </span>
                  <span className="text-sm text-[var(--void-text)]">{route.latency}</span>
                  <span className="text-sm text-[var(--void-text)]">{route.fee}</span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="px-4 py-12 text-center font-mono text-[12px] uppercase tracking-[0.18em] text-[var(--void-muted)]">
            Awaiting ranked response
          </div>
        )}
      </div>

      <div className="mt-4 grid gap-px border border-(--void-border) bg-[var(--void-border)] sm:grid-cols-[1.1fr_0.9fr]">
        <div className="bg-[var(--void-black)] px-4 py-5">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--void-muted)]">
            selected route
          </div>
          <div className="mt-3 font-mono text-[12px] uppercase tracking-[0.18em] text-[var(--void-heading)]">
            {revealed ? selected.rail : "No active route"}
          </div>
          <p className="mt-3 text-sm leading-7 text-[var(--void-text)]">
            {revealed
              ? selected.corridor
              : "Trigger the mock request to inspect the ranked path detail."}
          </p>
        </div>
        <div className="bg-[var(--void-black)] px-4 py-5">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--void-muted)]">
            payout estimate
          </div>
          <div className="mt-3 font-mono text-[1.35rem] uppercase tracking-[0.04em] text-[var(--void-heading)] sm:text-[1.6rem]">
            {revealed ? selected.amount : "—"}
          </div>
          <p className="mt-3 text-sm leading-7 text-[var(--void-text)]">
            Includes markup and corridor-specific settlement cost at request time.
          </p>
        </div>
      </div>
    </div>
  );
}


