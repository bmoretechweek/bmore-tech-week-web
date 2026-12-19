import { getSupabase, isSupabaseConfigured } from "./supabase";
import type { Slot } from "./hosting";

export function enabled() {
  return process.env.HOSTING_OPEN === "true" && isSupabaseConfigured();
}
export const requests = () => getSupabase().from("host_requests");

export async function availability(): Promise<Slot[]> {
  const {data,error} = await requests().select("room,starts,ends").in("status",["pending","approved","confirmed"]);
  if (error) throw error;
  return data;
}
