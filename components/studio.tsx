import Link from "next/link";
import { StudioArrow } from "@/components/studio-brand";

export const capabilities = [
  { title: "Site and facilities workflows", text: "Turn inspections, photos and contractor updates into assigned work with due dates and evidence of completion.", output: "Inspection and close-out register" },
  { title: "Reporting and reconciliation", text: "Bring approved records together for management review. Flag missing evidence and conflicting entries rather than guessing.", output: "Source-linked review pack" },
  { title: "Project delivery and handovers", text: "Give project leads one place to see milestones, dependencies, sign-offs and what the incoming team still needs.", output: "Delivery and handover workspace" },
];

export const phases = [
  { title: "Workflow Blueprint", text: "Map one workflow, its existing tools, who owns each decision and where things go wrong. Agree the acceptance tests and leave with a costed pilot recommendation." },
  { title: "Test one pilot", text: "Build against agreed examples and run alongside the current process. Review exceptions with the people who do the work before adding any live writes." },
  { title: "Roll out and hand over", text: "Lead delivery through sign-off, with a runbook, named owners, training and a clear route for support." },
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

export function StudioIntro({ index, title, description }: { index: string; title: string; description: string }) {
  return <div className="studio-page-intro"><p className="studio-kicker">{index}</p><h1>{title}</h1><p className="studio-lead">{description}</p></div>;
}
