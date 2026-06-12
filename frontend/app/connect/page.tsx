import { WalletConnect } from "@/components/wallet-connect";

export default function ConnectPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-4 py-10 text-foreground sm:px-6">
      <WalletConnect variant="panel" />
    </main>
  );
}
