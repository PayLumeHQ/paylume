export const backendUrl =
  process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:4000";

export async function getCheckout(slug: string) {
  const res = await fetch(`${backendUrl}/v1/checkout/${slug}`, {
    next: { revalidate: 5 },
  });
  if (!res.ok) return null;
  return res.json() as Promise<{
    id: string;
    slug: string;
    amount: string | null;
    assetCode: string;
    description: string;
    allowPartial: boolean;
    openAmount: boolean;
    merchant: { name: string; walletAddress: string };
  }>;
}
