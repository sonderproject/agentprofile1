"use client";

import { useState } from "react";
import { agent } from "@/config/agent";

type Intent = "Buy" | "Sell" | "Both" | "Just Looking";
type Status = "idle" | "submitting" | "success" | "error";

const INTENTS: Intent[] = ["Buy", "Sell", "Both", "Just Looking"];

/**
 * Compact lead form for the hero. Posts to the same /api/lead route as the
 * full bottom form. On success the card is replaced with a short confirmation;
 * on failure a red inline error is shown.
 */
export function HeroLeadForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    intent: "Buy" as Intent,
  });

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source: "hero" }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const inputBase =
    "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-ink placeholder-ink/35 transition focus:border-[color:var(--brand-color)] focus:outline-none focus:ring-2 focus:ring-[color:var(--brand-color)]/25";

  if (status === "success") {
    return (
      <div className="flex min-h-[18rem] flex-col items-center justify-center rounded-3xl bg-cream p-8 text-center shadow-2xl">
        <p className="font-display text-2xl font-medium text-ink">
          We&apos;ll be in touch <em className="font-light italic">within 24 hours.</em>
        </p>
        <p className="mt-3 text-sm text-ink/55">
          Thank you for reaching out to {agent.agentName}.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-cream p-6 shadow-2xl sm:p-8"
      noValidate
    >
      <p className="text-[11px] font-medium uppercase tracking-widest2 text-ink/50">
        Free Consultation
      </p>
      <h2 className="mt-2 font-display text-2xl font-medium tracking-tight text-ink">
        Let&apos;s talk
      </h2>

      <div className="mt-5 space-y-3">
        <div>
          <label htmlFor="hf-name" className="sr-only">
            Full Name
          </label>
          <input
            id="hf-name"
            type="text"
            required
            autoComplete="name"
            placeholder="Full Name"
            className={inputBase}
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="hf-phone" className="sr-only">
            Phone
          </label>
          <input
            id="hf-phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="Phone"
            className={inputBase}
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="hf-intent" className="sr-only">
            I want to
          </label>
          <select
            id="hf-intent"
            className={inputBase}
            value={form.intent}
            onChange={(e) => update("intent", e.target.value as Intent)}
          >
            {INTENTS.map((opt) => (
              <option key={opt} value={opt}>
                I want to {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {status === "error" && (
        <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          Something went wrong. Please try again or call {agent.phone}.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-5 inline-flex w-full items-center justify-center rounded-full px-7 py-3.5 text-base font-medium shadow-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        style={{ backgroundColor: "var(--brand-color)", color: "var(--brand-on)" }}
      >
        {status === "submitting" ? "Sending…" : "Get Free Consultation"}
      </button>

      <p className="mt-3 text-center text-xs text-ink/40">
        No spam, no obligation.
      </p>
    </form>
  );
}
