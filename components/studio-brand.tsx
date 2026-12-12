import Link from "next/link";
export const studioNav = [
  { href: "/capabilities", label: "Capabilities" },
  { href: "/work", label: "Work" },
  { href: "/approach", label: "Approach" },
  { href: "/about", label: "Studio" },
  { href: "/contact", label: "Contact" },
];
export function BrandMark({ className }: { className?: string }) {
  return <svg viewBox="0 0 56 56" className={className} aria-hidden="true" fill="none">
    <path d="M4 10h12l12 21-6 10L4 10Z" fill="#b9b2ff"/>
    <path d="M20 42 38 10h13L32 44l-4 3-8-5Z" fill="#83ebff"/>
    <path d="m35 38 7-11 10 16H38l-3-5Z" fill="#7567ff"/>
  </svg>;
}
export function StudioBrand() {
  return <Link href="/" className="studio-brand" aria-label="Vorexa home"><BrandMark /><span>VOREXA</span></Link>;
}
export function StudioArrow() {
  return <svg aria-hidden="true" className="studio-arrow" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M4 4h8v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}
