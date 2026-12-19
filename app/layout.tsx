import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument-sans",
});


const siteUrl = "https://umairjamil.vercel.app";
const description =
  "Umair Jamil is a software engineer building AI products from idea to launch: mobile apps, backends and AI features end to end.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Umair Jamil — Software Engineer & Founder",
    template: "%s | Umair Jamil",
  },
  description,
  applicationName: "Umair Jamil",
  authors: [{ name: "Umair Jamil", url: siteUrl }],
  creator: "Umair Jamil",
  keywords: [
    "Umair Jamil",
    "software engineer",
    "AI products",
    "mobile app developer",
    "Flutter",
    "React Native",
    "Next.js",
    "LLM integration",
    "backend engineer",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: siteUrl,
    siteName: "Umair Jamil",
    title: "Umair Jamil — Software Engineer & Founder",
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Umair Jamil — Software Engineer & Founder",
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Umair Jamil",
      inLanguage: "en",
      publisher: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profilepage`,
      url: siteUrl,
      name: "Umair Jamil — Software Engineer & Founder",
      inLanguage: "en",
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#person` },
      mainEntity: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Umair Jamil",
      alternateName: "Umair",
      url: siteUrl,
      image: `${siteUrl}/opengraph-image`,
      mainEntityOfPage: { "@id": `${siteUrl}/#profilepage` },
      jobTitle: "Software Engineer",
      description,
      knowsAbout: [
        "AI products",
        "Large language models",
        "Mobile app development",
        "Flutter",
        "React Native",
        "Node.js",
        "Django",
        "PostgreSQL",
        "Next.js",
      ],
      worksFor: { "@type": "Organization", name: "Invogue Solutions", url: "https://invoguesolutions.com/" },
      sameAs: [
        "https://web.facebook.com/iumairjamil/",
        "https://www.linkedin.com/in/umairjameel/",
        "https://x.com/iumairjameel",
        "https://www.instagram.com/iumairjamil/",
      ],
    },
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={instrumentSans.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
