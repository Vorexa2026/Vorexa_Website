import Link from "next/link";
import { StudioBrand, studioNav } from "@/components/studio-brand";

export default function Header() {
  return (
    <header className="studio-header">
      <div className="studio-wrap studio-header-inner">
        <StudioBrand />
        <nav aria-label="Primary" className="studio-nav">
          {studioNav.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
        <details className="studio-mobile">
          <summary>Menu <span aria-hidden="true">+</span></summary>
          <nav aria-label="Mobile navigation">
            {studioNav.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
          </nav>
        </details>
      </div>
    </header>
  );
}
