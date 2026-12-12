import Link from "next/link";
import { StudioArrow, StudioBrand, studioNav } from "@/components/studio-brand";
import { legalLinks } from "@/content/products";

export default function Footer() {
  return (
    <footer className="studio-footer">
      <div className="studio-wrap">
        <div className="studio-footer-top">
          <div><StudioBrand /><p>AI project delivery studio<br/>Cape Town, South Africa</p></div>
          <nav aria-label="Studio">{studioNav.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav>
          <nav aria-label="Company">
            <Link href="/about">About Vorexa</Link><Link href="/security">Security & trust</Link>
            <Link href="/login">Workspace sign-in <StudioArrow /></Link>
          </nav>
        </div>
        <div className="studio-footer-bottom"><span>© {new Date().getFullYear()} Vorexa</span><nav aria-label="Legal">{legalLinks.filter(item => item.href !== "/security").map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav></div>
      </div>
    </footer>
  );
}
