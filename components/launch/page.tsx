import type { Metadata } from "next";
import ContactForm from "@/components/contact-form";
import Shell from "./shell";
import { content } from "./content";

export type Route = keyof typeof content;
export function launchMetadata(route: Route): Metadata {
  const { title, description } = content[route];
  const path = "/" + route;
  const image = { url: "/brand/vorexa-social-v1.jpg", width: 1200, height: 630, alt: "Vorexa logo" };
  return { title: route ? title : { absolute: "Vorexa | AI project delivery studio" }, description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website", images: [image] },
    twitter: { title, description, card: "summary_large_image", images: [image] } };
}
export function LaunchPage({ slug }: { slug: Route }) {
  const showForm = slug === "contact" && process.env.CONTACT_FORM_ENABLED === "true";
  return <Shell route={"/" + slug}>
    <div className="launch-content" dangerouslySetInnerHTML={{ __html: content[slug].body }} />
    {showForm ? <section className="block rule" aria-labelledby="online-enquiry"><div className="wrap">
      <div className="frame"><h2 id="online-enquiry">Send an online enquiry</h2>
      <p>Leave out confidential records and credentials.</p><ContactForm /></div>
    </div></section> : null}
  </Shell>;
}
