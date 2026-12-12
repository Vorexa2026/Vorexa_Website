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
    <div className="studio-list">{phases.map((p,i) => <article key={p.title}><div><h2>{p.title}</h2><p>{p.text}</p></div><p><strong>Decision gate</strong><br/>{["Approve the scope and cost, revise them or stop.", "Review the evidence against agreed measures before rollout.", "Approve go-live and take ownership."][i]}</p></article>)}</div>
    <section className="studio-block studio-inline">
      <p className="studio-kicker">SPONSOR OVERSIGHT</p>
      <div><h2>What the sponsor sees.</h2>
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
