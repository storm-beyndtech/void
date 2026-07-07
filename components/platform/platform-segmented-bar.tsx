export function PlatformSegmentedBar({
  filled,
  total = 10,
  tone = "signal",
}: {
  filled: number;
  total?: number;
  tone?: "signal" | "sky" | "warm";
}) {
  const activeColor =
    tone === "sky"
      ? "var(--platform-sky)"
      : tone === "warm"
        ? "var(--platform-warm)"
        : "var(--platform-accent)";

  return (
    <div className="flex gap-[2px]" aria-hidden="true">
      {Array.from({ length: total }).map((_, index) => (
        <span
          key={index}
          className="h-2 flex-1"
          style={{
            backgroundColor:
              index < filled ? activeColor : "rgba(255, 255, 255, 0.08)",
          }}
        />
      ))}
    </div>
  );
}
