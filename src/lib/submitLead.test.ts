import { afterEach, describe, expect, it, vi } from "vitest";
import { submitLead } from "@/lib/submitLead";

const payload = {
  type: "audit" as const,
  email: "dean@university.edu.ae",
  audited_url: "https://university.edu.ae/",
  language: "en" as const,
};

describe("submitLead", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("returns the server reference only after a confirmed success", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          ok: true,
          referenceId: "SJ-OK",
          receivedAt: "2026-06-15T08:30:00.000Z",
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      )
    );
    vi.stubGlobal("fetch", fetchMock);

    await expect(submitLead(payload)).resolves.toEqual({
      ok: true,
      referenceId: "SJ-OK",
      receivedAt: "2026-06-15T08:30:00.000Z",
    });
    expect(fetchMock.mock.calls[0]?.[0]).toBe("/api/lead");
    expect(fetchMock.mock.calls[0]?.[1]).toMatchObject({ method: "POST" });
  });

  it("surfaces field errors and does not treat a failed delivery as success", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValueOnce(
          new Response(
            JSON.stringify({
              ok: false,
              error: "validation_error",
              fields: { email: "invalid_email" },
            }),
            { status: 400, headers: { "Content-Type": "application/json" } }
          )
        )
        .mockResolvedValueOnce(
          new Response(JSON.stringify({ ok: false, error: "delivery_failed" }), {
            status: 502,
            headers: { "Content-Type": "application/json" },
          })
        )
    );

    await expect(submitLead(payload)).rejects.toMatchObject({
      code: "validation_error",
      status: 400,
      fields: { email: "invalid_email" },
    });
    await expect(submitLead(payload)).rejects.toMatchObject({
      code: "delivery_failed",
      status: 502,
    });
  });

  it("reports a network failure instead of a saved lead", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    await expect(submitLead(payload)).rejects.toMatchObject({
      code: "network_error",
      status: 0,
    });
  });
});
