"use client";

import { useState } from "react";
import { agent } from "@/config/agent";
import { CheckCircleIcon } from "./icons";

type Intent = "Buy" | "Sell" | "Both" | "Just looking";
type Status = "idle" | "submitting" | "success" | "error";

const INTENTS: Intent[] = ["Buy", "Sell", "Both", "Just looking"];

/**
 * The conversion centerpiece. Posts to /api/lead, shows an inline success
 * state, and includes an optional (unchecked, not-required) SMS consent box.
 * The property field captures the specific listing visitors arrive with
 * from Zillow / social.
 */
export function LeadForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    intent: "Buy" as Intent,
    property: "",
    message: "",
    smsConsent: false,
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
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const inputBase =
    "w-full rounded-xl border border-ink/15 bg-white px-4 py-3.5 text-ink placeholder-ink/35 transition focus:border-[color:var(--brand-color)] focus:outline-none focus:ring-2 focus:ring-[color:var(--brand-color)]/25";

  if (status === "success") {
    return (
      <div className="rounded-3xl bg-cream p-10 text-center shadow-2xl">
        <div
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-full"
          style={{ backgroundColor: "var(--brand-color)", color: "var(--brand-on)" }}
        >
          <CheckCircleIcon className="h-9 w-9" />
        </div>
        <h3 className="mt-6 font-display text-3xl font-medium text-ink">
          Consider it <em className="font-light italic">handled.</em>
        </h3>
        <p className="mt-4 text-ink/65">
          Your request is on its way to {agent.agentName}. You&apos;ll hear back
          within one business day — usually much sooner.
        </p>
        <p className="mt-2 text-sm text-ink/55">
          Need to talk now? Call{" "}
          <a
            href={`tel:${agent.phone.replace(/[^\d+]/g, "")}`}
            className="link-underline font-medium"
            style={{ color: "var(--brand-color)" }}
          >
            {agent.phone}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-cream p-6 shadow-2xl sm:p-9"
      noValidate
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="lf-name" className="mb-1.5 block text-[11px] font-medium uppercase tracking-widest2 text-ink/55">
            Name
          </label>
          <input
            id="lf-name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            className={inputBase}
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="lf-email" className="mb-1.5 block text-[11px] font-medium uppercase tracking-widest2 text-ink/55">
            Email
          </label>
          <input
            id="lf-email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className={inputBase}
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="lf-phone" className="mb-1.5 block text-[11px] font-medium uppercase tracking-widest2 text-ink/55">
            Phone
          </label>
          <input
            id="lf-phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="(555) 123-4567"
            className={inputBase}
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="lf-intent" className="mb-1.5 block text-[11px] font-medium uppercase tracking-widest2 text-ink/55">
            I want to
          </label>
          <select
            id="lf-intent"
            className={inputBase}
            value={form.intent}
            onChange={(e) => update("intent", e.target.value as Intent)}
          >
            {INTENTS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="lf-property" className="mb-1.5 block text-[11px] font-medium uppercase tracking-widest2 text-ink/55">
            Got a home in mind?{" "}
            <span className="normal-case tracking-normal text-ink/40">
              (address or Zillow link — optional)
            </span>
          </label>
          <input
            id="lf-property"
            type="text"
            placeholder="Paste the listing link or address here"
            className={inputBase}
            value={form.property}
            onChange={(e) => update("property", e.target.value)}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="lf-message" className="mb-1.5 block text-[11px] font-medium uppercase tracking-widest2 text-ink/55">
            Message{" "}
            <span className="normal-case tracking-normal text-ink/40">(optional)</span>
          </label>
          <textarea
            id="lf-message"
            rows={3}
            placeholder="Tell me a little about what you're looking for…"
            className={inputBase}
            value={form.message}
            onChange={(e) => update("message", e.target.value)}
          />
        </div>
      </div>

      <label className="mt-5 flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          className="mt-0.5 h-5 w-5 flex-none rounded border-ink/25 accent-[color:var(--brand-color)]"
          checked={form.smsConsent}
          onChange={(e) => update("smsConsent", e.target.checked)}
        />
        <span className="text-xs leading-relaxed text-ink/50">
          I agree to receive calls and texts from {agent.agentName} about my
          inquiry. Msg rates may apply. Reply STOP to opt out.
        </span>
      </label>

      {status === "error" && (
        <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          Something went wrong sending your request. Please try again or call{" "}
          {agent.phone}.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-6 inline-flex w-full items-center justify-center rounded-full px-7 py-4 text-base font-medium shadow-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        style={{ backgroundColor: "var(--brand-color)", color: "var(--brand-on)" }}
      >
        {status === "submitting" ? "Sending…" : "Get My Free Home Valuation"}
      </button>

      <p className="mt-3 text-center text-xs text-ink/40">
        No spam, no obligation. Your information stays private.
      </p>
    </form>
  );
}
