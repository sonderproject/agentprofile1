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
 */
export function LeadForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    intent: "Buy" as Intent,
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
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 shadow-sm transition focus:border-[color:var(--brand-color)] focus:outline-none focus:ring-2 focus:ring-[color:var(--brand-color)]/30";

  if (status === "success") {
    return (
      <div className="reveal mx-auto max-w-xl rounded-2xl border border-gray-100 bg-white p-10 text-center shadow-sm">
        <div
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-full"
          style={{ backgroundColor: "var(--brand-color)", color: "var(--brand-on)" }}
        >
          <CheckCircleIcon className="h-9 w-9" />
        </div>
        <h3 className="mt-6 text-2xl font-bold text-gray-900">Thank you!</h3>
        <p className="mt-3 text-gray-600">
          Your request is on its way to {agent.agentName}. You&apos;ll hear back
          within one business day — often much sooner.
        </p>
        <p className="mt-2 text-sm text-gray-500">
          Need to talk now? Call{" "}
          <a
            href={`tel:${agent.phone.replace(/[^\d+]/g, "")}`}
            className="font-semibold"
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
      className="reveal mx-auto max-w-xl rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8"
      noValidate
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="lf-name" className="mb-1.5 block text-sm font-medium text-gray-700">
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
          <label htmlFor="lf-email" className="mb-1.5 block text-sm font-medium text-gray-700">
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
          <label htmlFor="lf-phone" className="mb-1.5 block text-sm font-medium text-gray-700">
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
          <label htmlFor="lf-intent" className="mb-1.5 block text-sm font-medium text-gray-700">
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
          <label htmlFor="lf-message" className="mb-1.5 block text-sm font-medium text-gray-700">
            Message <span className="font-normal text-gray-400">(optional)</span>
          </label>
          <textarea
            id="lf-message"
            rows={4}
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
          className="mt-0.5 h-5 w-5 flex-none rounded border-gray-300 text-[color:var(--brand-color)] accent-[color:var(--brand-color)] focus:ring-[color:var(--brand-color)]/30"
          checked={form.smsConsent}
          onChange={(e) => update("smsConsent", e.target.checked)}
        />
        <span className="text-xs leading-relaxed text-gray-500">
          I agree to receive calls and texts from {agent.agentName} about my
          inquiry. Msg rates may apply. Reply STOP to opt out.
        </span>
      </label>

      {status === "error" && (
        <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          Something went wrong sending your request. Please try again or call{" "}
          {agent.phone}.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-6 inline-flex w-full items-center justify-center rounded-full px-7 py-4 text-base font-semibold shadow-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        style={{ backgroundColor: "var(--brand-color)", color: "var(--brand-on)" }}
      >
        {status === "submitting" ? "Sending…" : "Get My Free Home Valuation"}
      </button>

      <p className="mt-3 text-center text-xs text-gray-400">
        No spam, no obligation. Your information stays private.
      </p>
    </form>
  );
}
