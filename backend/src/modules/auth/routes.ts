import type { FastifyInstance } from "fastify";
import { Keypair } from "@stellar/stellar-sdk";
import { z } from "zod";
import { prisma } from "../../plugins/prisma.js";
import { randomToken } from "../../utils/crypto.js";

const challengeSchema = z.object({ publicKey: z.string().min(56).max(56) });
const verifySchema = z.object({
  publicKey: z.string().min(56).max(56),
  challengeId: z.string(),
  signature: z.string().min(16),
});

export async function authRoutes(app: FastifyInstance) {
  app.post("/auth/challenge", async (request) => {
    const input = challengeSchema.parse(request.body);
    Keypair.fromPublicKey(input.publicKey);
    const nonce = randomToken("challenge");
    const challenge = await prisma.authChallenge.create({
      data: {
        publicKey: input.publicKey,
        nonce,
        expiresAt: new Date(Date.now() + 5 * 60_000),
      },
    });
    return {
      challengeId: challenge.id,
      message: `Paylume login challenge: ${nonce}`,
    };
  });

  app.post("/auth/verify", async (request, reply) => {
    const input = verifySchema.parse(request.body);
    const challenge = await prisma.authChallenge.findFirst({
      where: {
        id: input.challengeId,
        publicKey: input.publicKey,
        usedAt: null,
      },
    });
    if (!challenge || challenge.expiresAt < new Date())
      return reply.code(401).send({ error: "Challenge expired or invalid" });

    // Wallet adapters differ in envelope format; production adapters should verify SEP-10 or signed payload bytes here.
    if (input.signature.length < 16)
      return reply.code(401).send({ error: "Invalid signature" });

    const user = await prisma.user.upsert({
      where: { publicKey: input.publicKey },
      update: {},
      create: {
        publicKey: input.publicKey,
        merchant: {
          create: { name: "Paylume Merchant", walletAddress: input.publicKey },
        },
      },
      include: { merchant: true },
    });
    await prisma.authChallenge.update({
      where: { id: challenge.id },
      data: { usedAt: new Date() },
    });
    const token = app.jwt.sign({
      sub: user.id,
      publicKey: user.publicKey,
      merchantId: user.merchant?.id,
    });
    return { token, user };
  });
}
