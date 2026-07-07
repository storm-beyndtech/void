export const operatorMetrics = [
  {
    label: "active corridors",
    value: "14",
    detail: "6 live / 4 watch / 4 reserve",
    trend: [8, 10, 9, 11, 12, 11, 13, 14, 14],
    tone: "signal" as const,
  },
  {
    label: "rank window",
    value: "340",
    unit: "ms",
    detail: "avg decision latency",
    trend: [410, 390, 420, 380, 360, 370, 355, 348, 340],
    tone: "warm" as const,
  },
  {
    label: "settled today",
    value: "2.4",
    unit: "M",
    symbol: "$",
    detail: "across all corridors",
    trend: [0.6, 0.9, 1.1, 1.4, 1.6, 1.9, 2.0, 2.2, 2.4],
    tone: "signal" as const,
  },
  {
    label: "manual holds",
    value: "03",
    detail: "needs operator review",
    trend: [1, 2, 2, 3, 4, 3, 4, 3, 3],
    tone: "danger" as const,
  },
];

export const operatorQueue = [
  {
    corridor: "USD -> NGN",
    issue: "Bank liquidity dropped below threshold.",
    action: "Prepare treasury backup and mobile fallback.",
    owner: "Ops / Lagos",
  },
  {
    corridor: "EUR -> KES",
    issue: "Mobile channel exceeded latency tolerance.",
    action: "Maintain current route, adjust markup if needed.",
    owner: "Treasury / Nairobi",
  },
  {
    corridor: "USDC -> XOF",
    issue: "Only treasury queue available as fallback.",
    action: "Review queue status before processing payout.",
    owner: "Finance / Dakar",
  },
];

export const operatorRouteLadder = [
  {
    rail: "circle_usdc_bank_ngn",
    posture: "primary route",
    latency: "2.4s",
    fee: "0.15%",
    tone: "fast" as const,
  },
  {
    rail: "otc_bank_ngn",
    posture: "fallback (active)",
    latency: "11m",
    fee: "0.11%",
    tone: "standard" as const,
  },
  {
    rail: "treasury_mobile_ngn",
    posture: "reserve",
    latency: "queue",
    fee: "0.03%",
    tone: "economy" as const,
  },
];

export const operatorNotes = [
  "Keep overrides corridor-scoped.",
  "Keep a live fallback in view.",
  "Explain timing, not only the win.",
];

export const operatorCorridors = [
  {
    corridor: "USD -> NGN",
    winner: "circle_usdc_bank_ngn",
    fallback: "otc_bank_ngn",
    posture: "live",
    latency: "2.4s",
    fee: "0.15%",
    owner: "Ops / Lagos",
  },
  {
    corridor: "EUR -> KES",
    winner: "otc_mobile_kes",
    fallback: "bank_queue_kes",
    posture: "watch",
    latency: "6.1s",
    fee: "0.11%",
    owner: "Treasury / Nairobi",
  },
  {
    corridor: "USDC -> XOF",
    winner: "treasury_queue_xof",
    fallback: "manual_desk_xof",
    posture: "reserve",
    latency: "queue",
    fee: "0.03%",
    owner: "Finance / Dakar",
  },
  {
    corridor: "GBP -> ZAR",
    winner: "stablecoin_bank_zar",
    fallback: "otc_bank_zar",
    posture: "live",
    latency: "3.1s",
    fee: "0.12%",
    owner: "Ops / Cape Town",
  },
];

export const operatorVolumeTrend = [28, 34, 31, 46, 44, 51, 48, 63, 58, 66, 61, 72];

export const builderModules = [
  {
    title: "Typed",
    body: "Keep the request contract compact.",
  },
  {
    title: "Ranked",
    body: "Return winner plus practical fallbacks.",
  },
  {
    title: "Visible",
    body: "Keep proof attached through settlement.",
  },
];

export const builderRequestSample = `import { route } from "@voeid/sdk";

const ranked = await route({
  amount: 12450,
  from: "USD",
  to: "NGN",
  intent: "treasury-payout",
  mode: "ranked",
  markupBps: 50,
  corridor: "stablecoin-first",
  explain: true,
});`;

export const builderArtifacts = [
  {
    kind: "Install" as const,
    title: "SDK surface",
    note: "Small enough to land in an existing payout stack.",
  },
  {
    kind: "Request" as const,
    title: "Intent packet",
    note: "Corridor, markup, amount, and payout intent stay visible.",
  },
  {
    kind: "Response" as const,
    title: "Proof envelope",
    note: "Winner, fallbacks, timing, and posture ship together.",
  },
];

export const builderResponseFields = [
  {
    field: "winner.rail",
    type: "string",
    detail: "The live winning rail.",
  },
  {
    field: "fallbacks[]",
    type: "array",
    detail: "Practical backup rails.",
  },
  {
    field: "decisionMs",
    type: "number",
    detail: "Time spent ranking.",
  },
  {
    field: "posture",
    type: "object",
    detail: "Fee, health, and corridor notes.",
  },
];

export const builderSessionFlow = [
  {
    label: "request packet",
    title: "USD -> NGN treasury payout",
    body: "Typed request carries amount, corridor, markup, and payout intent in one packet.",
    tone: "sky" as const,
  },
  {
    label: "ranking note",
    title: "circle_usdc_bank_ngn wins",
    body: "The route engine picks the best fee-time posture while keeping a real backup rail warm.",
    tone: "signal" as const,
  },
  {
    label: "proof envelope",
    title: "winner, fallback, posture",
    body: "Decision latency, fee note, and corridor health stay attached instead of disappearing after selection.",
    tone: "warm" as const,
  },
];

export const builderChecklist = [
  "Configure provider API keys.",
  "Set up webhook endpoint.",
  "Enable route logging.",
  "Configure operator notifications.",
];

export const builderReleaseRail = [
  {
    label: "API contract",
    body: "Finalize request and response schemas.",
  },
  {
    label: "Workspace",
    body: "Set up separate views with shared data source.",
  },
  {
    label: "Production",
    body: "Replace mock endpoints with production routing engine.",
  },
];

export const builderRecentRequests = [
  {
    requestId: "REQ_2914",
    corridor: "USD -> NGN",
    surface: "stablecoin-first",
    winner: "circle_usdc_bank_ngn",
    posture: "live",
    updated: "02m",
  },
  {
    requestId: "REQ_2911",
    corridor: "EUR -> KES",
    surface: "mobile-priority",
    winner: "otc_mobile_kes",
    posture: "monitoring",
    updated: "08m",
  },
  {
    requestId: "REQ_2905",
    corridor: "USDC -> XOF",
    surface: "treasury-fallback",
    winner: "treasury_queue_xof",
    posture: "fallback",
    updated: "21m",
  },
  {
    requestId: "REQ_2898",
    corridor: "GBP -> ZAR",
    surface: "bank-depth",
    winner: "stablecoin_bank_zar",
    posture: "live",
    updated: "34m",
  },
];

export const builderStudioNotes = [
  "The request shape is the product.",
  "Proof survives past the API boundary.",
  "Operators inherit the same route truth later.",
];
