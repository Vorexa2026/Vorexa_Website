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
    <StudioIntro index="02 / WORK" title="What we’ve built." description="These examples come from our own work. Each one shows the problem we started with, what we built and how far it went. They’re labelled so you can tell a pilot from an internal workflow or a training resource." />
    <section className="vx-proof-grid" aria-label="Examples from Vorexa’s work">
      {experience.map((entry, i) => <article key={entry.title}>
        <p className="studio-kicker">{"0" + (i + 1)} / {entry.status}</p>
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
          <h3>What we would measure in a pilot</h3>
          <p>Time to assign a task, corrections needed before a record is accepted, and how often close-outs include evidence.</p>
          <StudioLink href="/contact">Discuss a similar workflow</StudioLink>
        </div>
        <DecisionLab />
      </div>
    </section>
  </div></div>;
}
