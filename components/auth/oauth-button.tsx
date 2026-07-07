"use client";

import { KeyRound, MoveRight } from "lucide-react";
import { useState, useTransition } from "react";
import { createBrowserSupabaseClient } from "@/lib/supabase/browser";
import {
  getSiteUrl,
  hasSupabaseConfig,
  normalizeNextPath,
} from "@/lib/supabase/config";

export function OAuthButton({
  next = "/platform",
}: {
  next?: string;
}) {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleGoogleSignIn = () => {
    startTransition(async () => {
      if (!hasSupabaseConfig()) {
        setErrorMessage(
          "Supabase auth is not configured yet. Add the project URL and publishable key first.",
        );
        return;
      }

      setErrorMessage(null);

      try {
        const supabase = createBrowserSupabaseClient();
        const origin =
          typeof window !== "undefined" ? window.location.origin : getSiteUrl();

        const { error } = await supabase.auth.signInWithOAuth({
          provider: "google",
          options: {
            redirectTo: `${origin}/auth/callback?next=${encodeURIComponent(
              normalizeNextPath(next),
            )}`,
            queryParams: {
              access_type: "offline",
              prompt: "consent",
            },
          },
        });

        if (error) {
          setErrorMessage(error.message);
        }
      } catch (error) {
        setErrorMessage(
          error instanceof Error
            ? error.message
            : "Google sign-in could not start.",
        );
      }
    });
  };

  return (
    <div className="grid gap-3">
      <button
        type="button"
        onClick={handleGoogleSignIn}
        disabled={isPending}
        className="inline-flex h-13 items-center justify-between gap-4 border border-white/10 bg-white/[0.03] px-4 text-left text-sm text-white transition-colors duration-200 hover:bg-white/[0.05] disabled:cursor-wait disabled:opacity-70"
      >
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/72">
          <KeyRound size={15} strokeWidth={1.8} />
        </span>
        <span className="flex-1 font-mono text-[11px] uppercase tracking-[0.16em] text-white/78">
          {isPending ? "Redirecting to Google" : "Continue with Google"}
        </span>
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/8 bg-black/24 text-white/34">
          <MoveRight size={14} strokeWidth={1.7} />
        </span>
      </button>

      {errorMessage ? (
        <div className="border border-[rgba(255,106,106,0.24)] bg-[rgba(255,106,106,0.08)] px-4 py-3 text-sm leading-6 text-[rgba(255,218,218,0.92)]">
          {errorMessage}
        </div>
      ) : null}
    </div>
  );
}
