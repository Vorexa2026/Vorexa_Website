import { createHash, randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { contactEmail } from "@/content/products";
import { ENQUIRY_TYPES } from "@/content/enquiries";
import { deliverContact } from "@/lib/contact-delivery";

export const runtime = "nodejs";
export const maxDuration = 20;

export async function POST(request: Request) {
  let raw: unknown;
  try {
    if (Number(request.headers.get("content-length")) > 24000) {
      return NextResponse.json({ error: "Your message is too long." }, { status: 413 });
    }
    const body = await request.text();
    if (body.length > 16000) return NextResponse.json({ error: "Your message is too long." }, { status: 413 });
    raw = JSON.parse(body);
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const input = raw && typeof raw === "object" ? raw as Record<string, unknown> : {};
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim() : "";
  const company = typeof input.company === "string" ? input.company.trim() : "";
  const message = typeof input.message === "string" ? input.message.trim() : "";
  const type = input.enquiryType;
  if (!name || name.length > 120 || /[\r\n]/.test(name)) {
    return NextResponse.json({ error: "Enter a valid name (120 characters max)." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return NextResponse.json({ error: "A valid email address is required." }, { status: 400 });
  }
  if (company.length > 160 || /[\r\n]/.test(company)) {
    return NextResponse.json({ error: "Enter a valid company name (160 characters max)." }, { status: 400 });
  }
  if (!message || message.length > 4000) {
    return NextResponse.json({ error: "Enter a message of up to 4,000 characters." }, { status: 400 });
  }
  if (typeof type !== "string" || !(ENQUIRY_TYPES as readonly string[]).includes(type)) {
    return NextResponse.json({ error: "Select a valid enquiry type." }, { status: 400 });
  }

  const requestId = typeof input.submissionId === "string" &&
    /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(input.submissionId)
      ? input.submissionId : randomUUID();
  const payload = {
    from: process.env.CONTACT_FROM_EMAIL?.trim() || "Vorexa Website <onboarding@resend.dev>",
    to: contactEmail,
    reply_to: email,
    subject: `Vorexa enquiry: ${type}`,
    text: [`Name: ${name}`, `Email: ${email}`, `Company: ${company || "Not provided"}`, `Enquiry type: ${type}`, "", message].join("\n"),
  };
  const key = createHash("sha256").update(requestId).update(JSON.stringify(payload)).digest("hex");
  const reference = key.slice(0, 10).toUpperCase();
  const unavailable = "The form could not confirm delivery. Your message is still here, and you can send it directly by email.";
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.error("[contact] unavailable", { reference, code: "missing_local_config" });
    return NextResponse.json({ error: unavailable, reference }, { status: 503 });
  }

  const delivery = await deliverContact(apiKey, `contact/${key}`, payload);
  if (delivery.ok) return NextResponse.json({ ok: true });
  console.error("[contact] delivery failed", { reference, status: delivery.status, code: delivery.code, attempts: delivery.attempts });
  return NextResponse.json({ error: unavailable, reference }, { status: delivery.retryable ? 503 : 502 });
}
