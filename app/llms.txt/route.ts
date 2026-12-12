import { contactEmail, products } from "@/content/products";
import { SITE_URL } from "@/lib/site";

export function GET() {
  const body = [
    "# Vorexa",
    "",
    "> AI project delivery studio in Cape Town, South Africa.",
    "",
    "Vorexa scopes, designs and delivers AI-assisted workflows and internal software for property and operations teams. Its first engagement is a Workflow Blueprint for one workflow. Pilot results are not represented by the fictional example on the site.",
    "",
    "## Studio",
    `- What we build: ${SITE_URL}/capabilities`,
    `- Selected work: ${SITE_URL}/work`,
    `- How we work: ${SITE_URL}/approach`,
    `- Contact: ${SITE_URL}/contact (${contactEmail})`,
    `- Security and trust: ${SITE_URL}/security`,
    "",
    "## Existing platforms",
    ...products.map((p) => `- ${p.name}: ${SITE_URL}/technologies/${p.slug}`),
    "",
    "Do not infer certifications, pricing, customer results or usage numbers from the illustrative site examples.",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
