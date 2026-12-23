"use client";

import { useState } from "react";

const ENDPOINT = process.env.NEXT_PUBLIC_NEWSLETTER_ENDPOINT; // optional: custom provider endpoint

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setMsg("Please enter a valid email address.");
      return;
    }
    setStatus("loading");
    setMsg("");
    try {
      if (ENDPOINT) {
        const res = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ email, source: "germany-move-guides" }),
        });
        if (!res.ok) throw new Error("Request failed");
      } else {
        // Netlify Forms fallback (works when deployed on Netlify)
        // Post to static form-detection file for @netlify/plugin-nextjs v5 compatibility.
        const body = new URLSearchParams({ "form-name": "newsletter", email }).toString();
        const res = await fetch("/__forms.html", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body,
        });
        if (!res.ok) throw new Error("Request failed");
      }
      setStatus("ok");
      setEmail("");
    } catch {
      setStatus("error");
      setMsg("Something went wrong. Please try again, or email us directly.");
    }
  }

  if (status === "ok") {
    return (
      <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900" role="status">
        <p className="font-semibold">You&apos;re on the list!</p>
        <p className="mt-1">Thanks — we&apos;ll send the checklist and important visa-guide updates. If you use double opt-in, please confirm your email.</p>
        <button className="mt-3 text-sm font-medium underline" onClick={() => setStatus("idle")}>Use a different email</button>
      </div>
    );
  }

  return (
    <form name="newsletter" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={onSubmit} className="space-y-3">
      <input type="hidden" name="form-name" value="newsletter" />
      <p className="hidden">
        <label>Don&apos;t fill this out: <input name="bot-field" /></label>
      </p>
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
          className="mt-1 w-full rounded-lg border border-[#c9d7e6] bg-white px-3 py-3 text-foreground placeholder:text-gray-400 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
          required
        />
        {status === "error" && <p className="mt-1 text-sm text-red-600">{msg}</p>}
      </div>
      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-lg bg-brand px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
      >
        {status === "loading" ? "Sending..." : "Send me the free checklist"}
      </button>
      <p className="text-xs text-muted">Free. No spam. Unsubscribe anytime. By subscribing you agree to our <a className="underline" href="/privacy-policy">Privacy Policy</a>.</p>
    </form>
  );
}
