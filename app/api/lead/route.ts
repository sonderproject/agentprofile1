import { NextResponse } from "next/server";

/**
 * Lead capture endpoint.
 *
 * For now this just logs the submission server-side and returns success so the
 * UI can show its confirmation state. To wire up a real client, replace the
 * console.log with your CRM / email / database integration (e.g. send to
 * Follow Up Boss, kvCore, SendGrid, Resend, a webhook, etc.).
 */
export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400 },
    );
  }

  const data = (payload ?? {}) as Record<string, unknown>;
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const phone = typeof data.phone === "string" ? data.phone.trim() : "";

  // Name and phone are the only universally required fields, so both the
  // compact hero form (name + phone + intent) and the full bottom form
  // (which also collects email, property, message, SMS consent) validate.
  if (!name || !phone) {
    return NextResponse.json(
      { ok: false, error: "Name and phone are required." },
      { status: 422 },
    );
  }

  // TODO(client): forward this lead to your CRM / email provider.
  console.log("[lead] New inquiry received:", {
    name,
    email,
    phone,
    intent: data.intent,
    property: data.property,
    message: data.message,
    smsConsent: Boolean(data.smsConsent),
    source: typeof data.source === "string" ? data.source : "full-form",
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
