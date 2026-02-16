import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { businessInfo } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://telekinesisstudios.co.za"),
  title: {
    default: "Telekinesis Studios | Branding & Marketing",
    template: "%s | Telekinesis Studios"
  },
  description: "Professional branding, design, printing, and marketing services in Ermelo.",
  openGraph: {
    title: "Telekinesis Studios",
    description: "Quick & Easy Printing Solutions",
    images: ["/og/telekinesis-og.svg", "/brand/telekinesis-logo.svg"],
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: businessInfo.name,
    address: businessInfo.address,
    telephone: businessInfo.phones,
    description: `${businessInfo.tagline} | ${businessInfo.supportLine}`
  };

  return (
    <html lang="en">
      <body className={inter.className}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
