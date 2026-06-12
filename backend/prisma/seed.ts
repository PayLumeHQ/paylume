import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const publicKey = "GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWHF";
  await prisma.user.upsert({
    where: { publicKey },
    update: {},
    create: {
      publicKey,
      merchant: {
        create: {
          name: "Demo Paylume Merchant",
          walletAddress: publicKey,
          paymentLinks: {
            create: {
              slug: "demo-xlm",
              amount: "25.00",
              assetCode: "XLM",
              description: "Demo Stellar payment link",
              allowPartial: true,
            },
          },
        },
      },
    },
  });
}

main().finally(async () => prisma.$disconnect());
