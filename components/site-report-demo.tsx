"use client";

import { useState } from "react";
import demo from "@/content/site-inspection-demo.json";

export default function SiteReportDemo() {
  const [stage, setStage] = useState<"source" | "draft" | "approved">("source");

  return <section id="voice-to-site-report" className="vx-case-study vx-report-demo" aria-labelledby="site-report-title">
    <p className="studio-kicker">SITEOPS WORKFLOW / FICTIONAL DATA</p>
    <h2 id="site-report-title">Turn a site voice note into a report.</h2>
    <p className="studio-lead">Follow a shopping-centre inspection from a recorded walk to a report with owners, deadlines and close-out checks. Review the findings before exporting the PDF.</p>
    <div className="vx-report-grid">
      <div className="vx-report-card">
        <p className="studio-kicker">SOURCE NOTE · DEMO-VOICE-01</p>
        <h3>{demo.inspection.property}</h3>
        <p><strong>Noted by: {demo.inspection.notedBy}</strong><br/>Site walk: {demo.inspection.date}, {demo.inspection.walkTime} SAST<br/>Note logged: {demo.inspection.recordTime} SAST</p>
        <audio controls preload="none" aria-label="Sample shopping centre site walk audio" src="/brand/cases/site-walk-voice.mp3" />
        <details><summary>Read the transcript</summary>{demo.notes.map((note) => <p key={note}>{note}</p>)}</details>
        <p className="vx-report-disclosure">Sample audio and supplied transcript. This prepared demo does not access a microphone, transcribe live or change a live workspace.</p>
        {stage === "source" && <button type="button" className="vx-report-action" onClick={() => setStage("draft")}>Generate sample report</button>}
      </div>
      <div className="vx-report-card">
        <p className="studio-kicker">SITE REPORT · DEMO-SR-002</p>
        <p className="vx-report-disclosure">Revision {demo.inspection.revision} · All times SAST · Fictional case</p>
        <p className="vx-report-status" role="status">{stage === "source" ? "Awaiting sample generation" : stage === "draft" ? "Draft · 9 open actions · Needs human review" : "Sample report approved · 9 actions remain open"}</p>
        {stage === "source" ? <p>The report separates what was seen from what the team still needs to do. Names, dates and times are fictional, and proposed deadlines are marked.</p> : <>
          <details open={stage === "draft"}>
            <summary>Review findings and assignments</summary>
            {demo.findings.map((a) => <article key={a.id} className="vx-report-finding">
              <p className="vx-report-location">{a.area} · Open</p>
              <h3>{a.title}</h3>
              <p><strong>Next action:</strong> {a.next}</p>
              <p><strong>Suggested owner:</strong> {a.assignee}, {a.owner}<br/><strong>Due:</strong> {a.due} SAST</p>
            </article>)}
          </details>
          <p className="vx-report-disclosure">Approving this sample does not confirm that any action was completed.</p>
          <div className="vx-report-buttons">
            {stage === "draft" ? <button type="button" className="vx-report-action" onClick={() => setStage("approved")}>Approve sample report</button> :
              <a className="vx-report-action" href="/brand/cases/sample-site-inspection-v2.pdf" download="Sample-Site-Inspection-DEMO-SR-002.pdf">Download PDF report</a>}
            <button type="button" className="vx-report-action vx-report-secondary" onClick={() => setStage("source")}>Reset demo</button>
          </div>
        </>}
      </div>
    </div>
  </section>;
}
