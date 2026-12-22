import type { ReactNode } from "react";
import Shell from "@/components/launch/shell";
export default function Layout({ children }: { children: ReactNode }) { return <Shell route="/legal-notice"><div className="launch-utility">{children}</div></Shell>; }
