import Image from "next/image";
import Link from "next/link";
export const studioNav = [
  { href: "/capabilities", label: "Capabilities" },
  { href: "/work", label: "Work" },
  { href: "/approach", label: "Approach" },
  { href: "/about", label: "Studio" },
  { href: "/contact", label: "Contact" },
];
export function BrandMark({ className }: { className?: string }) {
  return <Image src="/brand/studio-v.png" alt="" width={38} height={38} className={className} unoptimized />;
}
export function StudioBrand() {
  return <Link href="/" className="studio-brand" aria-label="Vorexa home"><BrandMark /><span>VOREXA</span></Link>;
}
export function StudioArrow() {
  return <svg aria-hidden="true" className="studio-arrow" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M4 4h8v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}
