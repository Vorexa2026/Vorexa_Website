type Payload = {
  from: string;
  to: string;
  reply_to: string;
  subject: string;
  text: string;
};

export type DeliveryResult =
  | { ok: true }
  | { ok: false; status: number; code: string; attempts: number; retryable: boolean };

const delays = [350, 850];
const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export async function deliverContact(
  apiKey: string,
  submissionKey: string,
  payload: Payload,
  send: typeof fetch = fetch,
  sleep: (ms: number) => Promise<void> = delay,
): Promise<DeliveryResult> {
  let last: DeliveryResult = { ok: false, status: 0, code: "network_error", attempts: 0, retryable: true };
  for (let i = 0; i <= delays.length; i++) {
    let pause = delays[i] ?? 0;
    try {
      const response = await send("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "Idempotency-Key": submissionKey,
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(3000),
        cache: "no-store",
      });
      const body: unknown = await response.json().catch(() => null);
      const result = body && typeof body === "object" ? body as Record<string, unknown> : {};
      if (response.ok && typeof result.id === "string" && result.id.length > 0) return { ok: true };
      const candidate = typeof result.name === "string" ? result.name : "";
      // Log these known classifications only, never provider messages or enquiry text.
      const known = new Set(["validation_error", "invalid_api_key", "missing_api_key", "restricted_api_key",
        "rate_limit_exceeded", "daily_quota_exceeded", "monthly_quota_exceeded", "application_error",
        "internal_server_error", "concurrent_idempotent_requests", "invalid_idempotent_request"]);
      const code = known.has(candidate) ? candidate : response.ok ? "missing_acceptance_id" : "provider_rejected";
      const limited = response.status === 429 && !code.endsWith("quota_exceeded");
      const retryable = response.ok || limited || response.status >= 500 ||
        (response.status === 409 && code === "concurrent_idempotent_requests");
      last = { ok: false, status: response.status, code, attempts: i + 1, retryable };
      const rawAfter = response.headers.get("retry-after");
      const after = rawAfter ? Number(rawAfter) * 1000 : 0;
      const retryAfter = Number.isFinite(after) ? after : rawAfter ? Date.parse(rawAfter) - Date.now() : 0;
      if (retryAfter > 1500) return last;
      pause = Math.max(pause, Number.isFinite(retryAfter) ? retryAfter : 0);
    } catch {
      last = { ok: false, status: 0, code: "network_error", attempts: i + 1, retryable: true };
    }
    if (!last.retryable || i === delays.length) return last;
    await sleep(pause);
  }
  return last;
}
