export type PlanId =
  | "free-audit"
  | "homepage-preview"
  | "renewal-sprint"
  | "care-plan";

export interface LeadPayload {
  source: "contact-form" | "audit-report-gate";
  locale: "en" | "ar";
  name?: string;
  institution?: string;
  email: string;
  websiteUrl?: string;
  plan?: PlanId;
  message?: string;
  submittedAt: string;
}

export interface LeadSubmissionResult {
  ok: true;
  referenceId: string;
  receivedAt: string;
}

/**
 * submitLead() — Primary Lead Capture Integration Boundary
 * -------------------------------------------------------------------------
 * Replace the simulated delay below with your production API / CRM webhook
 * (e.g., POST /api/leads, HubSpot, Resend, or Cloudflare Worker endpoint)
 * when connecting a backend in v2.
 */
export async function submitLead(
  payload: LeadPayload
): Promise<LeadSubmissionResult> {
  // Simulated network latency for v1 static/frontend-only deployment.
  await new Promise<void>((resolve) => {
    setTimeout(resolve, 650);
  });

  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const referenceId = `SJ-${stamp}`;

  if (typeof window !== "undefined" && process.env.NODE_ENV === "development") {
    // Helpful local visibility without leaking PII in production builds
    console.info("[Safha Jadida] Lead captured (v1 client mode):", {
      referenceId,
      source: payload.source,
      plan: payload.plan,
      locale: payload.locale,
    });
  }

  return {
    ok: true,
    referenceId,
    receivedAt: new Date().toISOString(),
  };
}
