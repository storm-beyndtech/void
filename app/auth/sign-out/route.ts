import { NextResponse } from "next/server";
import { getSiteUrl } from "@/lib/supabase/config";
import { hasSupabaseConfig } from "@/lib/supabase/config";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function POST() {
  if (hasSupabaseConfig()) {
    const supabase = await createServerSupabaseClient();
    await supabase.auth.signOut();
  }

  return NextResponse.redirect(`${getSiteUrl()}/auth/sign-in`);
}
