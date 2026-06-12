import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BellRing,
  Check,
  Code2,
  Copy,
  CreditCard,
  KeyRound,
  Layers3,
  Link2,
  LockKeyhole,
  ReceiptText,
  RefreshCcw,
  Repeat2,
  ShieldCheck,
  Sparkles,
  WalletCards,
  Webhook,
} from "lucide-react";
import { Button } from "@/components/ui";
import { WalletConnect } from "@/components/wallet-connect";

const nav = [
  ["Command", "#command"],
  ["Checkout", "#checkout"],
  ["Reliability", "#reliability"],
  ["Docs", "#docs"],
];

const commandTiles = [
  ["Links created", "1,284", "+18%", Link2],
  ["Settled volume", "48.2k XLM", "+31%", BarChart3],
  ["Active plans", "92", "+12%", Repeat2],
  ["Refund records", "37", "synced", RefreshCcw],
];

const checkoutModes = [
  [
    "One-time invoice",
    "Collect exact Stellar payments with expiration and customer metadata.",
  ],
  [
    "Open amount link",
    "Let patrons, donors, or customers choose the payment amount.",
  ],
  [
    "Recurring renewal",
    "Send customer-approved renewal sessions without custody.",
  ],
];

const reliability = [
  [
    "Webhook signatures",
    "Every merchant notification is signed with HMAC headers.",
    Webhook,
  ],
  [
    "API key controls",
    "Issue, rotate, and revoke developer keys for programmatic workflows.",
    KeyRound,
  ],
  [
    "Contract evidence",
    "Soroban modules record merchant, intent, subscription, and refund state.",
    Layers3,
  ],
  [
    "Wallet-first auth",
    "Merchants sign challenges instead of managing passwords.",
    LockKeyhole,
  ],
];

const footerColumns = [
  {
    title: "Product",
    links: ["Payment links", "Invoices", "Subscriptions", "Refund tracking"],
  },
  {
    title: "Developers",
    links: ["API docs", "Webhooks", "Widget", "Contract IDs"],
  },
  {
    title: "Project",
    links: ["GitHub", "GrantFox plan", "Security", "Roadmap"],
  },
];

function OrbitalPreview() {
  return (
    <div className="relative min-h-[520px] lg:min-h-[620px]">
      <div className="absolute inset-0 rounded-full border border-primary/20" />
      <div className="absolute inset-10 rounded-full border border-secondary/20" />
      <div className="absolute inset-20 rounded-full border border-white/10" />

      <div className="absolute left-1/2 top-1/2 w-[min(92vw,520px)] -translate-x-1/2 -translate-y-1/2 rounded-lg border border-white/10 bg-card/95 p-4 shadow-panel backdrop-blur sm:p-5">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-muted">
              PayLume session
            </p>
            <h2 className="mt-2 text-xl font-semibold">Design subscription</h2>
          </div>
          <span className="rounded-md bg-primary px-2 py-1 text-xs font-semibold text-background">
            Live
          </span>
        </div>

        <div className="mt-5 rounded-lg border border-white/10 bg-surface p-5">
          <p className="text-sm text-muted">Amount requested</p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <p className="text-5xl font-semibold">84.00 XLM</p>
            <p className="text-sm text-muted">Due in 18:42</p>
          </div>
          <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">
            <div className="paylume-pulse-bar h-2 w-[78%] rounded-full bg-[linear-gradient(135deg,#14B6FF_0%,#7C3AED_100%)]" />
          </div>
          <div className="mt-3 flex justify-between text-sm text-muted">
            <span>65.50 XLM received</span>
            <span>78%</span>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            ["Asset", "XLM"],
            ["Mode", "Partial"],
            ["Webhook", "Signed"],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-md border border-white/10 bg-background p-3"
            >
              <p className="text-xs text-muted">{label}</p>
              <p className="mt-1 font-semibold">{value}</p>
            </div>
          ))}
        </div>

        <WalletConnect mode="checkout" className="mt-5" />
      </div>

      <div className="absolute left-0 top-16 hidden max-w-[190px] rounded-lg border border-white/10 bg-surface p-4 shadow-panel md:block">
        <BellRing className="text-primary" size={18} />
        <p className="mt-3 text-sm font-semibold">Renewal due</p>
        <p className="mt-1 text-xs leading-5 text-muted">
          Customer gets a fresh signed checkout session.
        </p>
      </div>

      <div className="absolute bottom-10 right-0 hidden max-w-[210px] rounded-lg border border-white/10 bg-surface p-4 shadow-panel md:block">
        <Webhook className="text-secondary" size={18} />
        <p className="mt-3 text-sm font-semibold">Event delivered</p>
        <p className="mt-1 font-mono text-xs text-primary">
          payment.partially_paid
        </p>
      </div>
    </div>
  );
}

function CommandCenter() {
  return (
    <section
      id="command"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24"
    >
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
        <div>
          <p className="text-sm font-semibold text-primary">Command center</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-5xl">
            Operate receivables, not scattered payment pages.
          </h2>
          <p className="mt-5 text-lg leading-8 text-muted">
            PayLume’s dashboard is designed around merchant work: creating
            links, watching settlement, handling renewals, and proving refunds.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {commandTiles.map(([label, value, delta, Icon]) => (
            <div
              key={label as string}
              className="rounded-lg border border-white/10 bg-card p-5 shadow-panel"
            >
              <div className="flex items-center justify-between">
                <Icon className="text-primary" size={20} />
                <span className="rounded-md bg-primary/10 px-2 py-1 text-xs font-semibold text-primary">
                  {delta as string}
                </span>
              </div>
              <p className="mt-5 text-sm text-muted">{label as string}</p>
              <p className="mt-2 text-3xl font-semibold">{value as string}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 overflow-hidden rounded-lg border border-white/10 bg-surface">
        <div className="grid gap-px bg-white/10 lg:grid-cols-[1fr_0.8fr_0.8fr_0.8fr]">
          {[
            ["Payment source", "Status", "Asset", "Action"],
            [
              "Consulting invoice #1048",
              "Partially paid",
              "XLM",
              "Send reminder",
            ],
            ["Creator membership", "Renewal ready", "USDC", "Open session"],
            ["Marketplace order", "Succeeded", "XLM", "View receipt"],
          ].map((row, index) =>
            row.map((cell) => (
              <div
                key={`${index}-${cell}`}
                className={`bg-surface px-4 py-4 text-sm ${index === 0 ? "font-semibold text-foreground" : "text-muted"}`}
              >
                {cell}
              </div>
            )),
          )}
        </div>
      </div>
    </section>
  );
}

function WalletMatrix() {
  const rows = [
    ["Freighter", "Browser signing", "XLM + Stellar assets"],
    ["LOBSTR", "Mobile public-address flow", "XLM + USDC"],
    ["xBull", "Advanced dapp wallet", "XLM + trustline assets"],
    ["Rabet", "Browser wallet option", "XLM + issued assets"],
    ["Albedo", "Web signing flow", "XLM + issued assets"],
  ];

  return (
    <section className="border-b border-white/10 bg-surface">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold text-primary">Wallet choice</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-5xl">
            Connect the wallet your merchant already uses.
          </h2>
          <p className="mt-5 text-lg leading-8 text-muted">
            PayLume separates wallet identity from checkout operations, so
            browser wallets can sign directly while mobile wallets like LOBSTR
            can still enter the workspace with a public Stellar address.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-sm text-muted">
            <span className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-card px-3 py-2">
              <CreditCard size={15} className="text-primary" /> XLM
            </span>
            <span className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-card px-3 py-2">
              <ShieldCheck size={15} className="text-primary" /> Stellar USDC
            </span>
            <span className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-card px-3 py-2">
              <WalletCards size={15} className="text-primary" /> Multi-wallet
            </span>
          </div>
        </div>
        <div className="overflow-hidden rounded-lg border border-white/10 bg-card shadow-panel">
          <div className="grid grid-cols-[0.7fr_1fr_1fr] border-b border-white/10 px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            <span>Wallet</span>
            <span>Connection</span>
            <span>Assets</span>
          </div>
          {rows.map(([wallet, connection, assets]) => (
            <div
              key={wallet}
              className="grid grid-cols-[0.7fr_1fr_1fr] gap-3 border-b border-white/10 px-4 py-4 text-sm last:border-0"
            >
              <span className="font-semibold">{wallet}</span>
              <span className="text-muted">{connection}</span>
              <span className="text-muted">{assets}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CheckoutStudio() {
  return (
    <section id="checkout" className="border-y border-white/10 bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-24">
        <div className="rounded-lg border border-white/10 bg-card p-4 shadow-panel sm:p-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-primary" />
              <span className="h-2.5 w-2.5 rounded-full bg-secondary" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            </div>
            <span className="text-xs text-muted">checkout studio</span>
          </div>
          <div className="mt-5 grid gap-4">
            {checkoutModes.map(([title, body], index) => (
              <div
                key={title}
                className="rounded-lg border border-white/10 bg-background p-5"
              >
                <div className="flex items-start gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-[linear-gradient(135deg,#14B6FF_0%,#7C3AED_100%)] text-sm font-black">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-primary">Checkout studio</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-5xl">
            Design payment flows by intent.
          </h2>
          <p className="mt-5 text-lg leading-8 text-muted">
            Instead of one generic pay button, PayLume separates the customer
            experience by payment intent: invoices, open links, and renewals
            each get the right state, copy, and signing path.
          </p>
          <div className="mt-6 grid gap-3 text-sm text-muted sm:grid-cols-2">
            {[
              "Merchant branding",
              "Expiration states",
              "Redirect URLs",
              "Partial payment rules",
            ].map((item) => (
              <p
                key={item}
                className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-card px-3 py-2"
              >
                <Check className="text-primary" size={15} /> {item}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ReliabilityLayer() {
  return (
    <section
      id="reliability"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24"
    >
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold text-primary">
            Reliability layer
          </p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-5xl">
            Every off-chain action has a trail.
          </h2>
          <p className="mt-5 text-lg leading-8 text-muted">
            Merchant tools need more than pretty checkout. PayLume signs
            webhooks, hashes API keys, records contract state, and keeps
            audit-friendly payment metadata.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {reliability.map(([title, body, Icon]) => (
            <div
              key={title as string}
              className="rounded-lg border border-white/10 bg-card p-5"
            >
              <Icon className="text-primary" size={22} />
              <h3 className="mt-5 font-semibold">{title as string}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {body as string}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DeveloperBlock() {
  return (
    <section id="docs" className="border-y border-white/10 bg-surface">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:py-24">
        <div>
          <p className="text-sm font-semibold text-primary">
            Builder interface
          </p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-5xl">
            A clean API surface for Stellar commerce.
          </h2>
          <p className="mt-5 text-lg leading-8 text-muted">
            Create payment links, receive signed events, and embed checkout
            without building wallet auth, status tracking, or refund metadata
            from scratch.
          </p>
        </div>
        <div className="overflow-hidden rounded-lg border border-white/10 bg-card shadow-panel">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-sm text-muted">
            <span>create-link.ts</span>
            <button className="inline-flex items-center gap-2 text-primary">
              <Copy size={15} /> Copy
            </button>
          </div>
          <pre className="overflow-auto p-5 text-sm leading-7 text-foreground">{`await paylume.links.create({
  amount: "84.00",
  asset: "XLM",
  mode: "partial",
  successUrl: "https://merchant.app/thanks",
  webhookEvents: ["payment.succeeded"]
})`}</pre>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="rounded-lg border border-white/10 bg-[linear-gradient(135deg,rgba(20,182,255,0.14),rgba(124,58,237,0.14))] p-6 sm:p-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold text-primary">
                Start receiving on Stellar
              </p>
              <h2 className="mt-2 text-3xl font-semibold">
                Create a PayLume merchant workspace.
              </h2>
            </div>
            <Link href="/connect">
              <Button className="w-full md:w-auto">
                Connect wallet <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-10 grid gap-8 border-t border-white/10 pt-10 md:grid-cols-[1.2fr_1.8fr]">
          <div>
            <Link
              href="/"
              className="flex items-center gap-2 text-lg font-semibold"
            >
              <span className="grid h-9 w-9 place-items-center rounded-md bg-[linear-gradient(135deg,#14B6FF_0%,#7C3AED_100%)] text-sm font-black">
                P
              </span>
              PayLume
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
              A non-custodial Stellar receivables platform for merchants,
              developers, and open-source teams.
            </p>
            <p className="mt-6 text-xs text-muted">
              © 2026 PayLume contributors. Open-source Stellar payments.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h3 className="text-sm font-semibold">{column.title}</h3>
                <div className="mt-3 grid gap-2">
                  {column.links.map((item) => (
                    <a
                      key={item}
                      href="#"
                      className="text-sm text-muted transition hover:text-foreground"
                    >
                      {item}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <section className="relative border-b border-white/10">
        <div className="absolute inset-0 paylume-radial" />
        <nav className="relative z-10 mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/"
              className="flex items-center gap-2 text-lg font-semibold"
            >
              <span className="grid h-9 w-9 place-items-center rounded-md bg-[linear-gradient(135deg,#14B6FF_0%,#7C3AED_100%)] text-sm font-black">
                P
              </span>
              PayLume
            </Link>
            <span className="rounded-md border border-primary/30 bg-primary/10 px-2 py-1 text-xs font-semibold text-primary lg:hidden">
              Stellar
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
            {nav.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="transition hover:text-foreground"
              >
                {label}
              </a>
            ))}
            <WalletConnect />
          </div>
        </nav>

        <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-8 sm:px-6 md:pt-16 lg:grid-cols-[0.86fr_1.14fr] lg:items-center lg:pb-24">
          <div className="paylume-fade">
            <p className="mb-5 inline-flex items-center gap-2 rounded-md border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              <Sparkles size={15} /> Receivables OS for Stellar-native teams
            </p>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[0.96] sm:text-7xl lg:text-8xl">
              Payment operations with a little more gravity.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-xl sm:leading-9">
              PayLume turns wallet-signed Stellar payments into organized
              merchant workflows: hosted checkout, renewal sessions, refund
              evidence, signed events, and dashboard visibility.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/connect">
                <Button className="h-12 w-full px-5 sm:w-auto">
                  Open workspace <ArrowRight size={16} />
                </Button>
              </Link>
              <Link href="/checkout/demo-xlm">
                <Button className="h-12 w-full bg-surface bg-none px-5 text-foreground ring-1 ring-white/10 hover:bg-card hover:brightness-100 sm:w-auto">
                  Inspect checkout
                </Button>
              </Link>
            </div>
            <div className="mt-8 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                ["Custody", "Never"],
                ["Network", "Stellar"],
                ["Events", "Signed"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-lg border border-white/10 bg-card/80 p-4"
                >
                  <p className="text-xs uppercase tracking-[0.18em] text-muted">
                    {label}
                  </p>
                  <p className="mt-2 text-2xl font-semibold">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <OrbitalPreview />
        </div>
      </section>

      <WalletMatrix />
      <CommandCenter />
      <CheckoutStudio />
      <ReliabilityLayer />
      <DeveloperBlock />
      <Footer />
    </main>
  );
}
