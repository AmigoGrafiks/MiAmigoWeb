import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { serviceBySlug, services } from "@/data/services";
import { CTAButton } from "@/components/cta-button";
import { SectionHeading } from "@/components/section-heading";

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const service = serviceBySlug(params.slug);
  if (!service) return {};
  return { title: service.name, description: service.shortDescription };
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = serviceBySlug(params.slug);
  if (!service) notFound();

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
      <SectionHeading eyebrow="Service" title={service.name} description={service.shortDescription} />
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-6 rounded-2xl border border-charcoal/10 bg-white p-6">
          <div>
            <h3 className="font-semibold text-charcoal">What you get</h3>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-mutedgray">{service.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
          </div>
          <div>
            <h3 className="font-semibold text-charcoal">What we need from you</h3>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-mutedgray">{service.requirements.map((req) => <li key={req}>{req}</li>)}</ul>
          </div>
          <p className="text-sm"><span className="font-semibold text-charcoal">Typical turnaround:</span> <span className="text-mutedgray">{service.typicalTurnaround}</span></p>
          <div className="flex flex-wrap gap-3">
            <CTAButton service={service.name} />
            <Link href="tel:+27726530823" className="inline-flex items-center rounded-full border border-charcoal/20 px-5 py-2 text-sm font-semibold text-charcoal"><Phone className="mr-2 size-4" /> Call</Link>
            <Link href="mailto:hello@telekinesisstudios.co.za" className="inline-flex items-center rounded-full border border-charcoal/20 px-5 py-2 text-sm font-semibold text-charcoal"><Mail className="mr-2 size-4" /> Email</Link>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {service.gallery.map((src, i) => (
            <Image key={src + i} src={src} alt={`${service.name} mockup ${i + 1}`} width={320} height={220} className="h-40 w-full rounded-xl border border-charcoal/10 object-cover" />
          ))}
        </div>
      </div>
    </section>
  );
}
