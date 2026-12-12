import type { Metadata } from "next";
import { phases, StudioIntro, StudioLink } from "@/components/studio";
import { sponsorControls } from "@/content/delivery";

export const metadata: Metadata = {
  title: "Project delivery",
  alternates: { canonical: "/approach" },
  description: "How Vorexa scopes and leads AI projects, manages budget and risk, and hands over systems people can run.",
};

export default function Page() {
  return <div className="studio-surface"><div className="studio-wrap studio-screen">
    <StudioIntro index="PROJECT DELIVERY" title="Know what you’re approving." description="Start with the business decision. Agree what will improve, what you’re willing to invest and how the work will be accepted. We manage delivery across the people, systems and suppliers involved." />
    <section id="workflow-blueprint" className="studio-block studio-inline vx-blueprint" aria-labelledby="blueprint-heading">
      <p className="studio-kicker">FIRST ENGAGEMENT</p>
      <div><h2 id="blueprint-heading">The Workflow Blueprint</h2>
        <p className="studio-lead">Start with one workflow. Give the sponsor enough information to approve a build, change the scope or stop before committing to a rollout.</p>
        <dl className="vx-blueprint-items">
          <div><dt>Workflow and ownership</dt><dd>Map the current steps, systems, handovers and approvals. Identify what’s causing delay and where automation would help.</dd></div>
          <div><dt>Build options and costs</dt><dd>Compare what to reuse, integrate or build. Set out the estimated effort, dependencies and ongoing costs for each viable option.</dd></div>
          <div><dt>Risk and acceptance</dt><dd>Identify access and data risks, agree the cases that must pass, and decide who can approve the result.</dd></div>
          <div><dt>Rollout recommendation</dt><dd>Recommend where to start, how to train the people doing the work, and what should stay manual.</dd></div>
        </dl>
        <StudioLink href="/contact" solid>Discuss a Workflow Blueprint</StudioLink>
      </div>
    </section>
    <div className="studio-list vx-delivery-phases">{phases.map((p,i) => <article key={p.title}><div><h2>{p.title}</h2><p>{p.text}</p></div><p><strong>Decision gate</strong><br/>{["Approve the scope and cost, revise them or stop.", "Review the evidence against agreed measures before rollout.", "Approve go-live and take ownership."][i]}</p></article>)}</div>
    <section className="studio-block studio-inline">
      <p className="studio-kicker">SPONSOR OVERSIGHT</p>
      <div><h2>What the sponsor sees.</h2>
        <div className="studio-cards">{sponsorControls.map((control) => <article key={control.title}><h3>{control.title}</h3><p>{control.text}</p></article>)}</div>
        <StudioLink href="/contact">Discuss a project</StudioLink>
      </div>
    </section>
    <section className="studio-block studio-inline">
      <p className="studio-kicker">DELIVERY &amp; SUPPORT</p>
      <div><h2>Know who owns it after launch.</h2>
        <p className="studio-lead">Mornay Walters leads the engagement with your nominated sponsor and working team. Before rollout, we agree who runs the workflow, what goes into the handover, how issues are raised and what ongoing support is included. Support scope and response expectations are agreed in writing for each project.</p>
        <StudioLink href="/about">Meet Mornay</StudioLink>
      </div>
    </section>
    <section className="studio-block studio-inline">
      <p className="studio-kicker">AUTHORITY &amp; EVIDENCE</p>
      <div><h2>Keep decisions with people.</h2><p className="studio-lead">Agree what the system can read, suggest or change. If evidence is missing, the system flags the gap. It doesn’t invent a result or make an approval on somebody’s behalf.</p><StudioLink href="/security">Read security and trust</StudioLink></div>
    </section>
  </div></div>;
}
