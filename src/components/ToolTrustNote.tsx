export function ToolTrustNote({ lastReviewed = "2026-12-17" }: { lastReviewed?: string }) {
  return (
    <p className="mt-4 text-xs text-muted">
      Planning tool only — not legal or immigration advice. Verify results with official sources.{" "}
      <span className="font-medium text-foreground">Last reviewed / source-checked:</span> {lastReviewed}.{" "}
      <a className="underline hover:text-foreground" href="/editorial-policy">How we review</a>
    </p>
  );
}
