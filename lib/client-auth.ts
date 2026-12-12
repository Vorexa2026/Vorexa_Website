import type { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";

export function clientEmailAllowed(email: unknown) {
  if (typeof email !== "string" || !email.trim()) return false;
  const approved = (process.env.VOREXA_CLIENT_EMAILS ?? "").split(",").map(x => x.trim().toLowerCase()).filter(Boolean);
  return approved.includes(email.trim().toLowerCase());
}

export function clientAuthConfigured() {
  if (process.env.VOREXA_CLIENT_LOGIN_ENABLED !== "true") return false;
  const { NEXTAUTH_SECRET, NEXTAUTH_URL, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, VOREXA_CLIENT_EMAILS } = process.env;
  if (!NEXTAUTH_SECRET || NEXTAUTH_SECRET.length < 32 || !GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET || !VOREXA_CLIENT_EMAILS?.trim() || !NEXTAUTH_URL) return false;
  try {
    const url=new URL(NEXTAUTH_URL);
    return url.protocol==="https:" || (process.env.NODE_ENV!=="production" && url.hostname==="localhost");
  } catch { return false; }
}

export function clientAuthOptions(): NextAuthOptions {
  return {
    secret: process.env.NEXTAUTH_SECRET,
    providers: [GoogleProvider({ clientId: process.env.GOOGLE_CLIENT_ID!, clientSecret: process.env.GOOGLE_CLIENT_SECRET! })],
    session: { strategy: "jwt", maxAge: 60 * 60 * 4 },
    pages: { signIn: "/login", error: "/login" },
    callbacks: {
      async signIn({ account, profile }) {
        if (!clientAuthConfigured() || account?.provider !== "google") return false;
        const verified = profile as { email?: string; email_verified?: boolean } | undefined;
        return verified?.email_verified === true && clientEmailAllowed(verified.email);
      },
    },
  };
}
