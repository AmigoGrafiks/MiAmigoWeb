import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Browse Telekinesis Studios services and request a quote instantly."
};

export default function ServicesPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
      <SectionHeading eyebrow="Catalog" title="Services" description="Explore our complete branding, printing, and marketing solutions." />
      <div className="grid gap-5 md:grid-cols-3">
        {services.map((service) => <ServiceCard key={service.slug} service={service} />)}
      </div>
    </section>
  );
}
