"use client";
import { useState } from "react";

const states = [
  { label:"01  Capture", phase:"SOURCE NOTE", heading:"Water ingress at the loading bay.", body:"Site inspection · Demo property", copy:"Water is pooling near the loading-bay door after rain. Photo logged. Cause and owner not confirmed.", status:"Needs review" },
  { label:"02  Structure", phase:"AI DRAFT", heading:"Proposed: investigate water ingress", body:"Suggested category: Facilities", copy:"AI drafts the record from the note. It flags the missing cause and proposes an owner. A manager must confirm both the assignment and the due date.", status:"Awaiting approval" },
  { label:"03  Verify", phase:"HUMAN CLOSE-OUT", heading:"Would you close this issue?", body:"Contractor marked the work complete", copy:"Completion and evidence are separate. A person checks the record before marking the item closed.", status:"Evidence review" },
];
export default function DecisionLab() {
  const [step, setStep]=useState(0);
  const [evidence, setEvidence]=useState(false);
  const item=states[step];
  return <section className="vx-lab" aria-label="Interactive fictional operations workflow">
    <div className="vx-lab-top"><span><i/> WORKFLOW SIMULATOR</span><span>FICTIONAL DATA</span></div>
    <div className="vx-lab-tabs" role="group" aria-label="Workflow steps">{states.map((s,i)=><button type="button" key={s.label} onClick={()=>setStep(i)} aria-pressed={step===i}>{s.label}</button>)}</div>
    <div className="vx-lab-stage" aria-live="polite">
      <div className="vx-lab-phase">{item.phase}</div><h2>{item.heading}</h2><p className="vx-lab-detail">{item.body}</p><p>{item.copy}</p>
      {step===2 && <div className="vx-lab-evidence" role="group" aria-label="Choose close-out evidence"><button type="button" onClick={()=>setEvidence(false)} aria-pressed={!evidence}>No evidence</button><button type="button" onClick={()=>setEvidence(true)} aria-pressed={evidence}>Evidence attached</button></div>}
      <p className="vx-lab-status"><span>STATUS</span> {step===2?(evidence?"Ready for human sign-off":"Keep open: request evidence"):item.status}</p>
    </div>
    <div className="vx-lab-foot">Demonstration only · No live records, messages or AI calls</div>
  </section>;
}
