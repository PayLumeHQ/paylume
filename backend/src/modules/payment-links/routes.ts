import type { FastifyInstance } from "fastify";
import crypto from "node:crypto";
import { z } from "zod";
import { prisma } from "../../plugins/prisma.js";

const paymentLinkSchema = z.object({
  merchantId: z.string(),
  amount: z.string().optional(),
  assetCode: z.string().default("XLM"),
  assetIssuer: z.string().optional(),
  description: z.string().min(1),
  allowPartial: z.boolean().default(false),
  openAmount: z.boolean().default(false),
  expiresAt: z.string().datetime().optional(),
  successUrl: z.string().url().optional(),
  cancelUrl: z.string().url().optional(),
});

export async function paymentLinkRoutes(app: FastifyInstance) {
  app.get("/payment-links", async (request) => {
    const merchantId = (request.query as { merchantId?: string }).merchantId;
    return prisma.paymentLink.findMany({
      where: merchantId ? { merchantId } : undefined,
      orderBy: { createdAt: "desc" },
    });
  });

  app.post("/payment-links", async (request) => {
    const input = paymentLinkSchema.parse(request.body);
    const link = await prisma.paymentLink.create({
      data: {
        ...input,
        slug: crypto.randomUUID().slice(0, 12),
        expiresAt: input.expiresAt ? new Date(input.expiresAt) : null,
      },
    });
    return {
      ...link,
      checkoutUrl: `${process.env.FRONTEND_URL ?? "http://localhost:3000"}/checkout/${link.slug}`,
    };
  });

  app.get("/checkout/:slug", async (request, reply) => {
    const { slug } = request.params as { slug: string };
    const link = await prisma.paymentLink.findUnique({
      where: { slug },
      include: { merchant: true },
    });
    if (!link || link.archivedAt)
      return reply.code(404).send({ error: "Payment link not found" });
    return link;
  });
}
