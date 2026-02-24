import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-16 md:px-8">
      <SectionHeading eyebrow="About" title="Creative precision for ambitious brands" description="Telekinesis Studios blends corporate polish with creative edge to deliver memorable branding and print execution." />
      <div className="space-y-4 text-mutedgray">
        <p>We help businesses in Ermelo and beyond build stronger visual identities through design, print, signage, and marketing support.</p>
        <p>Why choose us: strategic thinking, rapid turnaround, premium finish quality, and full-service production from brief to delivery.</p>
      </div>
    </section>
  );
}
