import { Resend } from "resend";
import type { NormalizedLead, PlanId } from "@/lib/leads/types";

const PLAN_LABELS: Record<PlanId, string> = {
  "free-audit": "Free Instant Audit",
  "homepage-preview": "Homepage Transformation Preview",
  "renewal-sprint": "Platform Launch",
  "care-plan": "Care Plan",
};

export class LeadDeliveryError extends Error {
  readonly code: "not_configured" | "provider_rejected";

  constructor(code: "not_configured" | "provider_rejected") {
    super(code);
    this.name = "LeadDeliveryError";
    this.code = code;
  }
}

export interface LeadEmail {
  subject: string;
  html: string;
  text: string;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function formatDubaiTimestamp(iso: string): string {
  const date = new Date(iso);
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dubai",
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
    timeZoneName: "short",
  }).format(date);
}

function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 180);
}

function htmlValue(value: string): string {
  return escapeHtml(value).replace(/\n/g, "<br>");
}

function rowsHtml(rows: Array<[string, string]>): string {
  return rows
    .map(
      ([label, value]) =>
        `<tr><th align="left" style="padding:8px 12px 8px 0;vertical-align:top;color:#3d4c59;font-weight:600;">${escapeHtml(label)}</th><td style="padding:8px 0;vertical-align:top;">${htmlValue(value)}</td></tr>`
    )
    .join("");
}

function rowsText(rows: Array<[string, string]>): string {
  return rows.map(([label, value]) => `${label}: ${value}`).join("\n");
}

function utmRows(lead: NormalizedLead): Array<[string, string]> {
  const entries = Object.entries(lead.utm).filter(
    (entry): entry is [string, string] => typeof entry[1] === "string" && entry[1].length > 0
  );
  if (entries.length === 0) return [["UTM", "None provided"]];
  return entries.map(([key, value]) => [key, value]);
}

export function buildLeadEmail(lead: NormalizedLead): LeadEmail {
  const dubai = formatDubaiTimestamp(lead.submittedAt);
  const language = lead.language ?? "Not provided";

  if (lead.type === "contact") {
    const subject = sanitizeHeader(
      `New Safha Jadida lead — ${lead.institution} (${lead.plan})`
    );
    const rows: Array<[string, string]> = [
      ["Submission type", "contact"],
      ["Name", lead.name],
      ["Institution", lead.institution],
      ["Email", lead.email],
      ["Website", lead.website],
      ["Selected plan", `${PLAN_LABELS[lead.plan]} (${lead.plan})`],
      ["Institution type", lead.institutionType],
      ["Founding cohort interest", lead.foundingInterest ? "Yes" : "No"],
      ["Message", lead.message],
      ["Page language", language],
      ["Submitted at", `${dubai} (${lead.submittedAt})`],
      ["Reference", lead.referenceId],
      ...utmRows(lead),
    ];
    return {
      subject,
      html: wrapHtml("New contact lead", rows),
      text: `New Safha Jadida contact lead\n\n${rowsText(rows)}`,
    };
  }

  const subject = sanitizeHeader(
    `New Safha Jadida audit request — ${lead.auditedUrl}`
  );
  const rows: Array<[string, string]> = [
    ["Submission type", "audit"],
    ["Email", lead.email],
    ["Audited website URL", lead.auditedUrl],
    ["Page language", language],
    ["Submitted at", `${dubai} (${lead.submittedAt})`],
    ["Reference", lead.referenceId],
    ...utmRows(lead),
  ];
  return {
    subject,
    html: wrapHtml("New audit request", rows),
    text: `New Safha Jadida audit request\n\n${rowsText(rows)}`,
  };
}

function wrapHtml(heading: string, rows: Array<[string, string]>): string {
  return `<!DOCTYPE html>
<html>
  <body style="margin:0;padding:24px;background:#f8f3e6;color:#14202b;font-family:Georgia,'Times New Roman',serif;line-height:1.5;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:#fffdf8;border:1px solid #d9d0bc;padding:8px 24px 20px;">
      <tr><td>
        <p style="margin:16px 0 0;letter-spacing:0.08em;font-size:12px;color:#0b6655;">SAFHA JADIDA</p>
        <h1 style="margin:8px 0 12px;font-size:22px;font-weight:500;">${escapeHtml(heading)}</h1>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-family:Arial,sans-serif;font-size:14px;">
          ${rowsHtml(rows)}
        </table>
      </td></tr>
    </table>
  </body>
</html>`;
}

function safeErrorDetail(error: { name?: string; message?: string }): string {
  const message = error.message || error.name || "unknown";
  return message.replace(/re_[A-Za-z0-9]+/g, "re_[redacted]").slice(0, 200);
}

export async function sendLeadEmail(lead: NormalizedLead): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.LEAD_NOTIFY_EMAIL?.trim();
  const from = process.env.LEAD_FROM_EMAIL?.trim();

  if (!apiKey || !to || !from) {
    console.error("[lead] email delivery is not configured");
    throw new LeadDeliveryError("not_configured");
  }

  const message = buildLeadEmail(lead);
  const resend = new Resend(apiKey);

  try {
    const result = await resend.emails.send({
      from,
      to,
      subject: message.subject,
      html: message.html,
      text: message.text,
    });

    if (result.error) {
      console.error("[lead] email delivery failed", {
        type: lead.type,
        referenceId: lead.referenceId,
        detail: safeErrorDetail(result.error),
      });
      throw new LeadDeliveryError("provider_rejected");
    }
  } catch (error) {
    if (error instanceof LeadDeliveryError) throw error;
    console.error("[lead] email delivery failed", {
      type: lead.type,
      referenceId: lead.referenceId,
      detail: safeErrorDetail(
        error instanceof Error ? error : { name: "Error" }
      ),
    });
    throw new LeadDeliveryError("provider_rejected");
  }
}
