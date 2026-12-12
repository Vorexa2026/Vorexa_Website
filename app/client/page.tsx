import type { Metadata } from "next";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { ClientSignOut } from "@/components/client-controls";
import { StudioIntro, StudioLink } from "@/components/studio";
import { clientAuthConfigured, clientAuthOptions, clientEmailAllowed } from "@/lib/client-auth";
export const metadata: Metadata = { title:"Client access", robots:{index:false,follow:false} };
export const dynamic = "force-dynamic";
export default async function Page() {
 if (!clientAuthConfigured()) redirect("/login");
 const session = await getServerSession(clientAuthOptions());
 if (!clientEmailAllowed(session?.user?.email)) redirect("/login");
 return <div className="studio-surface"><div className="studio-wrap studio-screen">
   <StudioIntro index="VOREXA / CLIENT ACCESS" title="Client access." description="You’re signed in with an approved account. Contact the studio for your project handover or support."/>
   <div className="studio-entry-links"><StudioLink href="/contact">Contact the studio</StudioLink><ClientSignOut/></div>
 </div></div>;
}
