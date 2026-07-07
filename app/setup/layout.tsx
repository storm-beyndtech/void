import type { ReactNode } from "react";
import { PlatformShell } from "@/components/platform/platform-shell";
import { getWorkspaceContext } from "@/lib/workspace/server";

export default async function SetupLayout({
  children,
}: {
  children: ReactNode;
}) {
  const workspaceContext = await getWorkspaceContext();

  return (
    <PlatformShell
      userEmail={workspaceContext.user?.email ?? null}
      workspaceName={workspaceContext.membership?.workspace?.name ?? null}
      workspaceRole={workspaceContext.membership?.role ?? null}
    >
      {children}
    </PlatformShell>
  );
}
