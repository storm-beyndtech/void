import { NextResponse } from "next/server";
import {
  getSiteUrl,
  hasSupabaseConfig,
  normalizeNextPath,
} from "@/lib/supabase/config";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const next = normalizeNextPath(url.searchParams.get("next"));
  const code = url.searchParams.get("code");
  const errorDescription = url.searchParams.get("error_description");
  const origin = getSiteUrl();

  if (!hasSupabaseConfig()) {
    return NextResponse.redirect(
      `${origin}/auth/sign-in?message=${encodeURIComponent(
        "Supabase auth is not configured yet.",
      )}`,
    );
  }

  if (errorDescription) {
    return NextResponse.redirect(
      `${origin}/auth/sign-in?message=${encodeURIComponent(errorDescription)}`,
    );
  }

  if (!code) {
    return NextResponse.redirect(
      `${origin}/auth/sign-in?message=${encodeURIComponent(
        "Missing authentication code. Start the sign-in flow again.",
      )}`,
    );
  }

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    return NextResponse.redirect(
      `${origin}/auth/sign-in?message=${encodeURIComponent(error.message)}`,
    );
  }

  return NextResponse.redirect(`${origin}${next}`);
}
