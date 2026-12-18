import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Effects from "@/components/Effects";
import { SHOW_TODOS, SITE } from "@/lib/site";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", weight: ["400", "500", "600", "700"] });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", weight: ["400", "500"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `Excelia Studio — ${SITE.niche} | Ridwan`, template: "%s | Excelia Studio" },
  description:
    "Excelia Studio is the one-designer studio of Ridwan: websites, UI/UX and brand for founders, and a hands-on designer for teams.",
  openGraph: {
    siteName: SITE.name,
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

// Tells browsers the site has its own dark theme, so they don't darken it automatically.
export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0e11" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className={[SITE.announcement && "has-bar", !SHOW_TODOS && "hide-todos"].filter(Boolean).join(" ") || undefined}>
        <script
          type="application/ld+json"
          // Structured data so Google understands who you are and what you offer
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: SITE.name,
              url: SITE.url,
              email: SITE.email,
              description: SITE.niche,
              logo: `${SITE.url}/images/excelia-logo-light.svg`,
              founder: { "@type": "Person", name: SITE.owner, jobTitle: "Website & Product Designer" },
              areaServed: "Worldwide",
              knowsAbout: ["Website design", "UI/UX design", "Product design", "Brand identity", "Webflow", "Framer"],
              sameAs: [SITE.linkedin, SITE.instagram, SITE.x].filter((u) => u.startsWith("http")),
            }),
          }}
        />
        <Nav />
        <main>{children}</main>
        <Footer />
        <Effects />
      </body>
    </html>
  );
}
