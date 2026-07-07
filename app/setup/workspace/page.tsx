import { redirect } from "next/navigation";
import { ArrowRight, Orbit } from "lucide-react";
import { WorkspaceSetupForm } from "@/components/setup/workspace-setup-form";
import { IconBadge } from "@/components/ui/icon-badge";
import { getWorkspaceContext } from "@/lib/workspace/server";

export const metadata = {
  title: "Workspace Setup",
  description: "Create the first VŒID workspace and choose the initial room.",
};

export default async function WorkspaceSetupPage() {
  const workspaceContext = await getWorkspaceContext();

  if (!workspaceContext.user) {
    redirect("/auth/sign-in?next=/setup/workspace");
  }

  if (workspaceContext.membership?.workspace?.slug) {
    redirect("/platform");
  }

  return (
    <div className="mx-auto max-w-[1640px] px-4 pb-12 sm:px-6 lg:px-8">
      {!workspaceContext.schemaReady ? (
        <section className="mb-4 platform-inverse-panel rounded-[1rem] p-6 sm:p-8">
          <p className="platform-kicker">Schema blocker</p>
          <h2 className="mt-4 max-w-[14ch] text-[clamp(1.55rem,3vw,2.4rem)] leading-[1] tracking-[-0.05em]">
            Run the workspace migrations first.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-black/72">
            Auth is live, but the workspace layer is not ready yet. Run the SQL migrations in Supabase, then refresh.
          </p>
        </section>
      ) : null}

      <section className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="platform-panel rounded-[1rem] p-6 sm:p-8 lg:p-10">
          <p className="platform-kicker">Workspace setup / first run</p>
          <h1 className="mt-6 max-w-[10ch] text-[clamp(2.2rem,5.2vw,4.1rem)] leading-[0.94] tracking-[-0.06em] platform-heading">
            Start the workspace.
          </h1>
          <p className="mt-5 max-w-xl text-[0.98rem] leading-7 platform-copy">
            Name the workspace, choose the default room, and step into the route system.
          </p>

          <div className="platform-band mt-8 overflow-hidden rounded-[0.95rem]">
            <div className="grid gap-px bg-(--platform-border)">
              {[
                ["Identity", "tie the workspace to the operating entity"],
                ["Access", "the first owner can move between both rooms"],
                ["Next", "members and persistence layer follow after setup"],
              ].map(([label, note]) => (
                <div key={label} className="bg-[rgba(8,8,10,0.92)] px-4 py-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] platform-subtle">
                    {label}
                  </p>
                  <p className="mt-3 text-sm leading-6 platform-copy">{note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3 rounded-[0.9rem] border border-(--platform-border) bg-white/[0.02] px-4 py-4">
            <IconBadge icon={Orbit} tone="electric" className="h-10 w-10 rounded-[0.8rem]" size={16} />
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] platform-subtle">
                workspace stance
              </p>
              <p className="mt-2 text-sm leading-6 platform-copy">
                Start with one workspace shell. Rooms stay separate, truth stays shared.
              </p>
            </div>
          </div>
        </div>

        <div className="platform-panel rounded-[1rem] p-6 sm:p-8">
          <p className="platform-kicker">Seed the workspace</p>
          <h2 className="mt-4 max-w-[14ch] text-[clamp(1.55rem,3vw,2.4rem)] leading-[1] tracking-[-0.05em] platform-heading">
            Create the shell first.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-6 platform-copy">
            The initial owner can move between builder and operator immediately.
          </p>
          {workspaceContext.schemaReady ? (
            <div className="mt-8">
              <WorkspaceSetupForm
                defaultCompany={workspaceContext.profile?.company ?? null}
              />
            </div>
          ) : (
            <div className="mt-8 rounded-[0.95rem] border border-white/10 bg-black/44 p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/52">
                Waiting on schema
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/60">
                The form unlocks as soon as the workspace tables exist in Supabase.
              </p>
              <div className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
                migrate
                <ArrowRight size={12} />
                refresh
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
