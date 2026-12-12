import type { Metadata } from "next";
import { capabilities, phases, StudioLink, WorkflowPanel } from "@/components/studio";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: "Vorexa | AI project delivery studio",
  description: "Vorexa scopes, builds and leads delivery of AI-assisted workflows and internal software for commercial property and operations teams.",
};

export default function Home() {
  return (
    <div className="studio-surface">
      <section className="studio-wrap studio-hero">
        <div className="studio-hero-copy">
          <p className="studio-kicker"><i /> CAPE TOWN / AI PROJECT DELIVERY STUDIO</p>
          <h1>AI systems<br/>built around<br/>the work<span>.</span></h1>
          <p className="studio-lead">Vorexa scopes, designs and delivers AI-assisted workflows and internal software for property and operations teams.</p>
          <div className="studio-actions"><StudioLink href="/contact" solid>Discuss a workflow</StudioLink><StudioLink href="/approach">How we work</StudioLink></div>
        </div>
        <WorkflowPanel />
      </section>
      <div className="studio-wrap studio-index"><span>FIELD NOTES / STUDIO PRACTICE</span><span>COMMERCIAL PROPERTY & MULTI-SITE OPERATIONS</span></div>
      <section className="studio-wrap studio-block">
        <p className="studio-kicker">01 / WHAT WE BUILD</p>
        <div><h2>Start where work<br/>gets stuck.</h2><div className="studio-cards">{capabilities.map(c => <article key={c.title}><h3>{c.title}</h3><p>{c.text}</p></article>)}</div><StudioLink href="/capabilities">Explore the capabilities</StudioLink></div>
      </section>
      <section className="studio-dark-band"><div className="studio-wrap studio-block">
        <p className="studio-kicker">02 / THE FIRST ENGAGEMENT</p>
        <div><h2>One workflow.<br/>A clear brief.</h2><p className="studio-lead">Start with a Workflow Blueprint. Define the process, the exceptions and who signs off before committing to a build.</p><div className="studio-cards">{phases.map((p,i) => <article key={p.title}><small>0{i+1}</small><h3>{p.title}</h3><p>{p.text}</p></article>)}</div><StudioLink href="/approach">See how delivery works</StudioLink></div>
      </div></section>
      <section className="studio-wrap studio-block">
        <p className="studio-kicker">03 / STUDIO ORIGIN</p>
        <div><h2>Built from operating experience.</h2><p className="studio-lead">Founder Mornay Walters works in commercial property operations, from budgets and tenant handovers to contractor follow-ups and site close-outs. Vorexa applies that experience to how teams scope, test and adopt new systems.</p><StudioLink href="/work">See a workflow example</StudioLink></div>
      </section>
    </div>
  );
}
