import type { Metadata } from "next";
import ContactForm from "@/components/contact-form";
import { contactEmail, contactPhone, contactPhoneHref } from "@/content/products";
import { StudioIntro } from "@/components/studio";

export const metadata: Metadata = { title: "Contact", alternates: { canonical: "/contact" }, description: "Discuss a workflow with Vorexa, a Cape Town AI project delivery studio." };

export default function Page() {
  return <div className="studio-surface"><div className="studio-wrap studio-screen studio-contact">
    <div><StudioIntro title="Contact" description="Tell us what needs to change, which teams are involved and what’s driving the timing. A short brief, budget range or target date helps us respond with a useful next step." />
      <div className="studio-contact-details"><p><a href={`mailto:${contactEmail}`}>{contactEmail}</a></p><p><a href={`tel:${contactPhoneHref}`}>{contactPhone}</a></p><p><a href="tel:+27798497459">079 849 7459</a></p><p>Cape Town, South Africa</p></div>
    </div>
    <div className="studio-contact-form"><p className="studio-kicker">START A PROJECT</p><p>Please leave out lease documents, tenant records, credentials and other sensitive information.</p><ContactForm /></div>
  </div></div>;
}
