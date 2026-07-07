import { FileJson2, SendHorizontal } from "lucide-react";
import { BuilderProofPanel } from "@/components/platform/builder/builder-proof-panel";
import { BuilderSessionStream } from "@/components/platform/builder/builder-session-stream";
import { IconBadge } from "@/components/ui/icon-badge";
import { builderRequestSample } from "@/lib/platform/dashboard-content";

export function BuilderStudio() {
  return (
    <section className="grid gap-4 xl:grid-cols-[minmax(0,1.18fr)_minmax(320px,0.82fr)]">
      <div className="platform-panel rounded-[0.9rem] p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="platform-kicker">Route session</p>
            <h2 className="mt-3 text-[clamp(1.5rem,2.8vw,2.2rem)] leading-[0.98] tracking-[-0.05em] platform-heading">
              Send one request.
            </h2>
          </div>
          <IconBadge
            icon={FileJson2}
            tone="electric"
            className="h-10 w-10 rounded-[0.75rem]"
            size={16}
          />
        </div>

        <div className="mt-5 overflow-hidden rounded-[0.85rem] border border-(--platform-border) bg-black/42">
          <div className="flex items-center justify-between gap-3 border-b border-(--platform-border) px-4 py-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
              request.ts
            </span>
            <button type="button" className="platform-link-pill" data-variant="sky">
              <span className="inline-flex items-center gap-2">
                run route
                <SendHorizontal size={12} />
              </span>
            </button>
          </div>
          <pre className="overflow-x-auto px-4 py-4 font-mono text-[12px] leading-7 text-white/76">
            {builderRequestSample}
          </pre>
        </div>

        <BuilderSessionStream />
      </div>

      <BuilderProofPanel />
    </section>
  );
}
