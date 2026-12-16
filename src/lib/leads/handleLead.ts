import { resolveClientIp } from "@/lib/leads/clientIp";
import { LeadDeliveryError, sendLeadEmail } from "@/lib/leads/email";
import { consumeRateLimit } from "@/lib/leads/rateLimit";
import { readJsonBody } from "@/lib/leads/readBody";
import { createReferenceId } from "@/lib/leads/reference";
import { recordLeadInSheet } from "@/lib/leads/sheets";
import type { LeadSuccessBody, NormalizedLead, ValidatedLead } from "@/lib/leads/types";
import { isHoneypotTripped, validateLead } from "@/lib/leads/validate";

function stampLead(
  lead: ValidatedLead,
  submittedAt: string,
  referenceId: string
): NormalizedLead {
  if (lead.type === "contact") {
    return { ...lead, submittedAt, referenceId };
  }
  return { ...lead, submittedAt, referenceId };
}

function json(body: unknown, status: number, extra?: Record<string, string>): Response {
  return Response.json(body, {
    status,
    headers: {
      "cache-control": "no-store",
      ...extra,
    },
  });
}

function successBody(referenceId: string, receivedAt: string): LeadSuccessBody {
  return { ok: true, referenceId, receivedAt };
}

export async function handleLeadRequest(request: Request): Promise<Response> {
  const parsed = await readJsonBody(request);
  if (!parsed.ok) {
    return json({ ok: false, error: parsed.error }, parsed.status);
  }

  const ip = resolveClientIp(request.headers);
  const limit = consumeRateLimit(`lead:${ip}`);
  if (!limit.allowed) {
    return json(
      {
        ok: false,
        error: "rate_limited",
        retryAfterSeconds: limit.retryAfterSeconds,
      },
      429,
      { "retry-after": String(limit.retryAfterSeconds) }
    );
  }

  if (isHoneypotTripped(parsed.value)) {
    const receivedAt = new Date().toISOString();
    console.info("[lead] honeypot rejected");
    return json(successBody(createReferenceId(), receivedAt), 200);
  }

  const validation = validateLead(parsed.value);
  if (!validation.ok) {
    if (validation.error === "validation_error") {
      return json(
        { ok: false, error: "validation_error", fields: validation.fields },
        400
      );
    }
    return json({ ok: false, error: validation.error }, 400);
  }

  const receivedAt = new Date().toISOString();
  const lead = stampLead(validation.lead, receivedAt, createReferenceId());

  try {
    await sendLeadEmail(lead);
  } catch (error) {
    if (error instanceof LeadDeliveryError) {
      const status = error.code === "not_configured" ? 500 : 502;
      return json({ ok: false, error: "delivery_failed" }, status);
    }
    console.error("[lead] unexpected delivery error", {
      type: lead.type,
      referenceId: lead.referenceId,
      reason: error instanceof Error ? error.name : "Error",
    });
    return json({ ok: false, error: "server_error" }, 500);
  }

  const sheetResult = await recordLeadInSheet(lead);
  if (sheetResult === "failed") {
    console.error("[lead] sheet record failed after email delivery", {
      type: lead.type,
      referenceId: lead.referenceId,
    });
  }

  return json(successBody(lead.referenceId, receivedAt), 200);
}
