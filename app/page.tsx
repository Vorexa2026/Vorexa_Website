import type { Metadata } from "next";
import DecisionLab from "@/components/decision-lab";
import { capabilities, phases, StudioLink } from "@/components/studio";
export const metadata: Metadata = { alternates:{canonical:"/"}, title:"Vorexa | AI project delivery studio", description:"Vorexa leads AI projects, builds internal tools and trains the teams who use them. Grounded in commercial property and operations." };
export default function Home() {
 return <div className="studio-surface">
   <section className="vx-hero-stage">
     <div className="vx-orbit" aria-hidden="true"><i/><i/><i/></div>
     <div className="studio-wrap studio-hero">
       <div className="studio-hero-copy"><p className="studio-kicker"><i/> CAPE TOWN · AI PROJECT DELIVERY STUDIO</p>
         <h1>AI for the work<br/>that has to<br/><span>get done.</span></h1>
         <p className="studio-lead">We lead AI projects from scope to rollout, build the tools, and train the teams who use them. Our starting point is real property and operations work.</p>
         <div className="studio-actions"><StudioLink href="/contact" solid>Discuss a project</StudioLink><StudioLink href="/work">See what we’ve built</StudioLink></div>
       </div><DecisionLab/>
     </div>
   </section>
   <section className="studio-wrap studio-block">
     <p className="studio-kicker">01 / CAPABILITIES</p>
     <div><h2>Build around the operation.</h2><div className="studio-cards">{capabilities.map((c,i)=><article key={c.title}><small>0{i+1} / SYSTEM</small><h3>{c.title}</h3><p>{c.text}</p></article>)}</div><StudioLink href="/capabilities">See what we build</StudioLink></div>
   </section>
   <section className="studio-dark-band"><div className="studio-wrap studio-block">
     <p className="studio-kicker">02 / PROJECT DELIVERY</p>
     <div><h2>From first brief to handover.</h2><p className="studio-lead">Start with a Workflow Blueprint. Agree the scope, budget, risks and acceptance criteria before committing to a build.</p><div className="studio-cards">{phases.map((p,i)=><article key={p.title}><small>0{i+1} / PHASE</small><h3>{p.title}</h3><p>{p.text}</p></article>)}</div><StudioLink href="/approach">Explore the approach</StudioLink></div>
   </div></section>
   <section className="studio-wrap studio-block">
     <p className="studio-kicker">03 / THE STUDIO</p>
     <div><h2>Built from operating experience.</h2><p className="studio-lead">Founder Mornay Walters brings hands-on experience in budgets, tenant negotiations and redevelopment in trading centres. Vorexa applies that same discipline to AI delivery.</p><StudioLink href="/about">Meet Mornay</StudioLink></div>
   </section>
 </div>;
}
