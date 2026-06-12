import { notFound } from "next/navigation";
import { Lock } from "lucide-react";
import { Panel } from "@/components/ui";
import { WalletConnect } from "@/components/wallet-connect";
import { getCheckout } from "@/lib/api";

export default async function CheckoutPage({
  params,
}: {
  params: { slug: string };
}) {
  const checkout = await getCheckout(params.slug);
  if (!checkout) notFound();

  return (
    <main className="grid min-h-screen place-items-center bg-background px-5 py-10 text-foreground">
      <Panel className="w-full max-w-md p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-muted">Pay {checkout.merchant.name}</p>
            <h1 className="mt-2 text-2xl font-semibold">
              {checkout.description}
            </h1>
          </div>
          <Lock size={20} />
        </div>
        <div className="my-6 rounded-lg border border-white/10 bg-surface p-5">
          <p className="text-sm text-muted">Amount due</p>
          <p className="mt-1 text-4xl font-semibold">
            {checkout.openAmount ? "Open" : checkout.amount}{" "}
            {checkout.assetCode}
          </p>
          {checkout.allowPartial ? (
            <p className="mt-2 text-sm text-muted">Partial payments accepted</p>
          ) : null}
        </div>
        <div className="space-y-2 text-sm text-muted">
          <p>
            Merchant wallet: {checkout.merchant.walletAddress.slice(0, 8)}...
            {checkout.merchant.walletAddress.slice(-6)}
          </p>
          <p>Network: Stellar testnet</p>
        </div>
        <WalletConnect
          mode="checkout"
          className="mt-6"
          variant="panel"
          redirectTo={null}
        />
      </Panel>
    </main>
  );
}
