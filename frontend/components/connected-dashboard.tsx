"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  BellRing,
  Copy,
  CreditCard,
  KeyRound,
  Link2,
  Plus,
  RefreshCcw,
  Repeat2,
  ShieldCheck,
  WalletCards,
  Webhook,
} from "lucide-react";
import { Button, Panel } from "@/components/ui";
import { WalletConnect } from "@/components/wallet-connect";

const walletKey = "paylume.wallet.publicKey";
const walletNameKey = "paylume.wallet.name";

const metrics = [
  ["Settled volume", "48.2k XLM", "+31%", Activity],
  ["USDC received", "12,840", "+14%", CreditCard],
  ["Active links", "128", "+18%", Link2],
  ["Webhook health", "99.8%", "stable", Webhook],
];

const payments = [
  ["Design subscription", "84.00 XLM", "Partially paid", "Freighter", "2m ago"],
  ["Marketplace order", "242.50 USDC", "Succeeded", "LOBSTR", "14m ago"],
  ["Consulting invoice #1048", "1,200 XLM", "Pending", "xBull", "28m ago"],
  ["Creator membership", "32.00 USDC", "Renewal due", "Rabet", "1h ago"],
];

const actions = [
  [
    "Create payment link",
    "Launch fixed, open, or partial payment checkout.",
    Plus,
  ],
  ["Configure webhook", "Send signed payment events to your app.", Webhook],
  ["Rotate API key", "Keep developer access scoped and auditable.", KeyRound],
  [
    "Record refund",
    "Track full or partial merchant-signed refunds.",
    RefreshCcw,
  ],
];

function shorten(address: string) {
  return `${address.slice(0, 8)}...${address.slice(-6)}`;
}

export function ConnectedDashboard() {
  const [address, setAddress] = useState<string | null>(null);
  const [walletName, setWalletName] = useState<string | null>(null);

  useEffect(() => {
    setAddress(window.localStorage.getItem(walletKey));
    setWalletName(window.localStorage.getItem(walletNameKey));
  }, []);

  if (!address) {
    return (
      <main className="min-h-screen bg-background px-4 py-10 text-foreground sm:px-6">
        <section className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold text-primary">
              Merchant workspace
            </p>
            <h1 className="mt-3 text-4xl font-semibold sm:text-6xl">
              Connect a Stellar wallet to enter PayLume.
            </h1>
            <p className="mt-5 text-lg leading-8 text-muted">
              Choose Freighter, xBull, Rabet, Albedo, or a LOBSTR public-address
              flow. Once connected, this becomes your merchant command center.
            </p>
          </div>
          <Panel className="p-5 sm:p-6">
            <WalletConnect redirectTo="/dashboard" variant="panel" />
          </Panel>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b border-white/10 bg-surface/80">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Link href="/" className="text-lg font-semibold">
              PayLume
            </Link>
            <p className="mt-2 text-sm text-muted">
              Merchant receivables workspace
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="rounded-lg border border-primary/30 bg-primary/10 px-4 py-3 text-sm">
              <p className="font-semibold text-primary">
                {walletName ?? "Connected wallet"}
              </p>
              <p className="mt-1 font-mono text-muted">{shorten(address)}</p>
            </div>
            <Button>
              <Plus size={16} /> New payment link
            </Button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
          <Panel className="overflow-hidden p-0">
            <div className="relative min-h-[300px] p-6 sm:p-8">
              <div className="absolute inset-0 paylume-radial opacity-80" />
              <div className="relative z-10 max-w-2xl">
                <p className="inline-flex items-center gap-2 rounded-md border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                  <ShieldCheck size={15} /> Wallet connected
                </p>
                <h1 className="mt-5 text-4xl font-semibold sm:text-6xl">
                  Your Stellar payment desk is live.
                </h1>
                <p className="mt-4 text-lg leading-8 text-muted">
                  Create links, watch XLM and USDC settlements, handle renewals,
                  and keep webhook delivery visible from one premium workspace.
                </p>
              </div>
            </div>
          </Panel>

          <Panel className="p-6">
            <p className="text-sm font-semibold text-primary">Today</p>
            <div className="mt-5 space-y-4">
              {[
                ["Succeeded", "24 payments"],
                ["Pending", "7 sessions"],
                ["Renewals", "5 due"],
                ["Retries", "1 webhook"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between border-b border-white/10 pb-3 last:border-0 last:pb-0"
                >
                  <span className="text-muted">{label}</span>
                  <span className="font-semibold">{value}</span>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map(([label, value, delta, Icon]) => (
            <Panel key={label as string}>
              <div className="flex items-center justify-between">
                <Icon className="text-primary" size={20} />
                <span className="rounded-md bg-primary/10 px-2 py-1 text-xs font-semibold text-primary">
                  {delta as string}
                </span>
              </div>
              <p className="mt-5 text-sm text-muted">{label as string}</p>
              <p className="mt-2 text-3xl font-semibold">{value as string}</p>
            </Panel>
          ))}
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
          <Panel className="overflow-hidden p-0">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <h2 className="font-semibold">Payment activity</h2>
                <p className="mt-1 text-sm text-muted">
                  Recent XLM and USDC sessions across connected wallets.
                </p>
              </div>
              <button className="text-primary" aria-label="Copy report">
                <Copy size={17} />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="text-muted">
                  <tr className="border-b border-white/10">
                    <th className="px-5 py-3 font-medium">Source</th>
                    <th className="px-5 py-3 font-medium">Amount</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                    <th className="px-5 py-3 font-medium">Wallet</th>
                    <th className="px-5 py-3 font-medium">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map((payment) => (
                    <tr
                      key={payment.join("-")}
                      className="border-b border-white/10 last:border-0"
                    >
                      {payment.map((cell, index) => (
                        <td
                          key={cell}
                          className={`px-5 py-4 ${index === 2 ? "text-primary" : index === 0 ? "font-medium text-foreground" : "text-muted"}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>

          <div className="grid gap-5">
            <Panel>
              <h2 className="font-semibold">Quick actions</h2>
              <div className="mt-4 grid gap-3">
                {actions.map(([title, body, Icon]) => (
                  <button
                    key={title as string}
                    className="rounded-lg border border-white/10 bg-surface p-4 text-left transition hover:border-primary/40"
                  >
                    <div className="flex items-start gap-3">
                      <Icon className="mt-0.5 text-primary" size={18} />
                      <div>
                        <p className="text-sm font-semibold">
                          {title as string}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-muted">
                          {body as string}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </Panel>

            <Panel>
              <h2 className="font-semibold">Renewal queue</h2>
              <div className="mt-4 space-y-3 text-sm">
                <p className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-muted">
                    <Repeat2 size={15} /> Creator membership
                  </span>
                  <span>Today</span>
                </p>
                <p className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-muted">
                    <BellRing size={15} /> SaaS workspace
                  </span>
                  <span>Tomorrow</span>
                </p>
                <p className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-muted">
                    <WalletCards size={15} /> Premium support
                  </span>
                  <span>Friday</span>
                </p>
              </div>
            </Panel>
          </div>
        </div>
      </section>
    </main>
  );
}
