import Navbar from "@/components/Navbar";
import type { Metadata } from "next";
import localFont from "next/font/local";
import Head from "next/head";
import "./globals.css";

const MetaHead = () => (
  <Head>
    <script src="https://analytics.ahrefs.com/analytics.js" data-key="Iqc/g8/RM2jf1G2BWYAZlw" async></script>
    <meta
      name="description"
      content="AI Engineer & Software Product Builder specializing in Python, Django, Node.js, and LLM integrations. Building scalable, intelligent systems for modern businesses."
    />
    <meta
      name="keywords"
      content="AI Engineer, Backend Developer, Python Developer, Django, Node.js, LLM, Umair Jamil, Freelance AI Developer"
    />
    <meta name="author" content="Muhammad Umair Jamil" />
    <meta
      property="og:title"
      content="Muhammad Umair Jamil | AI Engineer & Backend Developer"
    />
    <meta
      property="og:description"
      content="Building AI-driven, scalable software solutions with Python, Django, and LLMs."
    />
    <meta property="og:type" content="website" />
    <meta
      property="og:url"
      content="https://your-vercel-subdomain.vercel.app"
    />
    <meta property="og:image" content="/images/og-preview.png" />
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Muhammad Umair Jamil",
          jobTitle: "AI Engineer & Backend Developer",
          url: "https://your-vercel-subdomain.vercel.app",
          sameAs: [
            "https://github.com/umairjamil",
            "https://www.linkedin.com/in/umairjamil/",
          ],
        }),
      }}
    />
  </Head>
);

const delightFont = localFont({
  src: [
    { path: "../../public/fonts/delight-regular.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/delight-medium.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/delight-bold.woff2", weight: "700", style: "normal" },
    { path: "../../public/fonts/delight-black.woff2", weight: "900", style: "normal" },
  ],
  display: "swap",
  variable: "--font-delight",
});

export const metadata: Metadata = {
  title: "Umair Jamil - AI Engineer & Software Product Builder",
  description:
    "AI Engineer & Software Product Builder specializing in Python, Django, Node.js, and LLM integrations.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={delightFont.className}>
      <MetaHead />
      <body className="min-h-screen bg-white flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
