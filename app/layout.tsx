import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/inter";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Header from "@/components/header";
import Footer from "@/components/footer";
import JsonLd from "@/components/json-ld";
import { SITE_URL } from "@/lib/site";
import "./globals.css";
import "./studio.css";

const title = "Vorexa | AI project delivery studio";
const description =
  "Vorexa designs and delivers AI-enabled operations for organisations managing projects, budgets, teams and multiple sites.";

// NOTE: SITE_URL (lib/site.ts) currently falls back to a placeholder domain —
// update the SITE_URL env var once the production domain is confirmed (see
// HANDOVER.md). Nothing else needs to change; metadataBase and every other
// consumer read from that one constant.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: "%s | Vorexa",
  },
  description,
  icons: {
    icon: "/brand/studio-v.png",
  },
  openGraph: {
    title,
    description,
    images: [{ url: "/brand/vorexa-social-v1.jpg", width: 1200, height: 630, alt: "Vorexa logo" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [{ url: "/brand/vorexa-social-v1.jpg", alt: "Vorexa logo" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="vx-body font-body antialiased"
      >
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                name: "Vorexa",
                url: SITE_URL,
                logo: `${SITE_URL}/brand/studio-v.png`,
              },
              {
                "@type": "WebSite",
                name: "Vorexa",
                url: SITE_URL,
              },
            ],
          }}
        />
        <a
          href="#main"
          className="absolute left-[-9999px] top-0 z-[100] bg-navy px-5 py-3 text-[14px] font-semibold text-offwhite focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
