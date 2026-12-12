import type { Metadata } from "next";
import ContactForm from "@/components/contact-form";
import { contactEmail, contactPhone, contactPhoneHref } from "@/content/products";
import { StudioIntro } from "@/components/studio";

export const metadata: Metadata = { title: "Contact", alternates: { canonical: "/contact" }, description: "Discuss a workflow with Vorexa, a Cape Town AI project delivery studio." };

export default function Page() {
  return <div className="studio-surface"><div className="studio-wrap studio-screen studio-contact">
    <div><StudioIntro index="04 / CONTACT" title="Tell us about the work." description="Which process keeps slipping, takes too long, or depends on someone chasing it? A short description of the workflow and tools is enough to start." />
      <div className="studio-contact-details"><p><a href={`mailto:${contactEmail}`}>{contactEmail}</a></p><p><a href={`tel:${contactPhoneHref}`}>{contactPhone}</a></p><p>Cape Town, South Africa</p></div>
    </div>
    <div className="studio-contact-form"><p className="studio-kicker">PROJECT ENQUIRY</p><p>Please leave out lease documents, tenant records, credentials and other sensitive information.</p><ContactForm /></div>
  </div></div>;
}
