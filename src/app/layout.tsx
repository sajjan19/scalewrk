import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Schibsted_Grotesk } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBookBar } from "@/components/MobileBookBar";
import { ScrollReveal } from "@/components/ScrollReveal";
import { TvButtons } from "@/components/TvButtons";
import { site } from "@/content/site";
import "./globals.css";

// Schibsted Grotesk: a sturdy newspaper grotesque for headings and text.
// IBM Plex Mono: only for the hero terminal and the "// section" labels.
const bodyFont = Schibsted_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
});

const codeFont = IBM_Plex_Mono({
  variable: "--font-code",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Scalewrk | Startup Tech Recruiter for Growing Companies",
    template: "%s | Scalewrk",
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1433",
  colorScheme: "dark",
};

// Structured data so search engines understand who we are
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "EmploymentAgency",
  name: site.name,
  legalName: site.legalName,
  foundingDate: String(site.founded),
  url: site.url,
  email: site.email,
  logo: `${site.url}/icon.svg`,
  description: site.description,
  areaServed: [
    { "@type": "Country", name: "United States" },
    { "@type": "Country", name: "Canada" },
  ],
  knowsAbout: [
    "Technical recruiting",
    "AI engineer recruiting",
    "Machine learning engineer recruiting",
    "Software engineer recruiting",
    "Startup sales recruiting",
    "Account executive recruiting",
    "Startup hiring",
  ],
  founder: [
    { "@type": "Person", name: "Punit Singh" },
    { "@type": "Person", name: "Mandeep Sajjan" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-scroll-behavior: the site scrolls smoothly (globals.css), so Next.js turns that off for a moment
    // when you change page. Without it, a new page could open part-way down instead of at the very top.
    <html lang="en-US" data-scroll-behavior="smooth" className={`${bodyFont.variable} ${codeFont.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:shadow"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="theme-light flex-1">
          {children}
        </main>
        <Footer />
        <MobileBookBar />
        <ScrollReveal />
        <TvButtons />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
