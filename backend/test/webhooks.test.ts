import { describe, expect, it } from "vitest";
import {
  buildWebhookPayload,
  signedWebhookHeaders,
} from "../src/modules/webhooks/service.js";

describe("webhook service", () => {
  it("builds signed Paylume webhook headers", () => {
    const payload = buildWebhookPayload("payment.succeeded", {
      paymentId: "pay_123",
    });
    const headers = signedWebhookHeaders(payload);
    expect(payload.event).toBe("payment.succeeded");
    expect(headers["paylume-signature"]).toContain("v1=");
  });
});
