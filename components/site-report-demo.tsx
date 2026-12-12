"use client";

import { useState } from "react";

const transcript = "Site walk at Example Retail Centre, nine fifteen on Tuesday. At the east service yard, there is water across the delivery path after the rain. Security has put cones around it. Ask the facilities lead to inspect the drain by noon tomorrow. We don't know what's causing it yet. The stockroom door also isn't latching reliably. Ask the building technician to check it by three tomorrow and record the result.";

const actions = [
  { title: "Water across delivery path", location: "East service yard", owner: "Facilities lead", due: "23 September, 12:00", observation: "Security placed cones. The cause of the water pooling is unconfirmed.", next: "Inspect the drain and record findings." },
  { title: "Stockroom door not latching reliably", location: "Stockroom", owner: "Building technician", due: "23 September, 15:00", observation: "No repair or cause has been confirmed.", next: "Check the latch and record the test result." },
];

export default function SiteReportDemo() {
  const [stage, setStage] = useState<"source" | "draft" | "approved">("source");
  function download() {
    if (stage !== "approved") return;
    const content = [
      "VOREXA | SAMPLE SITE INSPECTION REPORT",
      "FICTIONAL DATA. NOT A CLIENT RECORD.",
      "DEMO-SR-001 | Example Retail Centre | 22 September 2026, 09:15 SAST",
      "Sample report approved for follow-up. Both actions remain open.",
      ...actions.map((a) => [a.title, a.location, a.observation, a.next, "Owner: " + a.owner, "Due: " + a.due + " SAST", "Action status: Open"].join("\n")),
      "SOURCE | DEMO-VOICE-01",
      transcript
    ].join("\n\n");
    const url = URL.createObjectURL(new Blob([content], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "Vorexa-Sample-Site-Inspection-DEMO-SR-001.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  return <section id="voice-to-site-report" className="vx-case-study vx-report-demo" aria-labelledby="site-report-title">
    <p className="studio-kicker">SITEOPS WORKFLOW / FICTIONAL DATA</p>
    <h2 id="site-report-title">Turn a site voice note into a report.</h2>
    <p className="studio-lead">Inspired by the SiteOps workflow we use for inspections. Hear what was recorded on site, see what makes it into the report, and review the actions before approving it.</p>
    <div className="vx-report-grid">
      <div className="vx-report-card">
        <p className="studio-kicker">SOURCE NOTE · DEMO-VOICE-01</p>
        <h3>Example Retail Centre</h3>
        <p>Tuesday, 22 September 2026 · 09:15 SAST</p>
        <audio controls preload="none" aria-label="Synthesised sample site inspection voice note" src="/brand/cases/site-walk-voice.mp3" />
        <details><summary>Read the transcript</summary><p>{transcript}</p></details>
        <p className="vx-report-disclosure">Prepared example with a synthetic recording and sample transcript. No microphone access, uploads or live transcription.</p>
        {stage === "source" && <button type="button" className="vx-report-action" onClick={() => setStage("draft")}>Generate sample report</button>}
      </div>
      <div className="vx-report-card">
        <p className="studio-kicker">SITE REPORT · DEMO-SR-001</p>
        <p className="vx-report-status" role="status">{stage === "source" ? "Awaiting sample generation" : stage === "draft" ? "Draft · Needs human review" : "Sample report approved · Actions remain open"}</p>
        {stage === "source" ? <p>The sample report separates what was observed from what still needs to be investigated.</p> : <>
          {actions.map((a) => <article key={a.title} className="vx-report-finding">
            <p className="vx-report-location">{a.location} · Open</p>
            <h3>{a.title}</h3>
            <p>{a.observation}</p>
            <p><strong>Next action:</strong> {a.next}</p>
            <p><strong>Owner:</strong> {a.owner} <br/><strong>Due:</strong> {a.due} SAST</p>
          </article>)}
          <p className="vx-report-disclosure">Approving the report does not complete either action. This demo doesn’t write to a live workspace.</p>
          <div className="vx-report-buttons">
            {stage === "draft" ? <button type="button" className="vx-report-action" onClick={() => setStage("approved")}>Approve sample report</button> :
              <button type="button" className="vx-report-action" onClick={download}>Download sample report</button>}
            <button type="button" className="vx-report-action vx-report-secondary" onClick={() => setStage("source")}>Reset demo</button>
          </div>
        </>}
      </div>
    </div>
  </section>;
}
