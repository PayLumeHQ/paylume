"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, ExternalLink, Loader2, WalletCards } from "lucide-react";
import clsx from "clsx";
import type { ModuleInterface } from "@creit.tech/stellar-wallets-kit/types";
import { AlbedoModule } from "@creit.tech/stellar-wallets-kit/modules/albedo";
import { FreighterModule } from "@creit.tech/stellar-wallets-kit/modules/freighter";
import { LobstrModule } from "@creit.tech/stellar-wallets-kit/modules/lobstr";
import { RabetModule } from "@creit.tech/stellar-wallets-kit/modules/rabet";
import { xBullModule } from "@creit.tech/stellar-wallets-kit/modules/xbull";

const walletKey = "paylume.wallet.publicKey";
const walletNameKey = "paylume.wallet.name";

type WalletId = "freighter" | "lobstr" | "xbull" | "rabet" | "albedo";

type WalletConfig = {
  id: WalletId;
  module: ModuleInterface;
  domain: string;
  assets: string;
  unavailableAction: "Install" | "Learn more";
};

const walletConfigs: WalletConfig[] = [
  {
    id: "freighter",
    module: new FreighterModule(),
    domain: "freighter.app",
    assets: "XLM + Stellar assets",
    unavailableAction: "Install",
  },
  {
    id: "lobstr",
    module: new LobstrModule(),
    domain: "lobstr.co",
    assets: "XLM + USDC",
    unavailableAction: "Install",
  },
  {
    id: "xbull",
    module: new xBullModule(),
    domain: "xbull.app",
    assets: "XLM + USDC trustlines",
    unavailableAction: "Learn more",
  },
  {
    id: "rabet",
    module: new RabetModule(),
    domain: "rabet.io",
    assets: "XLM + Stellar assets",
    unavailableAction: "Install",
  },
  {
    id: "albedo",
    module: new AlbedoModule(),
    domain: "albedo.link",
    assets: "XLM + issued assets",
    unavailableAction: "Learn more",
  },
];

function shorten(publicKey: string) {
  return `${publicKey.slice(0, 6)}...${publicKey.slice(-6)}`;
}

export function WalletConnect({
  mode = "default",
  className,
  redirectTo = "/dashboard",
  variant = "compact",
}: {
  mode?: "default" | "checkout";
  className?: string;
  redirectTo?: string | null;
  variant?: "compact" | "panel";
}) {
  const router = useRouter();
  const [publicKey, setPublicKey] = useState<string | null>(null);
  const [walletName, setWalletName] = useState<string | null>(null);
  const [availability, setAvailability] = useState<Record<WalletId, boolean>>({
    freighter: false,
    lobstr: false,
    xbull: false,
    rabet: false,
    albedo: false,
  });
  const [connectingWallet, setConnectingWallet] = useState<WalletId | null>(
    null,
  );
  const [message, setMessage] = useState("");

  const availableWallets = useMemo(
    () => walletConfigs.filter((wallet) => availability[wallet.id]),
    [availability],
  );
  const unavailableWallets = useMemo(
    () => walletConfigs.filter((wallet) => !availability[wallet.id]),
    [availability],
  );

  useEffect(() => {
    const cached = window.localStorage.getItem(walletKey);
    const cachedName = window.localStorage.getItem(walletNameKey);
    if (cached) {
      setPublicKey(cached);
      setWalletName(cachedName);
    }

    let mounted = true;

    async function detectWallets() {
      const entries = await Promise.all(
        walletConfigs.map(async (wallet) => {
          try {
            return [wallet.id, await wallet.module.isAvailable()] as const;
          } catch {
            return [wallet.id, false] as const;
          }
        }),
      );

      if (!mounted) return;
      setAvailability(Object.fromEntries(entries) as Record<WalletId, boolean>);
    }

    detectWallets();
    const detectionTimer = window.setTimeout(detectWallets, 700);
    return () => {
      mounted = false;
      window.clearTimeout(detectionTimer);
    };
  }, []);

  function persist(address: string, name: string) {
    window.localStorage.setItem(walletKey, address);
    window.localStorage.setItem(walletNameKey, name);
    setPublicKey(address);
    setWalletName(name);
    if (mode !== "checkout" && redirectTo) router.push(redirectTo);
  }

  async function connect(wallet: WalletConfig) {
    if (!availability[wallet.id]) {
      window.open(wallet.module.productUrl, "_blank", "noopener,noreferrer");
      return;
    }

    setConnectingWallet(wallet.id);
    setMessage("");

    try {
      const { address } = await wallet.module.getAddress();
      if (!address) {
        setMessage(
          `${wallet.module.productName} did not return a Stellar public key. Unlock the wallet and try again.`,
        );
        return;
      }
      persist(address, wallet.module.productName);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : `Could not connect ${wallet.module.productName}.`,
      );
    } finally {
      setConnectingWallet(null);
    }
  }

  if (publicKey) {
    return (
      <div className={className}>
        <div className="flex min-h-11 items-center justify-center gap-2 rounded-md border border-primary/30 bg-primary/10 px-4 text-sm font-semibold text-primary">
          <CheckCircle2 size={16} />
          {mode === "checkout"
            ? "Ready to pay"
            : `${walletName ?? "Wallet"} ${shorten(publicKey)}`}
        </div>
        {mode === "checkout" ? (
          <p className="mt-3 text-center text-sm text-muted">
            Connected with {walletName ?? "wallet"} as {shorten(publicKey)}.
          </p>
        ) : null}
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <div className={className}>
        <a
          href="/connect"
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[linear-gradient(135deg,#14B6FF_0%,#7C3AED_100%)] px-4 text-sm font-semibold text-white shadow-panel transition hover:brightness-110 sm:w-auto"
        >
          <WalletCards size={16} />
          {mode === "checkout" ? "Choose wallet to pay" : "Connect wallet"}
        </a>
      </div>
    );
  }

  return (
    <div className={className}>
      <div className="mx-auto w-full max-w-xl rounded-[22px] bg-[#F8F8FA] p-6 text-[#25272D] shadow-[0_24px_90px_rgba(0,0,0,0.35)] sm:p-9">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Connect a wallet
          </h2>
          <p className="mt-4 text-base leading-7 text-[#737780]">
            Select the Stellar wallet you want to connect to PayLume.
          </p>
        </div>

        <div className="mt-8">
          <p className="text-sm font-semibold text-[#737780]">
            Available wallets
          </p>
          <div className="mt-4 grid gap-3">
            {availableWallets.map((wallet) => (
              <WalletRow
                key={wallet.id}
                wallet={wallet}
                available
                connecting={connectingWallet === wallet.id}
                onConnect={() => connect(wallet)}
              />
            ))}
            {!availableWallets.length ? (
              <div className="rounded-2xl border border-[#E4E6EA] bg-white p-5 text-sm leading-6 text-[#737780]">
                No wallet is ready yet. Install or unlock one below, then
                refresh this page.
              </div>
            ) : null}
          </div>
        </div>

        <div className="mt-8">
          <p className="text-sm font-semibold text-[#737780]">Other wallets</p>
          <div className="mt-4 grid gap-3">
            {unavailableWallets.map((wallet) => (
              <WalletRow
                key={wallet.id}
                wallet={wallet}
                available={false}
                connecting={false}
                onConnect={() => connect(wallet)}
              />
            ))}
          </div>
        </div>

        {message ? (
          <p className="mt-5 rounded-xl bg-[#FFF4E5] p-3 text-sm leading-6 text-[#8A4B00]">
            {message}
          </p>
        ) : null}
      </div>
    </div>
  );
}

function WalletRow({
  wallet,
  available,
  connecting,
  onConnect,
}: {
  wallet: WalletConfig;
  available: boolean;
  connecting: boolean;
  onConnect: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#E4E6EA] bg-white p-4">
      <div className="flex min-w-0 items-center gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-xl bg-neutral-950">
          <img
            src={wallet.module.productIcon}
            alt={`${wallet.module.productName} icon`}
            className="h-8 w-8 object-contain"
            referrerPolicy="no-referrer"
          />
        </span>
        <div className="min-w-0">
          <p className="truncate text-base font-semibold text-[#2A2D33]">
            {wallet.module.productName}
          </p>
          <p className="mt-1 truncate text-sm text-[#7B808A]">
            {wallet.domain}
          </p>
          <p className="mt-1 text-xs text-[#9AA0AA]">{wallet.assets}</p>
        </div>
      </div>
      <button
        type="button"
        onClick={onConnect}
        className={clsx(
          "inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition",
          available
            ? "bg-[#2F3033] text-white hover:bg-black"
            : "border border-[#E7E8EC] bg-white text-[#747983] shadow-sm hover:text-[#2A2D33]",
        )}
      >
        {connecting ? <Loader2 className="animate-spin" size={16} /> : null}
        {available ? "Connect" : `${wallet.unavailableAction} →`}
        {!available ? <ExternalLink size={13} /> : null}
      </button>
    </div>
  );
}
