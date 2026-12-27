import type { NormalizedLead } from "@/lib/leads/types";

export const SHEET_TIMEOUT_MS = 5000;

export type SheetResult = "sent" | "skipped" | "failed";

export function toSheetPayload(lead: NormalizedLead): Record<string, string> {
  const payload: Record<string, string> = {
    reference_id: lead.referenceId,
    submitted_at: lead.submittedAt,
    type: lead.type,
    name: "",
    institution: "",
    email: lead.email,
    website: "",
    audited_url: "",
    plan: "",
    institution_type: "",
    founding_interest: "",
    message: "",
    language: lead.language ?? "",
    utm_source: lead.utm.utm_source ?? "",
    utm_medium: lead.utm.utm_medium ?? "",
    utm_campaign: lead.utm.utm_campaign ?? "",
    utm_term: lead.utm.utm_term ?? "",
    utm_content: lead.utm.utm_content ?? "",
  };

  if (lead.type === "contact") {
    payload.name = lead.name;
    payload.institution = lead.institution;
    payload.website = lead.website;
    payload.plan = lead.plan;
    payload.institution_type = lead.institutionType;
    payload.founding_interest = lead.foundingInterest ? "yes" : "no";
    payload.message = lead.message;
  } else {
    payload.audited_url = lead.auditedUrl;
  }

  return payload;
}

function isHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Apps Script web apps answer the first POST with a redirect. Fetch would
 * turn that redirect into a GET and drop the JSON body, so the first hop is
 * followed manually and the body is posted again.
 */
async function postJsonFollowingRedirect(
  url: string,
  body: string,
  signal: AbortSignal
): Promise<Response> {
  const first = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    redirect: "manual",
    signal,
  });

  if (first.status < 300 || first.status >= 400) return first;

  const location = first.headers.get("location");
  if (!location || !isHttpsUrl(location)) return first;

  return fetch(location, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    redirect: "follow",
    signal,
  });
}

export async function recordLeadInSheet(lead: NormalizedLead): Promise<SheetResult> {
  const url = process.env.LEADS_SHEET_WEBHOOK_URL?.trim();
  if (!url) return "skipped";

  if (!isHttpsUrl(url)) {
    console.error("[lead] sheets webhook URL is not https", { type: lead.type });
    return "failed";
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SHEET_TIMEOUT_MS);

  try {
    const response = await postJsonFollowingRedirect(
      url,
      JSON.stringify(toSheetPayload(lead)),
      controller.signal
    );
    const text = await response.text();

    if (!response.ok) {
      console.error("[lead] sheets webhook failed", {
        type: lead.type,
        status: response.status,
      });
      return "failed";
    }

    try {
      const parsed: unknown = JSON.parse(text);
      if (
        parsed &&
        typeof parsed === "object" &&
        "ok" in parsed &&
        (parsed as { ok: unknown }).ok === false
      ) {
        console.error("[lead] sheets webhook rejected the row", {
          type: lead.type,
          status: response.status,
        });
        return "failed";
      }
    } catch {
      console.error("[lead] sheets webhook returned a non-JSON response", {
        type: lead.type,
        status: response.status,
      });
      return "failed";
    }

    return "sent";
  } catch (error) {
    console.error("[lead] sheets webhook failed", {
      type: lead.type,
      reason: error instanceof Error ? error.name : "Error",
    });
    return "failed";
  } finally {
    clearTimeout(timer);
  }
}
