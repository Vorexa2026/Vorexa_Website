import Link from "next/link";
import { StudioArrow, StudioBrand, studioNav } from "@/components/studio-brand";

export default function Header() {
  return (
    <header className="studio-header">
      <div className="studio-wrap studio-header-inner">
        <StudioBrand />
        <nav aria-label="Primary" className="studio-nav">
          {studioNav.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
        <Link className="studio-workspace" href="/login">Workspace sign-in <StudioArrow /></Link>
        <details className="studio-mobile">
          <summary>Menu <span aria-hidden="true">+</span></summary>
          <nav aria-label="Mobile navigation">
            {studioNav.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
            <a href="/login">Workspace sign-in <StudioArrow /></a>
          </nav>
        </details>
      </div>
    </header>
  );
}
