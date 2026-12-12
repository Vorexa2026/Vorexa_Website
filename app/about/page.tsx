import type { Metadata } from "next";
import Image from "next/image";
import { StudioIntro, StudioLink } from "@/components/studio";
export const metadata: Metadata = { title:"The Studio", description:"Meet the founder of Vorexa, a Cape Town AI project delivery studio grounded in commercial property operations.", alternates:{canonical:"/about"} };
export default function About() {
  return <div className="studio-surface"><div className="studio-wrap studio-screen">
    <StudioIntro index="THE STUDIO / CAPE TOWN" title="Built by someone who runs the work." description="Vorexa grew out of commercial property operations, where projects, budgets and day-to-day decisions have to move while the business stays open."/>
    <section className="vx-founder">
      <Image src="/brand/people/mornay-walters.jpg" alt="Mornay Walters" width={430} height={540} sizes="(max-width:700px) 85vw, 32vw" />
      <div><p className="studio-kicker">FOUNDER / PROJECT DELIVERY</p><h2>Mornay Walters</h2><p>I started Vorexa after seeing the same problem across handovers, contractor follow-ups and month-end reporting: important work was recorded, but the person making the next decision didn’t have the full picture.</p><p>I bring day-to-day experience with tenants, budgets, leasing and redevelopment into the scope of every build. That means looking at how people actually hand work over, how exceptions are resolved, and what a manager needs to see before signing it off.</p><StudioLink href="/approach">See how a project starts</StudioLink></div>
    </section>
  </div></div>;
}
