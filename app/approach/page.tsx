import type { Metadata } from "next";
import { phases, StudioIntro, StudioLink } from "@/components/studio";
export const metadata: Metadata = { title: "How we work", alternates: { canonical: "/approach" }, description: "Start with a Workflow Blueprint, test one pilot, then roll out with a practical handover." };
export default function Page() {
  return <div className="studio-surface"><div className="studio-wrap studio-screen">
    <StudioIntro index="03 / APPROACH" title="Know what done looks like." description="Agree how the workflow should work before building it. Then test what happens when the information is incomplete, an owner is missing or a decision needs approval." />
    <div className="studio-list">{phases.map((p,i) => <article key={p.title}><span className="studio-kicker">0{i+1}</span><div><h2>{p.title}</h2><p>{p.text}</p></div><p><strong>Decision gate</strong><br/>{["Agree whether to build.", "Review the pilot with its owner.", "Approve the handover."][i]}</p></article>)}</div>
    <section className="studio-block studio-inline"><p className="studio-kicker">AUTHORITY & EVIDENCE</p><div><h2>Keep decisions with people.</h2><p className="studio-lead">We scope what the system can read, suggest or change, and who has authority to act. Where source evidence is missing, the workflow should flag it for review.</p><StudioLink href="/security">Read security and trust</StudioLink></div></section>
  </div></div>;
}
