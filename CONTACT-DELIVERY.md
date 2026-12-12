# Contact delivery

- Production Vercel project: `vorexa/vorexa-website`. Contact enquiries still go to `info@vorexa.co.za`.
- Configure `RESEND_API_KEY` in **Production** with sending access for the sender domain. Set `CONTACT_FROM_EMAIL` to a sender on a domain verified in that same Resend account, then redeploy. Do not put API keys in this repository or chat. If no sender is configured, the Resend testing sender is restricted to the address associated with the Resend account; do not use it as the production solution.
- The app retries transient upstream issues up to twice, reusing the same idempotency key for a submission. It does not retry permission, validation or known quota failures. Resend deduplicates idempotent requests for 24 hours.
- A successful response means Resend accepted the message, not that a particular inbox received it. No message content is stored by this site or printed to the logs. If the form cannot confirm delivery, it retains the fields and offers a direct-email and copy option. No fallback ever sends automatically.
- When diagnosing a failure, find `[contact] delivery failed` or `[contact] unavailable` in Vercel runtime logs by the reference shown on the page. The logged status and code identify the failure category; the full delivery result can be inspected privately in the Resend dashboard.

The public Contact page defaults to a direct email draft and phone links.
After fixing the verified sender or account configuration, test the live API
and confirm receipt, then set `CONTACT_FORM_ENABLED=true` in Production and
redeploy to restore the public form. A provider response alone does not verify inbox delivery.
