"use client";

import { useState } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }
    // TODO: connect to your email provider (e.g. ConvertKit, MailerLite, Beehiiv).
    // For now we store locally so the form is functional during development.
    try {
      const key = "gmg_leads";
      const existing = JSON.parse(localStorage.getItem(key) || "[]");
      existing.push({ email, at: new Date().toISOString() });
      localStorage.setItem(key, JSON.stringify(existing));
    } catch {
      /* ignore */
    }
    setStatus("ok");
    setEmail("");
  }

  if (status === "ok") {
    return (
      <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900" role="status">
        <p className="font-semibold">You&apos;re on the list!</p>
        <p className="mt-1">Thanks for subscribing. We&apos;ll send the checklist and our best guides to your inbox.</p>
        <button className="mt-3 text-sm font-medium underline" onClick={() => setStatus("idle")}>Use a different email</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3" noValidate>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-foreground">Email address</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => { setEmail(e.target.value); if (status === "error") setStatus("idle"); }}
          className="mt-1 w-full rounded-lg border border-border px-3 py-2.5 text-foreground placeholder:text-gray-400 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
          required
        />
        {status === "error" && <p className="mt-1 text-sm text-red-600">Please enter a valid email address.</p>}
      </div>
      <button
        type="submit"
        className="w-full rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark transition-colors"
      >
        Send me the free checklist
      </button>
      <p className="text-xs text-muted">Free. No spam. Unsubscribe anytime.</p>
    </form>
  );
}
