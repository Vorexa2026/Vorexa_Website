import type { ReactNode } from "react";
import Shell from "@/components/launch/shell";
export default function Layout({ children }: { children: ReactNode }) { return <Shell route="/terms"><div className="launch-utility">{children}</div></Shell>; }
