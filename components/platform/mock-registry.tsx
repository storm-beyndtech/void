"use client";

import { usePlatformSnapshot } from "@/components/platform/use-platform-snapshot";

export function MockRegistry({
  limit,
  title = "Mock registry",
}: {
  limit?: number;
  title?: string;
}) {
  const { snapshot } = usePlatformSnapshot();
  const items =
    typeof limit === "number"
      ? snapshot.mockRegistry.slice(0, limit)
      : snapshot.mockRegistry;

  return (
    <section className="platform-panel overflow-hidden rounded-[1rem] p-5 sm:p-6 lg:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="platform-kicker">Implementation ledger</p>
          <h2 className="mt-3 text-[1.35rem] leading-[0.96] tracking-[-0.05em] platform-heading sm:text-[1.8rem]">
            {title}
          </h2>
        </div>
        <span className="platform-source-pill" data-source="mock">
          tracked
        </span>
      </div>

      <div className="mt-6 divide-y divide-(--platform-border)">
        {items.map((item) => (
          <article
            key={item.surface}
            className="grid gap-3 py-4 first:pt-0 last:pb-0 lg:grid-cols-[minmax(0,160px)_minmax(0,1fr)_minmax(0,0.9fr)]"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] platform-heading">
                {item.surface}
              </p>
              <span className="mt-2 block font-mono text-[10px] uppercase tracking-[0.16em] platform-subtle">
                mock
              </span>
            </div>
            <p className="text-sm leading-6 platform-copy">{item.reason}</p>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] platform-subtle">
                next
              </p>
              <p className="mt-2 text-sm leading-6 platform-copy">{item.next}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

