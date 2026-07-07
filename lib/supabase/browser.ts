import { createBrowserClient } from "@supabase/ssr";
import { getSupabaseConfig } from "@/lib/supabase/config";

let client: ReturnType<typeof createBrowserClient> | null = null;

export function createBrowserSupabaseClient() {
  if (client) {
    return client;
  }

  const { supabaseUrl, publishableKey } = getSupabaseConfig();

  client = createBrowserClient(supabaseUrl, publishableKey);
  return client;
}
