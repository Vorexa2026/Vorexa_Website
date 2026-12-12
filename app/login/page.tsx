import type { Metadata } from "next";
import { ClientSignIn } from "@/components/client-controls";
import { StudioIntro, StudioLink } from "@/components/studio";
import { clientAuthConfigured } from "@/lib/client-auth";

export const metadata: Metadata = { title:"Client login", robots:{index:false,follow:false} };
export const dynamic = "force-dynamic";
export default function Page({searchParams}:{searchParams:{error?:string}}) {
 const enabled=clientAuthConfigured();
 return <div className="studio-surface"><div className="studio-wrap studio-screen">
   <StudioIntro index="VOREXA / INVITED CLIENTS" title="Client login." description="Use the account authorised for your Vorexa engagement. There is no public account registration."/>
   <div className="vx-auth-card">
     {enabled && searchParams.error && <p role="alert">Sign-in was not completed. Check that you’re using the invited account or contact Vorexa for support.</p>}
     {enabled?<ClientSignIn/>:<><p>Online sign-in is not enabled yet. If you need access for an existing engagement, contact Vorexa directly.</p><StudioLink href="/contact">Contact Vorexa</StudioLink></>}
   </div>
 </div></div>;
}
