import { applications, enabled } from "@/lib/host-store";
import { parseProposal } from "@/lib/hosting";

export async function GET() {
  return Response.json({ open: enabled() }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: Request) {
  const fail = (error: string, status: number) => Response.json({ error }, { status });
  if (!enabled()) return fail("Online applications are closed. Please book a call.", 503);
  const body = await req.json().catch(() => null);
  const proposal = parseProposal(body?.proposal, body?.tier);
  if (!proposal) return fail("Check your package, contact details, session and registration answers.", 400);
  const { error } = await applications().insert({ tier: body.tier, proposal });
  if (error) return fail("Unable to save your application. Please try again.", 503);
  return Response.json({ ok: true });
}
