import type { Metadata } from "next";
import ContactForm from "@/components/contact-form";
import { contactEmail, contactPhone, contactPhoneHref } from "@/content/products";
import { StudioIntro } from "@/components/studio";

export const metadata: Metadata = {
  title: "Contact",
  alternates: { canonical: "/contact" },
  description: "Discuss a workflow with Vorexa, a Cape Town AI project delivery studio.",
};

export default function Page() {
  const formEnabled = process.env.CONTACT_FORM_ENABLED === "true";
  const subject = "Vorexa project enquiry";
  const brief = "What should change?\r\n\r\nWho is involved and which tools do they use today?\r\n\r\nIs there a target date or budget range?\r\n";
  const emailBrief = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`;
  return <div className="studio-surface"><div className="studio-wrap studio-screen studio-contact">
    <div>
      <StudioIntro title="Contact" description="Tell us what needs to change, which teams are involved and what’s driving the timing. A short brief, budget range or target date helps us respond with a useful next step." />
      <div className="studio-contact-details">
        <p><a href={`mailto:${contactEmail}`}>{contactEmail}</a></p>
        <p><a href={`tel:${contactPhoneHref}`}>{contactPhone}</a></p>
        <p><a href="tel:+27798497459">079 849 7459</a></p>
        <p>Cape Town, South Africa</p>
      </div>
    </div>
    <div className="studio-contact-form">
      <p className="studio-kicker">START A PROJECT</p>
      {formEnabled ? <>
        <p>Please leave out lease documents, tenant records, credentials and other sensitive information.</p>
        <ContactForm />
        <p className="vx-direct-enquiry">Prefer to email? <a className="vx-legal-link" href={emailBrief}>Email your brief directly</a>.</p>
      </> : <>
        <h2 className="vx-contact-heading">Email your brief</h2>
        <p>Tell us where the work gets stuck and what a better result would look like. The link opens a short outline in your email app.</p>
        <p className="vx-direct-enquiry">Please leave out records, credentials and other sensitive information.</p>
        <div className="studio-actions">
          <a href={emailBrief} className="studio-button">Open email draft</a>
          <a href="tel:+27798497459" className="vx-legal-link">Call Vorexa</a>
        </div>
      </>}
    </div>
  </div></div>;
}
