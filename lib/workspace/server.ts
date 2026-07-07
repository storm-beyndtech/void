import { hasSupabaseConfig } from "@/lib/supabase/config";
import { createServerSupabaseClient } from "@/lib/supabase/server";

type WorkspaceProfile = {
  full_name: string | null;
  company: string | null;
  preferred_surface: "operator" | "builder" | null;
  default_workspace_id: string | null;
};

type WorkspaceRecord = {
  id: string;
  name: string;
  slug: string;
  company: string | null;
};

type WorkspaceMembership = {
  role: "owner" | "operator" | "builder" | "viewer";
  workspace: WorkspaceRecord | null;
};

export type WorkspaceContext = {
  user: {
    id: string;
    email: string | null;
  } | null;
  profile: WorkspaceProfile | null;
  membership: WorkspaceMembership | null;
  schemaReady: boolean;
};

function isMissingRelationError(error: { code?: string; message?: string } | null) {
  if (!error) {
    return false;
  }

  return (
    error.code === "42P01" ||
    error.message?.toLowerCase().includes("does not exist") === true
  );
}

function isBrokenPolicyError(error: { message?: string } | null) {
  if (!error?.message) {
    return false;
  }

  return error.message.toLowerCase().includes("infinite recursion detected in policy");
}

export async function getWorkspaceContext(): Promise<WorkspaceContext> {
  if (!hasSupabaseConfig()) {
    return {
      user: null,
      profile: null,
      membership: null,
      schemaReady: false,
    };
  }

  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      user: null,
      profile: null,
      membership: null,
      schemaReady: false,
    };
  }

  const [{ data: profileData, error: profileError }, { data: membershipData, error: membershipError }] =
    await Promise.all([
      supabase
        .from("profiles")
        .select("full_name, company, preferred_surface, default_workspace_id")
        .eq("id", user.id)
        .maybeSingle(),
      supabase
        .from("workspace_memberships")
        .select("role, workspace:workspaces(id, name, slug, company)")
        .eq("user_id", user.id)
        .limit(1)
        .maybeSingle(),
    ]);

  const schemaReady =
    !isMissingRelationError(profileError) &&
    !isMissingRelationError(membershipError) &&
    !isBrokenPolicyError(profileError) &&
    !isBrokenPolicyError(membershipError);

  return {
    user: {
      id: user.id,
      email: user.email ?? null,
    },
    profile: profileError ? null : (profileData as WorkspaceProfile | null),
    membership: membershipError
      ? null
      : (membershipData as WorkspaceMembership | null),
    schemaReady,
  };
}
