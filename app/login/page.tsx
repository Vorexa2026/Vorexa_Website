import type { Metadata } from "next";
import { products } from "@/content/products";
import { StudioIntro } from "@/components/studio";
export const metadata: Metadata = { title: "Workspace sign-in", robots: { index: false, follow: true } };
export default function Page() {
  return <div className="studio-surface"><div className="studio-wrap studio-screen">
    <StudioIntro index="WORKSPACE ACCESS" title="Open your workspace." description="For existing users. Sign in through the platform you use today." />
    <div className="studio-entry-links">{products.map(p => <a className="studio-button" key={p.slug} href={p.url}>{p.name} <span aria-hidden="true">↗</span></a>)}</div>
  </div></div>;
}
