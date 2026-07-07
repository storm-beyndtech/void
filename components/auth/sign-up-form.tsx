"use client";

import { useActionState } from "react";
import {
  signUpWithPasswordAction,
} from "@/app/auth/actions";
import { AuthSubmitButton } from "@/components/auth/auth-submit-button";
import { OAuthButton } from "@/components/auth/oauth-button";
import {
  initialAuthActionState,
  type AuthActionState,
} from "@/lib/auth/auth-action-state";

function resolveMessage(state: AuthActionState, message?: string) {
  if (state.status !== "idle" && state.message) {
    return {
      tone: state.status,
      message: state.message,
    };
  }

  if (message) {
    return {
      tone: "error" as const,
      message,
    };
  }

  return null;
}

export function SignUpForm({
  next = "/platform",
  message,
}: {
  next?: string;
  message?: string;
}) {
  const [state, formAction] = useActionState(
    signUpWithPasswordAction,
    initialAuthActionState,
  );
  const resolvedMessage = resolveMessage(state, message);

  return (
    <div className="mt-8 grid gap-5">
      <OAuthButton next={next} />

      <div className="flex items-center gap-3">
        <span className="h-px flex-1 bg-white/10" />
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/28">
          or create with email
        </span>
        <span className="h-px flex-1 bg-white/10" />
      </div>

      {resolvedMessage ? (
        <div
          className={`px-4 py-3 text-sm leading-6 ${
            resolvedMessage.tone === "success"
              ? "border border-[rgba(0,229,160,0.24)] bg-[rgba(0,229,160,0.07)] text-[#b0f5df]"
              : "border border-[rgba(204,48,48,0.28)] bg-[rgba(204,48,48,0.08)] text-[rgba(255,218,218,0.92)]"
          }`}
        >
          {resolvedMessage.message}
        </div>
      ) : null}

      <form action={formAction} className="grid gap-4">
        <input type="hidden" name="next" value={next} />

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/54">
              Full name
            </span>
            <input
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="Operator lead"
              className="h-13 border border-white/10 bg-black/54 px-4 text-sm text-white outline-none transition-colors duration-200 placeholder:text-white/26 focus:border-white/24"
            />
          </label>
          <label className="grid gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/54">
              Company
            </span>
            <input
              name="company"
              type="text"
              autoComplete="organization"
              placeholder="Company name"
              className="h-13 border border-white/10 bg-black/54 px-4 text-sm text-white outline-none transition-colors duration-200 placeholder:text-white/26 focus:border-white/24"
            />
          </label>
        </div>

        <label className="grid gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/54">
            Work email
          </span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            className="h-13 border border-white/10 bg-black/54 px-4 text-sm text-white outline-none transition-colors duration-200 placeholder:text-white/26 focus:border-white/24"
          />
        </label>

        <label className="grid gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/54">
            Password
          </span>
          <input
            name="password"
            type="password"
            autoComplete="new-password"
            placeholder="Create a password"
            className="h-13 border border-white/10 bg-black/54 px-4 text-sm text-white outline-none transition-colors duration-200 placeholder:text-white/26 focus:border-white/24"
          />
        </label>

        <div className="border border-black/10 bg-[#f2efe8] px-4 py-4 text-sm leading-7 text-black/72">
          Start with one workspace and add the rest of the team after setup.
          The first route request and the first operator room should live under
          the same identity surface.
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/40">
            workspace mode / builder + operator
          </span>
          <AuthSubmitButton
            idleLabel="Create workspace"
            pendingLabel="Creating workspace"
          />
        </div>
      </form>
    </div>
  );
}
