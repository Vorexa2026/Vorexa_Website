import type { Metadata } from "next";
import Image from "next/image";
import { StudioIntro, StudioLink } from "@/components/studio";

export const metadata: Metadata = {
  title: "The Studio",
  description: "Meet Mornay Walters, founder of Vorexa. Commercial property operations experience behind practical AI projects, internal tools and team training.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return <div className="studio-surface"><div className="studio-wrap studio-screen vx-studio-profile">
    <StudioIntro index="THE STUDIO / CAPE TOWN" title="AI built from operating experience." description="Vorexa grew out of commercial property operations, where budgets, contractors, tenant commitments and live trading still have to be managed while a project is under way." />
    <section className="vx-founder" aria-labelledby="founder-name">
      <figure>
        <div className="vx-portrait-frame">
          <Image src="/brand/people/mornay-walters-portrait.webp" alt="Mornay Walters on the Cape Town waterfront" width={800} height={1000} sizes="(max-width: 570px) 90vw, (max-width: 770px) 520px, 42vw" />
        </div>
        <figcaption className="sr-only">Mornay Walters · Founder, Cape Town</figcaption>
      </figure>
      <div className="vx-founder-copy">
        <p className="studio-kicker vx-founder-role">FOUNDER / PROJECT DELIVERY</p>
        <h2 id="founder-name">Mornay Walters</h2>
        <div className="vx-founder-bio">
        <p>I work in commercial property. My day can move from a lease negotiation to a budget review to a contractor trying to finish a job in a trading centre. I started building AI workflows so a decision made in a meeting could reach the person doing the work, and so a commitments register could show where a budget or deadline was at risk.</p>
        <p>I work the same way with a team learning AI: start with a real task, show what a useful answer looks like, and practise what to do when the information is incomplete. Sometimes the right build is a workbook and a good review routine. Sometimes it’s an integrated system.</p>
        <StudioLink href="/work">See examples from our work</StudioLink>
        </div>
      </div>
    </section>
    <section className="studio-block studio-inline">
      <p className="studio-kicker">WHAT I BRING</p>
      <div><h2>I know what happens after approval.</h2><p className="studio-lead">I’ve worked on multi-site operations, budgets, lease and tenant negotiations, redevelopment in trading centres, and property handovers. That’s why Vorexa scopes projects around who needs to act, what they can approve, and what proves the job is finished.</p><StudioLink href="/approach">See how projects are managed</StudioLink></div>
    </section>
  </div></div>;
}
