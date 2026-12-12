# Vorexa customer login

The corporate website has its own invite-only sign-in surface. It does not redirect into, grant access to, or share sessions with any existing private product. The protected landing page contains no client records. Do not add records to it until workspace-level server and database authorization have been implemented and verified.

Production and Preview are disabled unless explicitly configured. In the intended Vercel environment, an authorised admin should configure:

- `VOREXA_CLIENT_LOGIN_ENABLED=true` only after all other settings are in place.
- `NEXTAUTH_SECRET`: a distinct randomly generated secret, at least 32 characters; never commit or paste it in chat.
- `NEXTAUTH_URL`: the exact HTTPS origin for that environment.
- `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`: a dedicated Google OAuth web client. Register the exact callback `/api/auth/callback/google` against that origin. Separate Preview and Production OAuth clients and secrets.
- `VOREXA_CLIENT_EMAILS`: comma-separated, exact Google sign-in addresses authorised for the environment. Never use domain wildcards. Keep empty until the owner confirms the first invitees.

Update the site privacy disclosure for the Google sign-in integration before enabling it in production. Verify successful login for the approved identity, and denial for an unapproved and then revoked identity. Verify that anonymous requests to /client redirect, disabled auth endpoints fail closed, and sign-out removes access. Avoid real customer records in preview.
