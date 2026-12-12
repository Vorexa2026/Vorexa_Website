import type { Metadata } from "next";
import { ClientSignIn } from "@/components/client-controls";
import { StudioIntro } from "@/components/studio";
import { contactEmail } from "@/content/products";
import { clientAuthConfigured } from "@/lib/client-auth";

export const metadata: Metadata = { title: "Client login", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default function Page({ searchParams }: { searchParams: { error?: string } }) {
  const enabled = clientAuthConfigured();
  const support = <>For assistance, contact <a className="vx-legal-link" href={`mailto:${contactEmail}`}>{contactEmail}</a> or your administrator.</>;

  return <div className="studio-surface"><div className="studio-wrap studio-screen">
    <StudioIntro index="VOREXA / INVITED CLIENTS" title="Client login." description="Access is restricted to invited clients." />
    <div className="vx-auth-card">
      {enabled ? <>
        {searchParams.error && <p role="alert">Sign-in was not completed. {support}</p>}
        <ClientSignIn />
        {!searchParams.error && <p>{support}</p>}
      </> : <>
        <div className="grid gap-4" role="group" aria-label="Restricted sign-in" aria-describedby="login-help">
          <div>
            <label className="vx-label" htmlFor="restricted-username">Username</label>
            <input id="restricted-username" className="vx-input opacity-60" type="text" disabled readOnly autoComplete="off" />
          </div>
          <div>
            <label className="vx-label" htmlFor="restricted-password">Password</label>
            <input id="restricted-password" className="vx-input opacity-60" type="password" disabled readOnly autoComplete="off" />
          </div>
          <button type="button" className="studio-button justify-self-start opacity-50" disabled>Sign in</button>
        </div>
        <p id="login-help">{support}</p>
      </>}
    </div>
  </div></div>;
}
