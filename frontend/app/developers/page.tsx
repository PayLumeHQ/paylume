export default function DevelopersPage() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl bg-background px-5 py-8 text-foreground">
      <h1 className="text-3xl font-semibold">Developers</h1>
      <p className="mt-2 text-muted">
        Create API keys, configure webhooks, inspect delivery logs, and embed
        checkout.
      </p>
      <pre className="mt-6 overflow-auto rounded-lg border border-white/10 bg-card p-5 text-sm text-foreground">{`<script src="https://paylume.dev/widget.js" data-link="demo-xlm"></script>`}</pre>
    </main>
  );
}
