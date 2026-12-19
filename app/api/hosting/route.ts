import { availability, enabled, requests } from "@/lib/host-store";
import { options, parseProposal } from "@/lib/hosting";

export async function GET() {
  if (!enabled()) return Response.json({open:false});
  try {
    return Response.json({open:true, busy:await availability()}, {headers:{"Cache-Control":"no-store"}});
  } catch {
    return Response.json({open:false}, {status:503});
  }
}

export async function POST(req: Request) {
  const fail = (error:string, status=400) => Response.json({error},{status});
  if (!enabled()) return fail("Online requests are closed. Please book a call.",503);
  const body = await req.json().catch(()=>null);
  if (!Number.isInteger(body?.tier)) return fail("Choose a package.");
  const slot = options(body.tier,[]).find(s=>s.starts===body.starts);
  const proposal = parseProposal(body.proposal, body.tier);
  if (!slot || !proposal) return fail("Check your contact details, session answers and time.");
  const {error} = await requests().insert({...slot,tier:body.tier,proposal});
  if (error?.code==="23P01") return fail("Someone just took that time. Please choose another.",409);
  if (error) return fail("Unable to save your request. Please try again.",503);
  return Response.json({ok:true});
}
