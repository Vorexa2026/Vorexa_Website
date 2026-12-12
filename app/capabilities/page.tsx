import type { Metadata } from "next";
import { capabilities, StudioIntro, StudioLink } from "@/components/studio";
export const metadata: Metadata = { title: "What we build", alternates: { canonical: "/capabilities" }, description: "AI-assisted operational tools for inspections, reporting, reconciliation, project delivery and handovers." };
export default function Page() {
  return <div className="studio-surface"><div className="studio-wrap studio-screen">
    <StudioIntro index="01 / CAPABILITIES" title="Systems shaped around the operation." description="Start with the workflow and build around existing tools, approved sources and the people responsible for the outcome." />
    <div className="studio-list">{capabilities.map((c,i) => <article key={c.title}><span className="studio-kicker">0{i+1}</span><div><h2>{c.title}</h2><p>{c.text}</p></div><p><strong>Example deliverable</strong><br/>{c.output}</p></article>)}</div>
    <div className="studio-bottom-action"><StudioLink href="/contact" solid>Discuss a workflow</StudioLink></div>
  </div></div>;
}
