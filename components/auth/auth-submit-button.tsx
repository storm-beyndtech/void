"use client";

import { MoveRight } from "lucide-react";
import { useFormStatus } from "react-dom";

export function AuthSubmitButton({
  idleLabel,
  pendingLabel,
}: {
  idleLabel: string;
  pendingLabel: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="void-btn void-btn-primary disabled:cursor-wait disabled:opacity-60"
    >
      <span>{pending ? pendingLabel : idleLabel}</span>
      <MoveRight size={14} strokeWidth={1.7} />
    </button>
  );
}
