import type { Metadata } from "next";
import DecisionLab from "@/components/decision-lab";
import { capabilities, phases, StudioLink } from "@/components/studio";
export const metadata: Metadata = { alternates:{canonical:"/"}, title:"Vorexa | AI project delivery studio", description:"Vorexa scopes, designs and delivers AI-assisted workflows for commercial property and operations teams." };
export default function Home() {
 return <div className="studio-surface">
   <section className="vx-hero-stage">
     <div className="vx-orbit" aria-hidden="true"><i/><i/><i/></div>
     <div className="studio-wrap studio-hero">
       <div className="studio-hero-copy"><p className="studio-kicker"><i/> CAPE TOWN · AI PROJECT DELIVERY STUDIO</p>
         <h1>AI for the work<br/>that has to<br/><span>get done.</span></h1>
         <p className="studio-lead">We scope, design and deliver AI-assisted workflows and internal software for property and operations teams.</p>
         <div className="studio-actions"><StudioLink href="/contact" solid>Discuss a project</StudioLink><StudioLink href="/work">Try the workflow lab</StudioLink></div>
       </div><DecisionLab/>
     </div>
   </section>
   <section className="studio-wrap studio-block">
     <p className="studio-kicker">01 / CAPABILITIES</p>
     <div><h2>Build around the operation.</h2><div className="studio-cards">{capabilities.map((c,i)=><article key={c.title}><small>0{i+1} / SYSTEM</small><h3>{c.title}</h3><p>{c.text}</p></article>)}</div><StudioLink href="/capabilities">See what we build</StudioLink></div>
   </section>
   <section className="studio-dark-band"><div className="studio-wrap studio-block">
     <p className="studio-kicker">02 / PROJECT DELIVERY</p>
     <div><h2>Scope it. Test it. Hand it over.</h2><p className="studio-lead">Start with a Workflow Blueprint. Define the process, the exceptions and who signs off before committing to a build.</p><div className="studio-cards">{phases.map((p,i)=><article key={p.title}><small>0{i+1} / PHASE</small><h3>{p.title}</h3><p>{p.text}</p></article>)}</div><StudioLink href="/approach">Explore the approach</StudioLink></div>
   </div></section>
   <section className="studio-wrap studio-block">
     <p className="studio-kicker">03 / THE STUDIO</p>
     <div><h2>Built from operating experience.</h2><p className="studio-lead">Founder Mornay Walters brings hands-on commercial property experience to every scope, from tenant handovers and budgets to contractor work and project delivery.</p><StudioLink href="/about">Meet Mornay</StudioLink></div>
   </section>
 </div>;
}
