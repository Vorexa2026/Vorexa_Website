"use client";

import { useRef, useState, type FormEvent } from "react";

import { ENQUIRY_TYPES } from "@/content/enquiries";
import { contactEmail } from "@/content/products";

type Errors = Partial<Record<"name" | "email" | "message", string>>;
type Status = "idle" | "submitting" | "success" | "error";

const inputClass = "vx-input";
const labelClass = "vx-label";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [enquiryType, setEnquiryType] = useState<(typeof ENQUIRY_TYPES)[number]>("Workflow Blueprint");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [reference, setReference] = useState("");
  const [copied, setCopied] = useState(false);
  const active = useRef(false);
  const submission = useRef<{ signature: string; id: string } | null>(null);
  const fallbackMessage = [`Name: ${name}`, `Email: ${email}`, `Company: ${company || "Not provided"}`, `Enquiry type: ${enquiryType}`, "", message].join("\r\n");
  const emailLink = `mailto:${contactEmail}?subject=${encodeURIComponent(`Vorexa enquiry: ${enquiryType}`)}&body=${encodeURIComponent(fallbackMessage)}`;

  function validate(): Errors {
    const next: Errors = {};
    if (!name.trim()) next.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter a valid email address.";
    if (!message.trim()) next.message = "Enter a message.";
    return next;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (active.current) return;
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    active.current = true;
    setStatus("submitting");
    setStatusMessage("");
    setReference("");
    setCopied(false);

    try {
      const input = { name, email, company, enquiryType, message };
      const signature = JSON.stringify(input);
      if (submission.current?.signature !== signature) {
        submission.current = { signature, id: crypto.randomUUID() };
      }
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, submissionId: submission.current.id }),
      });
      const data = await res.json();

      if (!res.ok || data.ok !== true) {
        setStatus("error");
        setStatusMessage(data.error || "The form could not confirm delivery.");
        if (typeof data.reference === "string") setReference(data.reference);
        return;
      }

      setStatus("success");
      setStatusMessage("Your enquiry was submitted.");
      submission.current = null;
      setName("");
      setEmail("");
      setCompany("");
      setEnquiryType("Workflow Blueprint");
      setMessage("");
    } catch {
      setStatus("error");
      setStatusMessage("The form could not confirm delivery. Your message is still here.");
    } finally {
      active.current = false;
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="vx-form">
      <div>
        <label htmlFor="name" className={labelClass}>
          Name <span aria-hidden="true">*</span>
        </label>
        <input
          maxLength={120}
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={inputClass}
        />
        {errors.name ? (
          <p id="name-error" className="mt-2 text-[13px] text-white">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          Email <span aria-hidden="true">*</span>
        </label>
        <input
          maxLength={254}
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={inputClass}
        />
        {errors.email ? (
          <p id="email-error" className="mt-2 text-[13px] text-white">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="company" className={labelClass}>
          Company
        </label>
        <input
          maxLength={160}
          id="company"
          name="company"
          type="text"
          autoComplete="organization"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="enquiryType" className={labelClass}>
          Enquiry type
        </label>
        <select
          id="enquiryType"
          name="enquiryType"
          value={enquiryType}
          onChange={(e) => setEnquiryType(e.target.value as (typeof ENQUIRY_TYPES)[number])}
          className={`${inputClass} appearance-none`}
        >
          {ENQUIRY_TYPES.map((type) => (
            <option key={type} value={type} className="bg-navy text-white">
              {type}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea
          maxLength={4000}
          id="message"
          name="message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={inputClass}
        />
        {errors.message ? (
          <p id="message-error" className="mt-2 text-[13px] text-white">
            {errors.message}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="vx-submit"
      >
        {status === "submitting" ? "Sending…" : "Send"}
      </button>

      <p aria-live="polite" className="text-[15px] text-white">
        {status === "success" || status === "error" ? statusMessage : ""}
      </p>
      {status === "error" && <div className="flex flex-wrap items-center gap-3 text-sm">
        <a className="vx-legal-link" href={emailLink.length <= 1800 ? emailLink : `mailto:${contactEmail}`}>Email us directly</a>
        <button type="button" className="vx-legal-link" onClick={async () => {
          try { await navigator.clipboard.writeText(fallbackMessage); setCopied(true); }
          catch { setStatusMessage("Select and copy your message from the form, or email us directly."); }
        }}>{copied ? "Enquiry copied" : "Copy enquiry"}</button>
        {reference && <small>Reference: {reference}</small>}
      </div>}
    </form>
  );
}
