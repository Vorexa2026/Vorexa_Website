import type { Metadata } from "next";
import Image from "next/image";
import SiteReportDemo from "@/components/site-report-demo";
import DecisionLab from "@/components/decision-lab";
import { StudioIntro, StudioLink } from "@/components/studio";
import { experience } from "@/content/delivery";

export const metadata: Metadata = {
  title: "Work & examples",
  alternates: { canonical: "/work" },
  description: "See Vorexa’s internal builds and practical workflow examples, from property operations to team enablement and creative delivery.",
};

const selectedBuilds = [
  { name: "Vorexa Site", area: "Site operations", detail: "Log inspections, incidents and contractor activity, then track open actions through to close-out." },
  { name: "Vorexa PM", area: "Property management", detail: "Bring property, unit, tenant and lease records together so key portfolio information is easier to find and maintain." },
  { name: "Vorexa Budget", area: "Financial planning", detail: "Separate actual spending from upcoming bills, and track cash flow, commitments and debt in one place." },
  { name: "Vorexa Contacts", area: "Contact management", detail: "Find the right contact by name or group, call or open WhatsApp from the directory, and export the records when needed." },
];

export default function Page() {
  return <div className="studio-surface"><div className="studio-wrap studio-screen">
    <StudioIntro index="WORK" title="The systems behind the work." description="We use these workflows in our own work, from meeting follow-through and budget tracking to site operations and content delivery." />
    <section id="selected-builds" className="vx-case-study" aria-labelledby="selected-builds-title">
      <p className="studio-kicker">SELECTED BUILDS / PRIVATE TOOLS</p>
      <h2 id="selected-builds-title">Four working Vorexa applications.</h2>
      <p className="studio-lead">These tools handle specific workflows, from logging a site issue to finding the right person to call. They are working applications with private access, not public sign-up products.</p>
      <div className="vx-case-records">
        {selectedBuilds.map((build) => <div key={build.name}>
          <p className="studio-kicker">{build.area}</p>
          <h3>{build.name}</h3>
          <p>{build.detail}</p>
        </div>)}
      </div>
      <StudioLink href="/contact">Discuss a similar build</StudioLink>
    </section>
    <section id="multi-site-workflow" className="vx-case-study" aria-labelledby="multi-site-title">
      <p className="studio-kicker">FEATURED WORK / INTERNAL MULTI-SITE OPERATIONS</p>
      <h2 id="multi-site-title">From site issue to signed-off action.</h2>
      <p className="studio-lead">Across a property portfolio, decisions get buried in inspections, meeting notes and email. Mornay led the design of an internal workflow to turn those records into a worklist a manager can review.</p>
      <div className="vx-case-records">
        <div><h3>What changed</h3><p>Site observations and meeting decisions can follow one track: record the source, assign an owner and deadline, and keep unresolved items visible for the next management brief.</p></div>
        <div><h3>What people still decide</h3><p>AI helps structure the note. A manager confirms the assignment, checks whether evidence is good enough and signs off the work. Missing information doesn’t become a completion.</p></div>
      </div>
      <div className="vx-case-shots" aria-label="Vorexa walkthrough screenshots">
        <figure>
          <div className="vx-case-image"><Image src="/brand/cases/multi-site-start.webp" alt="The Vorexa walkthrough recording a site inspection for a fictional property before an owner is assigned" fill sizes="(max-width: 770px) 94vw, 48vw" /></div>
          <figcaption>Record the issue and keep the source visible.</figcaption>
        </figure>
        <figure>
          <div className="vx-case-image"><Image src="/brand/cases/multi-site-verify.webp" alt="The Vorexa walkthrough showing the issue is ready for human sign-off after evidence was attached" fill sizes="(max-width: 770px) 94vw, 48vw" /></div>
          <figcaption>Evidence moves the item to review. It doesn’t close it automatically.</figcaption>
        </figure>
      </div>
      <p className="vx-case-note">Screenshots from the Vorexa walkthrough use fictional data. They illustrate the workflow, not client records or measured results.</p>
      <StudioLink href="#voice-to-site-report">Try voice note to report</StudioLink>
    </section>
    <SiteReportDemo />
    <section className="vx-proof-grid" aria-label="Examples from Vorexa’s work">
      {experience.map((entry) => <article key={entry.title}>
        <p className="studio-kicker">{entry.status}</p>
        <h2>{entry.title}</h2>
        <p>{entry.context}</p>
        <p><strong>What we built:</strong> {entry.built}</p>
      </article>)}
    </section>
    <section className="studio-inline vx-lab-section" aria-labelledby="workflow-lab">
      <div className="studio-work-grid">
        <div className="studio-aside">
          <p className="studio-kicker">WORKFLOW LAB / FICTIONAL DATA</p>
          <h2 id="workflow-lab">Try the work in motion.</h2>
          <p>Follow a fictional site issue from a field note to a decision. The assistant can structure the note; the person responsible still decides whether the evidence is enough to close it.</p>
          <h3>How we measure a better workflow</h3>
          <p>Time to assign a task, corrections needed before a record is accepted, and how often close-outs include evidence.</p>
          <StudioLink href="/contact">Discuss a similar workflow</StudioLink>
        </div>
        <DecisionLab />
      </div>
    </section>
  </div></div>;
}
