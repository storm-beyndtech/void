import type { SnapshotSource } from "@/lib/platform/live-snapshot";

export function SourcePill({ source }: { source: SnapshotSource }) {
  return (
    <span className="platform-source-pill" data-source={source}>
      {source}
    </span>
  );
}
