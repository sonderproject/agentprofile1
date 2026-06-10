"use client";

import { Mic } from "lucide-react";
import { agent } from "@/config/agent";

/**
 * Placeholder for the AI voice assistant that will live in the hero's right
 * column. Visually matches the design system (cream/ink, serif accents) and is
 * intentionally self-contained so it's a one-line swap when the real widget
 * is ready.
 *
 * TODO: Replace with ElevenLabs Conversational AI embed
 *   When the ElevenLabs widget is ready, mount it where the button's onClick
 *   currently logs — replace the handler with their embed script / widget
 *   mount, and (optionally) drop the placeholder button entirely.
 */
export function AILeadAssistant() {
  function handleStart() {
    // TODO: Replace with ElevenLabs Conversational AI embed
    console.log("ElevenLabs widget mount point");
  }

  return (
    <div className="rounded-3xl border border-ink/15 bg-white/60 p-8 text-center shadow-sm backdrop-blur-sm sm:p-10">
      {/* Pulsing microphone */}
      <div className="relative mx-auto flex h-20 w-20 items-center justify-center">
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-ping rounded-full opacity-40"
          style={{ backgroundColor: "var(--brand-color)" }}
        />
        <span
          className="relative flex h-20 w-20 animate-pulse items-center justify-center rounded-full"
          style={{ backgroundColor: "var(--brand-color)", color: "var(--brand-on)" }}
        >
          <Mic className="h-8 w-8" strokeWidth={1.75} aria-hidden="true" />
        </span>
      </div>

      <h2 className="mt-7 font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl">
        Talk to {agent.agentName}&apos;s{" "}
        <em className="font-light italic" style={{ color: "var(--brand-color)" }}>
          AI Assistant
        </em>
      </h2>

      <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-ink/60">
        Available 24/7 — ask about listings, pricing, or schedule a showing
      </p>

      <button
        type="button"
        onClick={handleStart}
        className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-4 text-base font-medium shadow-sm transition hover:opacity-90"
        style={{ backgroundColor: "var(--brand-color)", color: "var(--brand-on)" }}
      >
        Start Conversation
      </button>
    </div>
  );
}
