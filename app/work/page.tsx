import type { Metadata } from "next";
import { StudioIntro, StudioLink, WorkflowPanel } from "@/components/studio";
export const metadata: Metadata = { title: "Selected work", alternates: { canonical: "/work" }, description: "An illustrative site operations workflow, from an inspection note to a verified close-out." };
export default function Page() {
  return <div className="studio-surface"><div className="studio-wrap studio-screen">
    <StudioIntro index="02 / SELECTED WORK" title="From field evidence to a decision." description="An illustrative workflow for commercial property teams. It uses fictional data and does not represent client results." />
    <div className="studio-work-grid"><WorkflowPanel /><div className="studio-aside"><h2>One issue, one record.</h2><p>Instead of hunting across photos, messages and spreadsheets, the team can track the issue, the owner, the due date and the evidence needed to close it.</p><h3>Where AI helps</h3><p>It can propose a structured entry from a note. Missing information stays flagged; a person confirms the owner and decides when the work is complete.</p><h3>What a pilot would measure</h3><p>Time to assign work, completeness of the close-out evidence and the corrections needed before an entry is accepted.</p></div></div>
    <section className="studio-block studio-inline"><p className="studio-kicker">EXISTING PLATFORM</p><div><h2>Vorexa Atlas</h2><p className="studio-lead">Explore Vorexa’s commercial operations platform as a separate reference. Studio engagements are scoped around each team’s workflow.</p><StudioLink href="/technologies/atlas">View Atlas</StudioLink></div></section>
  </div></div>;
}
