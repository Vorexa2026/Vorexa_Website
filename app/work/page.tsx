import type { Metadata } from "next";
import DecisionLab from "@/components/decision-lab";
import { StudioIntro, StudioLink } from "@/components/studio";
export const metadata: Metadata = { title:"Work", alternates:{canonical:"/work"}, description:"Try an interactive, fictional example of a site inspection workflow, from field notes to verified close-out." };
export default function Page() {
 return <div className="studio-surface"><div className="studio-wrap studio-screen">
   <StudioIntro index="02 / WORKFLOW LAB" title="Try the work in motion." description="Walk through a fictional site issue. See the difference between what AI can draft, what a person must approve, and what counts as done."/>
   <div className="studio-work-grid"><DecisionLab/><div className="studio-aside"><p className="studio-kicker">ILLUSTRATIVE PROJECT / 001</p><h2>Close the loop on site work.</h2><p>Inspections are easy to record. The hard part is knowing which issues are assigned, which are waiting, and whether a repair actually happened.</p><h3>What we would measure</h3><p>Time to assign a task, the corrections needed before an entry is accepted, and how often close-outs include evidence.</p><StudioLink href="/contact">Discuss a similar workflow</StudioLink></div></div>
 </div></div>;
}
