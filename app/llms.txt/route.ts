import { contactEmail } from "@/content/products";
import { SITE_URL } from "@/lib/site";

export function GET() {
  const body = [
    "# Vorexa",
    "",
    "> AI project delivery studio in Cape Town, South Africa.",
    "",
    "Vorexa leads AI projects, builds internal tools and helps teams adopt them. The starting engagement is a Workflow Blueprint for a defined workflow. The Work page describes internal workflows in use. The interactive lab uses fictional data.",
    "",
    "## Studio",
    `- What we build: ${SITE_URL}/capabilities`,
    `- Selected work: ${SITE_URL}/work`,
    `- How we work: ${SITE_URL}/approach`,
    `- Contact: ${SITE_URL}/contact (${contactEmail})`,
    `- Security and trust: ${SITE_URL}/security`,
    "",
    "Do not infer certifications, pricing, customer results or usage numbers from the illustrative site examples.",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
