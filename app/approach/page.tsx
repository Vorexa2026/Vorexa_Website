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
    <StudioIntro index="03 / PROJECT DELIVERY" title="Know what done looks like." description="A sponsor should always know what is being delivered, what changed, who decides and what evidence is needed to approve the next stage. That applies to a limited pilot and to a programme with several teams or suppliers." />
    <div className="studio-list">{phases.map((p,i) => <article key={p.title}><span className="studio-kicker">{"0" + (i + 1)}</span><div><h2>{p.title}</h2><p>{p.text}</p></div><p><strong>Decision gate</strong><br/>{["Fund the pilot, revise the scope or stop.", "Accept the evidence and decide whether to roll out.", "Approve go-live and take ownership."][i]}</p></article>)}</div>
    <section className="studio-block studio-inline">
      <p className="studio-kicker">SPONSOR OVERSIGHT</p>
      <div><h2>What we manage on a larger brief.</h2>
        <div className="studio-cards">{sponsorControls.map((control) => <article key={control.title}><h3>{control.title}</h3><p>{control.text}</p></article>)}</div>
        <StudioLink href="/contact">Discuss a project</StudioLink>
      </div>
    </section>
    <section className="studio-block studio-inline">
      <p className="studio-kicker">AUTHORITY &amp; EVIDENCE</p>
      <div><h2>Keep decisions with people.</h2><p className="studio-lead">Agree what the system can read, suggest or change. If evidence is missing, the system flags the gap. It doesn’t invent a result or make an approval on somebody’s behalf.</p><StudioLink href="/security">Read security and trust</StudioLink></div>
    </section>
  </div></div>;
}
