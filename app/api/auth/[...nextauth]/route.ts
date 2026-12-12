import NextAuth from "next-auth";
import type { NextRequest } from "next/server";
import { clientAuthConfigured, clientAuthOptions } from "@/lib/client-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
async function handler(request: NextRequest, context: {params: {nextauth:string[]}}) {
  if (!clientAuthConfigured()) {
    return Response.json({ error: "Client sign-in is not available." }, {status:503,headers:{"Cache-Control":"no-store"}});
  }
  return NextAuth(clientAuthOptions())(request, context);
}
export { handler as GET, handler as POST };
