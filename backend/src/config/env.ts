import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const schema = z.object({
  DATABASE_URL: z
    .string()
    .min(1)
    .default(
      "postgresql://paylume:paylume@localhost:5432/paylume?schema=public",
    ),
  REDIS_URL: z.string().default("redis://localhost:6379"),
  JWT_SECRET: z.string().min(16).default("dev-secret-change-me"),
  API_KEY_SECRET: z.string().min(16).default("dev-api-key-secret"),
  WEBHOOK_SECRET: z.string().min(16).default("dev-webhook-secret"),
  STELLAR_NETWORK: z.enum(["testnet", "mainnet"]).default("testnet"),
  STELLAR_NETWORK_PASSPHRASE: z
    .string()
    .default("Test SDF Network ; September 2015"),
  STELLAR_HORIZON_URL: z
    .string()
    .url()
    .default("https://horizon-testnet.stellar.org"),
  STELLAR_RPC_URL: z
    .string()
    .url()
    .default("https://soroban-testnet.stellar.org"),
  FRONTEND_URL: z.string().url().default("http://localhost:3000"),
  BACKEND_URL: z.string().url().default("http://localhost:4000"),
  USDC_ASSET_CODE: z.string().default("USDC"),
  USDC_ASSET_ISSUER: z.string().default(""),
});

export const env = schema.parse(process.env);
