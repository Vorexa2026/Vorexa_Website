import type { ReactNode } from "react";
import Script from "next/script";
import { footer } from "./content";

const nav = [
  ["/capabilities", "Capabilities"], ["/work", "Work"], ["/approach", "Approach"],
  ["/about", "Studio"], ["/contact", "Contact"],
] as const;

export default function Shell({ route, children }: { route?: string; children: ReactNode }) {
  const links = nav.map(([path, title]) => (
    <a key={path} href={path} aria-current={route === path ? "page" : undefined}>{title}</a>
  ));
  return <div className="vx-launch">
    <a className="skip" href="#main">Skip to content</a>
    <header><div className="wrap mast">
      <a className="brand" href="/" aria-label="Vorexa home"><span className="launch-brand-mark" aria-hidden="true" />VOREXA</a>
      <nav className="wide-nav" aria-label="Primary">{links}</nav>
      <details className="compact"><summary>Menu</summary><nav aria-label="Primary mobile">{links}</nav></details>
    </div></header>
    <main id="main" tabIndex={-1}>{children}</main>
    <footer className="foot" dangerouslySetInnerHTML={{ __html: footer }} />
    <Script src="/launch-media/site.js" strategy="afterInteractive" />
  </div>;
}
