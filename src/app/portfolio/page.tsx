import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { PortfolioGallery } from "@/components/portfolio-gallery";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Filter and browse Telekinesis Studios portfolio projects."
};

export default function PortfolioPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
      <SectionHeading eyebrow="Portfolio" title="Project gallery" description="Use filters and search to find relevant work quickly." />
      <PortfolioGallery />
    </section>
  );
}
