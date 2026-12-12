import Link from "next/link";

export const studioNav = [
  { href: "/capabilities", label: "What we build" },
  { href: "/work", label: "Selected work" },
  { href: "/approach", label: "How we work" },
  { href: "/contact", label: "Contact" },
];

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" fill="none">
      <path d="M3 9h10L26 32l-5 8L3 9Z" fill="currentColor" />
      <path d="M21 40 38 9h8L29 40h-8Z" fill="currentColor" />
      <path d="m29 19 6-10h-9l-2 3 5 7Z" fill="var(--mark-accent,#769252)" />
    </svg>
  );
}

export function StudioBrand() {
  return <Link href="/" className="studio-brand" aria-label="Vorexa home"><BrandMark /><span>VOREXA<span className="studio-brand-dot">.</span></span></Link>;
}

export function StudioArrow() {
  return <svg aria-hidden="true" className="studio-arrow" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M4 4h8v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}
