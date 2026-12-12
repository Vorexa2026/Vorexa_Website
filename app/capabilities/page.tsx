import type { Metadata } from "next";
import { capabilities, StudioIntro, StudioLink } from "@/components/studio";
export const metadata: Metadata = { title: "What we build", alternates: { canonical: "/capabilities" }, description: "AI workflow design, internal tools, integrations, project delivery and practical team training." };
export default function Page() {
  return <div className="studio-surface"><div className="studio-wrap studio-screen">
    <StudioIntro index="01 / CAPABILITIES" title="Systems shaped around the operation." description="Start with the work, not a product. We can improve one workflow, build an internal tool or lead a wider implementation with your operations and technology teams." />
    <div className="studio-list">{capabilities.map((c,i) => <article key={c.title}><span className="studio-kicker">0{i+1}</span><div><h2>{c.title}</h2><p>{c.text}</p></div><p><strong>Example deliverable</strong><br/>{c.output}</p></article>)}</div>
    <section className="studio-block studio-inline">
      <p className="studio-kicker">BUILD &amp; INTEGRATION</p>
      <div><h2>Keep the tools that already work.</h2><p className="studio-lead">We’ve worked with Google Workspace data and built internal prototypes using GitHub, Supabase/PostgreSQL and Vercel. On a new project we choose the stack after checking your systems, permissions, hosting and support needs.</p><p className="studio-lead">We test the whole path, from the first input to the person reviewing the result. That includes access, failed imports, retries and what happens if a rollout needs to be reversed.</p><StudioLink href="/approach">See how we manage delivery</StudioLink></div>
    </section>
    <div className="studio-bottom-action"><StudioLink href="/contact" solid>Discuss a workflow</StudioLink></div>
  </div></div>;
}
