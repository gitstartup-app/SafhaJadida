import { LeadSubmitError } from "@/lib/leads/clientError";
import type { LeadInput, LeadSuccessBody } from "@/lib/leads/types";

export type { PlanId } from "@/lib/leads/types";
export { LeadSubmitError } from "@/lib/leads/clientError";

export interface LeadSubmissionResult {
  ok: true;
  referenceId: string;
  receivedAt: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readFields(value: unknown): Record<string, string> {
  if (!isRecord(value)) return {};
  const fields: Record<string, string> = {};
  for (const [key, field] of Object.entries(value)) {
    if (typeof field === "string") fields[key] = field;
  }
  return fields;
}

function isSuccessBody(value: unknown): value is LeadSuccessBody {
  if (!isRecord(value)) return false;
  return (
    value.ok === true &&
    typeof value.referenceId === "string" &&
    value.referenceId.length > 0 &&
    typeof value.receivedAt === "string"
  );
}

/**
 * Posts a contact or audit lead to /api/lead.
 * Success is returned only when the server confirms delivery.
 */
export async function submitLead(
  payload: LeadInput
): Promise<LeadSubmissionResult> {
  let response: Response;
  try {
    response = await fetch("/api/lead", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new LeadSubmitError("network_error", 0);
  }

  let data: unknown = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (response.ok && isSuccessBody(data)) {
    return {
      ok: true,
      referenceId: data.referenceId,
      receivedAt: data.receivedAt,
    };
  }

  const record = isRecord(data) ? data : {};
  const code = typeof record.error === "string" ? record.error : "delivery_failed";
  throw new LeadSubmitError(code, response.status, readFields(record.fields));
}
