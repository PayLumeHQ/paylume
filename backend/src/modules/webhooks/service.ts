import crypto from "node:crypto";
import { signWebhook } from "../../utils/crypto.js";

export type WebhookEventName =
  | "payment.created"
  | "payment.pending"
  | "payment.partially_paid"
  | "payment.succeeded"
  | "payment.expired"
  | "refund.recorded"
  | "subscription.created"
  | "subscription.renewal_due"
  | "subscription.renewal_paid"
  | "subscription.canceled";

export function buildWebhookPayload(
  event: WebhookEventName,
  data: Record<string, unknown>,
) {
  return {
    id: crypto.randomUUID(),
    event,
    createdAt: new Date().toISOString(),
    data,
  };
}

export function signedWebhookHeaders(payload: unknown) {
  return {
    "content-type": "application/json",
    "paylume-signature": signWebhook(payload),
  };
}
