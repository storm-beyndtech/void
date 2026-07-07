"use client";

import { useActionState } from "react";
import { createWorkspaceAction } from "@/app/setup/actions";
import { AuthSubmitButton } from "@/components/auth/auth-submit-button";
import { initialSetupActionState } from "@/lib/setup/setup-action-state";

export function WorkspaceSetupForm({
  defaultCompany,
}: {
  defaultCompany?: string | null;
}) {
  const [state, formAction] = useActionState(
    createWorkspaceAction,
    initialSetupActionState,
  );

  return (
    <form action={formAction} className="grid gap-4">
      {state.status === "error" ? (
        <div className="border border-[rgba(255,106,106,0.24)] bg-[rgba(255,106,106,0.08)] px-4 py-3 text-sm leading-6 text-[rgba(255,218,218,0.92)]">
          {state.message}
        </div>
      ) : null}

      <label className="grid gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/54">
          Workspace name
        </span>
        <input
          name="workspaceName"
          type="text"
          placeholder="VŒID Treasury"
          className="h-13 border border-white/10 bg-black/54 px-4 text-sm text-white outline-none transition-colors duration-200 placeholder:text-white/26 focus:border-white/24"
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/54">
            Workspace slug
          </span>
          <input
            name="workspaceSlug"
            type="text"
            placeholder="voeid-treasury"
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
            defaultValue={defaultCompany ?? ""}
            placeholder="Company name"
            className="h-13 border border-white/10 bg-black/54 px-4 text-sm text-white outline-none transition-colors duration-200 placeholder:text-white/26 focus:border-white/24"
          />
        </label>
      </div>

      <fieldset className="grid gap-3 border border-white/10 bg-white/[0.03] p-4">
        <legend className="px-1 font-mono text-[11px] uppercase tracking-[0.16em] text-white/54">
          Default room
        </legend>

        <label className="flex items-start gap-3 border border-white/10 bg-black/40 px-4 py-4">
          <input
            type="radio"
            name="preferredSurface"
            value="operator"
            defaultChecked
            className="mt-1"
          />
          <span>
            <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-white/68">
              Operator first
            </span>
            <span className="mt-2 block text-sm leading-6 text-white/56">
              Start in corridor posture, route health, and fallback control.
            </span>
          </span>
        </label>

        <label className="flex items-start gap-3 border border-white/10 bg-black/40 px-4 py-4">
          <input
            type="radio"
            name="preferredSurface"
            value="builder"
            className="mt-1"
          />
          <span>
            <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-white/68">
              Builder first
            </span>
            <span className="mt-2 block text-sm leading-6 text-white/56">
              Start in the request contract, integration shape, and response tooling.
            </span>
          </span>
        </label>
      </fieldset>

      <div className="border border-black/10 bg-[#f2efe8] px-4 py-4 text-sm leading-7 text-black/72">
        This is the first shared room for both builders and operators. You can
        split permissions later, but the route truth should begin in one
        workspace.
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/40">
          workspace seed / owner + first room
        </span>
        <AuthSubmitButton
          idleLabel="Create workspace"
          pendingLabel="Creating workspace"
        />
      </div>
    </form>
  );
}
