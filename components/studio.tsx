import Link from "next/link";
import { StudioArrow } from "@/components/studio-brand";

export const capabilities = [
  { title: "AI workflow design", text: "Work out where AI can help with a site note, document review or follow-up, and where a person still needs to check the evidence.", output: "Workflow map and a tested prototype" },
  { title: "Internal tools and integrations", text: "Connect approved sources across email, calendars, files and registers. Where a system can’t be connected reliably, make the manual check explicit.", output: "Source-linked workspace and integration plan" },
  { title: "Project delivery and handovers", text: "Lead the work through scope, dependencies, change decisions, trials and sign-off. Keep the sponsor clear on what is ready and what is still open.", output: "Delivery plan, acceptance evidence and handover pack" },
  { title: "Team training and adoption", text: "Teach people on the tasks they already do. Build role-specific examples, reusable prompts and a review routine, including what to do when an answer is wrong or incomplete.", output: "Role-based workshop, playbook and practice exercises" },
];

export const phases = [
  { title: "Workflow Blueprint", text: "Map the work, its existing tools and the people who own decisions. Define the starting point, scope, acceptance criteria and a costed pilot recommendation." },
  { title: "Pilot alongside the current process", text: "Test with agreed examples, including missing evidence, duplicates and cases that need sign-off. Measure what changes before enabling updates to live systems." },
  { title: "Deliver and make it stick", text: "Phase the rollout around operating needs. Train people on their own tasks and hand over a runbook, named owners, a fallback plan and a support route." },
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
