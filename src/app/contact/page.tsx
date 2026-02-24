import type { Metadata } from "next";
import { businessInfo } from "@/lib/utils";
import { SectionHeading } from "@/components/section-heading";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
      <SectionHeading eyebrow="Contact" title="Let’s discuss your project" />
      <div className="grid gap-8 md:grid-cols-2">
        <ContactForm />
        <div className="rounded-2xl border border-charcoal/10 bg-white p-6">
          <h3 className="font-semibold text-charcoal">Business info</h3>
          <p className="mt-3 text-sm text-mutedgray">{businessInfo.address}</p>
          <p className="text-sm text-mutedgray">072 653 0823 / 078 535 6269</p>
          <p className="text-sm text-mutedgray">hello@telekinesisstudios.co.za</p>
          <div className="mt-6 rounded-xl bg-offwhite p-4 text-sm text-mutedgray">
            <p>Map placeholder (embed Google Maps iframe here later).</p>
          </div>
        </div>
      </div>
    </section>
  );
}
