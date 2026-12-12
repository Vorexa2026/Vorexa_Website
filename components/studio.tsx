import Link from "next/link";
import { StudioArrow } from "@/components/studio-brand";

export const capabilities = [
  { title: "AI workflow design", summary: "Turn meetings, site notes and incoming requests into decisions, owners and follow-ups.", text: "Redesign how work moves from capture to approval. Decide what AI can prepare, when someone checks the evidence, and who can act.", output: "Workflow design, acceptance criteria and approval rules" },
  { title: "Systems and integrations", summary: "Connect calendars, email, documents and operational registers without losing the source.", text: "Build shared workspaces, dashboards and automations around approved sources. Make it clear where information came from and when a manual check is needed.", output: "Integrated workspace, data map and controls" },
  { title: "Project and budget delivery", summary: "Keep budgets, dependencies, supplier approvals and handovers in view.", text: "Run delivery from an agreed scope and budget. Give the sponsor a clear view of spend, changes, blockers and the evidence needed to sign off.", output: "Delivery plan, decision log and handover pack" },
  { title: "Team training and adoption", summary: "Train people on their own tasks so the system holds up in daily use.", text: "Build role-specific examples, reusable prompts and review habits. Practise on real tasks and agree how the team will catch and correct errors.", output: "Practical training, team playbook and adoption measures" },
];

export const phases = [
  { title: "Define the brief", text: "Agree the problem, budget, workstreams and what success will look like before committing to the build." },
  { title: "Build and prove it", text: "Test against real tasks and difficult cases. Measure what changes before introducing updates to live systems." },
  { title: "Roll out and hand over", text: "Phase the rollout around daily operations, train the people who will run it, and agree who owns support." },
];

export function StudioLink({ href, children, solid = false }: { href: string; children: React.ReactNode; solid?: boolean }) {
  return <Link href={href} className={solid ? "studio-button" : "studio-text-link"}>{children} <StudioArrow /></Link>;
}

export function WorkflowPanel() {
  const example = [
    { n: "01", state: "CAPTURE", title: "Water ingress at loading bay", detail: "Site note and photo logged against one issue." },
    { n: "02", state: "ASSIGN", title: "Facilities lead checks the cause", detail: "Confirm ownership and set a due date." },
    { n: "03", state: "VERIFY", title: "Review the repair evidence", detail: "Keep open until a person verifies the fix." },
  ];
  return (
    <aside className="studio-workflow" aria-label="Illustrative site inspection workflow">
      <div className="studio-panel-head"><span>FIELD FILE / 001</span><span>ILLUSTRATIVE</span></div>
      <div className="studio-panel-title"><div><p>SITE OPERATIONS</p><h2>From site walk<br/>to close-out.</h2></div>
      <svg viewBox="0 0 88 88" aria-hidden="true" fill="none"><path d="M8 64h26V39h21V16h25M8 77h37V52h22V29h13M8 51h15V27h21V16" stroke="currentColor" strokeWidth="1.5"/><circle cx="80" cy="16" r="3" fill="currentColor"/><circle cx="8" cy="77" r="3" fill="currentColor"/></svg></div>
      <ol>{example.map(step => <li key={step.n}><span className="studio-step-num">{step.n}</span><div><span className="studio-step-state">{step.state}</span><strong>{step.title}</strong><small>{step.detail}</small></div></li>)}</ol>
      <div className="studio-panel-foot"><i /> Human sign-off required <span>VOREXA / FIELD NOTES</span></div>
    </aside>
  );
}

export function StudioIntro({ index, title, description }: { index?: string; title: string; description: string }) {
  return <div className="studio-page-intro">{index ? <p className="studio-kicker">{index}</p> : null}<h1>{title}</h1><p className="studio-lead">{description}</p></div>;
}
