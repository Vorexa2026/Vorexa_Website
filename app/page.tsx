import type { Metadata } from "next";
import DecisionLab from "@/components/decision-lab";
import { capabilities, phases, StudioLink } from "@/components/studio";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: "Vorexa | AI project delivery studio",
  description: "Vorexa designs and delivers AI-enabled operations for organisations managing projects, budgets, teams and multiple sites.",
};

const symbols = [
  "M3 7h7l3 5h8M3 17h7l3-5m-7-5V4m0 13v3m13-11 3 3-3 3",
  "M8 8h8v8H8zM12 2v6m0 8v6M2 12h6m8 0h6",
  "M3 19h18M5 15l5-5 4 3 6-8m-5 0h5v5",
  "M4 5h16v11H4zm8 11v5m-4 0h8M8 11l2 2 5-5",
];

export default function Home() {
  return <div className="studio-surface">
    <section className="vx-hero-stage">
      <div className="vx-orbit" aria-hidden="true"><i/><i/><i/></div>
      <div className="studio-wrap studio-hero">
        <div className="studio-hero-copy">
          <p className="studio-kicker"><i/> CAPE TOWN · AI PROJECT DELIVERY</p>
          <h1>Build AI into the way{" "}<span>you work.</span></h1>
          <p className="studio-lead">Vorexa designs and delivers AI-enabled operations for organisations managing projects, budgets, teams and multiple sites. We connect the tools you already use and build what’s missing.</p>
          <div className="studio-actions"><StudioLink href="/contact" solid>Discuss a project</StudioLink><StudioLink href="/work#multi-site-workflow">See our work in practice</StudioLink></div>
        </div>
        <DecisionLab />
      </div>
    </section>
    <section className="studio-wrap studio-block vx-home-band vx-capability-band">
      <div>
        <p className="studio-kicker">CAPABILITIES</p>
        <h2>From scattered updates to work you can manage.</h2>
        <p className="studio-lead">For operations leaders, project sponsors and teams responsible for making the work happen.</p>
        <div className="studio-cards vx-four-up">
          {capabilities.map((c,i) => <article key={c.title}>
            <svg className="vx-card-icon" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={symbols[i]} /></svg>
            <h3>{c.title}</h3><p>{c.summary}</p>
          </article>)}
        </div>
        <StudioLink href="/capabilities">Explore our capabilities</StudioLink>
      </div>
    </section>
    <section className="studio-wrap studio-block vx-home-band vx-case-feature" aria-labelledby="featured-case">
      <div>
        <p className="studio-kicker">FEATURED WORK / COMMERCIAL PROPERTY</p>
        <h2 id="featured-case">From site issue to signed-off action.</h2>
        <p className="studio-lead">See how a multi-site operations workflow turns a field note into a reviewable action. An owner is confirmed before work proceeds, and the item stays open until someone checks the evidence.</p>
        <div className="studio-actions">
          <StudioLink href="/work#multi-site-workflow">See the case and screenshots</StudioLink>
          <StudioLink href="/work#selected-builds">Explore four working Vorexa apps</StudioLink>
        </div>
      </div>
      <div className="vx-case-feature-meta">
        <p><strong>For</strong> Property, facilities and operations teams</p>
        <p><strong>Designed around</strong> Ownership, approvals and evidence</p>
        <p><strong>Shown with</strong> Fictional data in the Vorexa walkthrough</p>
      </div>
    </section>
    <section className="studio-dark-band"><div className="studio-wrap studio-block vx-home-band vx-investment-band">
      <div><p className="studio-kicker">PROJECT DELIVERY</p><h2>Make the investment accountable.</h2><p className="studio-lead">A clear business brief, a costed build and a system your team can run. You know what you’re approving, what’s changed and how we’ll judge whether it works.</p><div className="studio-cards vx-delivery-row">{phases.map((p) => <article key={p.title}><h3>{p.title}</h3><p>{p.text}</p></article>)}</div><StudioLink href="/approach">See how we deliver</StudioLink></div>
    </div></section>
    <section className="studio-wrap studio-block vx-home-band">
      <p className="studio-kicker">THE STUDIO</p>
      <div><h2>Built by someone who runs the work.</h2><p className="studio-lead">Founder Mornay Walters brings experience in budgets, lease negotiations and redevelopment in trading centres. He builds around the decisions teams actually face, from the morning briefing to the final sign-off.</p><StudioLink href="/about">Meet Mornay</StudioLink></div>
    </section>
  </div>;
}
