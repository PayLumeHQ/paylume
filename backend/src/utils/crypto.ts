import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import { env } from "../config/env.js";

export function randomToken(prefix: string): string {
  return `${prefix}_${crypto.randomBytes(24).toString("base64url")}`;
}

export async function hashSecret(secret: string): Promise<string> {
  return bcrypt.hash(secret + env.API_KEY_SECRET, 12);
}

export async function verifySecret(
  secret: string,
  hash: string,
): Promise<boolean> {
  return bcrypt.compare(secret + env.API_KEY_SECRET, hash);
}

export function signWebhook(payload: unknown, timestamp = Date.now()): string {
  const body = JSON.stringify(payload);
  const digest = crypto
    .createHmac("sha256", env.WEBHOOK_SECRET)
    .update(`${timestamp}.${body}`)
    .digest("hex");
  return `t=${timestamp},v1=${digest}`;
}
