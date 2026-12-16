import { handleLeadRequest } from "@/lib/leads/handleLead";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 15;

export async function POST(request: Request): Promise<Response> {
  return handleLeadRequest(request);
}
