import Fastify from "fastify";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import jwt from "@fastify/jwt";
import rateLimit from "@fastify/rate-limit";
import { env } from "./config/env.js";
import { authRoutes } from "./modules/auth/routes.js";
import { paymentLinkRoutes } from "./modules/payment-links/routes.js";
import { supportedAssets } from "./modules/stellar/assets.js";

export function buildApp() {
  const app = Fastify({ logger: true });
  app.register(cors, { origin: env.FRONTEND_URL, credentials: true });
  app.register(helmet);
  app.register(rateLimit, { max: 200, timeWindow: "1 minute" });
  app.register(jwt, { secret: env.JWT_SECRET });

  app.get("/health", async () => ({ ok: true, service: "paylume-backend" }));
  app.get("/assets", async () => supportedAssets());
  app.register(authRoutes, { prefix: "/v1" });
  app.register(paymentLinkRoutes, { prefix: "/v1" });

  return app;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const app = buildApp();
  app.listen({ port: 4000, host: "0.0.0.0" }).catch((error) => {
    app.log.error(error);
    process.exit(1);
  });
}
