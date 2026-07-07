import type { LucideIcon } from "lucide-react";

const toneClasses = {
  dark: "border-white/10 bg-white/[0.04] text-white/78",
  subtle: "border-white/10 bg-black/34 text-white/56",
  signal:
    "border-[rgba(0,229,160,0.22)] bg-[rgba(0,229,160,0.08)] text-[var(--signal-fast)]",
  electric:
    "border-[rgba(103,215,255,0.24)] bg-[rgba(103,215,255,0.09)] text-[var(--platform-sky)]",
  light: "border-black/10 bg-white/72 text-black/72",
  sand: "border-black/10 bg-black/[0.04] text-black/58",
};

export function IconBadge({
  icon: Icon,
  tone = "dark",
  size = 16,
  className = "",
}: {
  icon: LucideIcon;
  tone?: keyof typeof toneClasses;
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border ${toneClasses[tone]} ${className}`}
      aria-hidden="true"
    >
      <Icon size={size} strokeWidth={1.7} />
    </span>
  );
}
