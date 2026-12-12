import type { Metadata } from "next";
import ContactForm from "@/components/contact-form";
import { contactEmail, contactPhone, contactPhoneHref } from "@/content/products";
import { StudioIntro } from "@/components/studio";

export const metadata: Metadata = { title: "Contact", alternates: { canonical: "/contact" }, description: "Discuss a workflow with Vorexa, a Cape Town AI project delivery studio." };

export default function Page() {
  return <div className="studio-surface"><div className="studio-wrap studio-screen studio-contact">
    <div><StudioIntro index="04 / CONTACT" title="Tell us about the work." description="Tell us what needs to change, which teams are involved and what’s driving the timing. If you already have a brief, an indicative budget or a deadline, include it." />
      <div className="studio-contact-details"><p><a href={`mailto:${contactEmail}`}>{contactEmail}</a></p><p><a href={`tel:${contactPhoneHref}`}>{contactPhone}</a></p><p>Cape Town, South Africa</p></div>
    </div>
    <div className="studio-contact-form"><p className="studio-kicker">START A PROJECT</p><p>Please leave out lease documents, tenant records, credentials and other sensitive information.</p><ContactForm /></div>
  </div></div>;
}
