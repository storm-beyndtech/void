export type SnapshotSource = "live" | "mock";
export type SnapshotTone = "fast" | "standard" | "economy";

export type MarketReference = {
  label: string;
  value: string;
  detail: string;
  provider: string;
  source: SnapshotSource;
  tone: SnapshotTone;
};

export type SystemPulse = {
  label: string;
  value: string;
  detail: string;
  source: SnapshotSource;
  tone: SnapshotTone;
};

export type MockRegistryItem = {
  surface: string;
  reason: string;
  next: string;
};

export type PlatformSnapshot = {
  updatedAt: string;
  markets: MarketReference[];
  pulses: SystemPulse[];
  mockRegistry: MockRegistryItem[];
};

type FxResponse = {
  rates?: Record<string, number>;
};

type RouteWorkerResponse = {
  winner?: {
    rail?: string;
    posture?: string;
    latencyMs?: number;
    feeBps?: number;
    reason?: string;
  };
  fallbacks?: Array<{
    rail?: string;
    posture?: string;
  }>;
};

type CoinGeckoResponse = {
  "usd-coin"?: {
    usd?: number;
    usd_24h_change?: number;
  };
};

const mockRegistry: MockRegistryItem[] = [
  {
    surface: "route decision ladder",
    reason: "The real ranking engine is not wired yet.",
    next: "Replace this with the Go route scorer and health feed.",
  },
  {
    surface: "manual override history",
    reason: "Auth and audit persistence are not connected yet.",
    next: "Attach role-aware actions once workspace auth is in place.",
  },
  {
    surface: "settlement lifecycle",
    reason: "The orchestration layer is still conceptual in the UI.",
    next: "Map real execution states when the backend service lands.",
  },
];

export const fallbackPlatformSnapshot: PlatformSnapshot = {
  updatedAt: new Date().toISOString(),
  markets: [
    {
      label: "USD / NGN",
      value: "NGN 1,541.80",
      detail: "reference corridor midpoint",
      provider: "mock corridor tape",
      source: "mock",
      tone: "fast",
    },
    {
      label: "EUR / KES",
      value: "KES 141.92",
      detail: "reference corridor midpoint",
      provider: "mock corridor tape",
      source: "mock",
      tone: "standard",
    },
    {
      label: "GBP / ZAR",
      value: "ZAR 24.09",
      detail: "reference corridor midpoint",
      provider: "mock corridor tape",
      source: "mock",
      tone: "fast",
    },
    {
      label: "USDC / USD",
      value: "$1.000",
      detail: "peg reference",
      provider: "mock stablecoin tape",
      source: "mock",
      tone: "fast",
    },
  ],
  pulses: [
    {
      label: "live references",
      value: "0 / 4",
      detail: "runtime providers unavailable",
      source: "mock",
      tone: "economy",
    },
    {
      label: "route telemetry",
      value: "mocked",
      detail: "engine service not connected",
      source: "mock",
      tone: "standard",
    },
    {
      label: "workspace auth",
      value: "wired",
      detail: "supabase session layer active",
      source: "live",
      tone: "fast",
    },
  ],
  mockRegistry,
};

async function fetchJson<T>(url: string) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      cache: "no-store",
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      return null;
    }

    return (await response.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchRouteWorker() {
  const baseUrl = process.env.ROUTE_WORKER_URL?.replace(/\/$/, "");

  if (!baseUrl) {
    return null;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 1800);

  try {
    const response = await fetch(`${baseUrl}/v1/route`, {
      method: "POST",
      signal: controller.signal,
      cache: "no-store",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: 12450,
        from: "USD",
        to: "NGN",
        mode: "ranked",
        markupBps: 50,
      }),
    });

    if (!response.ok) {
      return null;
    }

    return (await response.json()) as RouteWorkerResponse;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

function formatCurrency(value: number, currency: string, maximumFractionDigits = 2) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits,
  }).format(value);
}

function formatPeg(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  }).format(value);
}

function formatSignedChange(value: number) {
  const direction = value >= 0 ? "+" : "";
  return `${direction}${value.toFixed(2)}%`;
}

export async function getPlatformSnapshot(): Promise<PlatformSnapshot> {
  const [usdBase, eurBase, gbpBase, usdcPeg, routeWorker] = await Promise.all([
    fetchJson<FxResponse>("https://open.er-api.com/v6/latest/USD"),
    fetchJson<FxResponse>("https://open.er-api.com/v6/latest/EUR"),
    fetchJson<FxResponse>("https://open.er-api.com/v6/latest/GBP"),
    fetchJson<CoinGeckoResponse>(
      "https://api.coingecko.com/api/v3/simple/price?ids=usd-coin&vs_currencies=usd&include_24hr_change=true",
    ),
    fetchRouteWorker(),
  ]);

  const liveMarkets: MarketReference[] = [
    usdBase?.rates?.NGN
      ? {
          label: "USD / NGN",
          value: formatCurrency(usdBase.rates.NGN, "NGN"),
          detail: "runtime midpoint reference",
          provider: "open.er-api",
          source: "live",
          tone: "fast",
        }
      : fallbackPlatformSnapshot.markets[0],
    eurBase?.rates?.KES
      ? {
          label: "EUR / KES",
          value: formatCurrency(eurBase.rates.KES, "KES"),
          detail: "runtime midpoint reference",
          provider: "open.er-api",
          source: "live",
          tone: "standard",
        }
      : fallbackPlatformSnapshot.markets[1],
    gbpBase?.rates?.ZAR
      ? {
          label: "GBP / ZAR",
          value: formatCurrency(gbpBase.rates.ZAR, "ZAR"),
          detail: "runtime midpoint reference",
          provider: "open.er-api",
          source: "live",
          tone: "fast",
        }
      : fallbackPlatformSnapshot.markets[2],
    typeof usdcPeg?.["usd-coin"]?.usd === "number"
      ? {
          label: "USDC / USD",
          value: formatPeg(usdcPeg["usd-coin"].usd),
          detail:
            typeof usdcPeg["usd-coin"].usd_24h_change === "number"
              ? `24h ${formatSignedChange(usdcPeg["usd-coin"].usd_24h_change)}`
              : "live peg reference",
          provider: "CoinGecko",
          source: "live",
          tone:
            usdcPeg["usd-coin"].usd > 0.999 && usdcPeg["usd-coin"].usd < 1.001
              ? "fast"
              : "standard",
        }
      : fallbackPlatformSnapshot.markets[3],
  ];

  const liveMarketCount = liveMarkets.filter((market) => market.source === "live").length;

  const registry = routeWorker?.winner?.rail
    ? mockRegistry.map((item) =>
        item.surface === "route decision ladder"
          ? {
              ...item,
              reason: "The local Go route worker is connected; production rail health is still mocked.",
              next: "Replace deterministic worker scoring with live provider health and corridor liquidity.",
            }
          : item,
      )
    : mockRegistry;

  return {
    updatedAt: new Date().toISOString(),
    markets: liveMarkets,
    pulses: [
      {
        label: "live references",
        value: `${liveMarketCount} / 4`,
        detail:
          liveMarketCount === 4
            ? "runtime providers healthy"
            : "one or more providers fell back",
        source: liveMarketCount > 0 ? "live" : "mock",
        tone:
          liveMarketCount === 4
            ? "fast"
            : liveMarketCount >= 2
              ? "standard"
              : "economy",
      },
      {
        label: "route telemetry",
        value: routeWorker?.winner?.rail ? "worker" : "mocked",
        detail: routeWorker?.winner?.rail
          ? `${routeWorker.winner.rail} ranked with ${(routeWorker.fallbacks ?? []).length} fallbacks`
          : "waiting for the live engine feed",
        source: routeWorker?.winner?.rail ? "live" : "mock",
        tone: routeWorker?.winner?.rail ? "fast" : "standard",
      },
      {
        label: "workspace auth",
        value: "wired",
        detail: "supabase session layer active",
        source: "live",
        tone: "fast",
      },
    ],
    mockRegistry: registry,
  };
}
