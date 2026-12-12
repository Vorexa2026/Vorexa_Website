import type { Metadata } from "next";
import DecisionLab from "@/components/decision-lab";
import { StudioIntro, StudioLink } from "@/components/studio";
import { experience } from "@/content/delivery";

export const metadata: Metadata = {
  title: "Work & examples",
  alternates: { canonical: "/work" },
  description: "See Vorexa’s internal builds and practical workflow examples, from property operations to team enablement and creative delivery.",
};

export default function Page() {
  return <div className="studio-surface"><div className="studio-wrap studio-screen">
    <StudioIntro index="WORK" title="The systems behind the work." description="We use these workflows in our own work, from meeting follow-through and budget tracking to site operations and content delivery." />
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
