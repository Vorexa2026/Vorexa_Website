export function LegalPage({ title, lastUpdated, intro, children }: {title:string;lastUpdated:string;intro?:React.ReactNode;children:React.ReactNode}) {
  return <div className="studio-surface"><div className="studio-wrap studio-screen"><article className="vx-legal">
    <p className="studio-kicker">VOREXA / POLICIES</p><h1>{title}</h1><p className="vx-updated">Last updated: {lastUpdated}</p>
    {intro && <div className="vx-legal-intro">{intro}</div>}
    {children}
  </article></div></div>;
}
export function LegalSection({heading,children}:{heading:string;children:React.ReactNode}) {
  return <section className="vx-legal-section"><h2>{heading}</h2><div>{children}</div></section>;
}
export const legalLinkClass = "vx-legal-link";
