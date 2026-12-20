import { getSupabase, isSupabaseConfigured } from "./supabase";

export function enabled() {
  return process.env.HOSTING_OPEN === "true" && isSupabaseConfigured();
}
export const applications = () => getSupabase().from("host_applications");
