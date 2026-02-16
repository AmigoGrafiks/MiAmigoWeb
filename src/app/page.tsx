import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Timer, MapPin } from "lucide-react";
import { services } from "@/data/services";
import { portfolioItems, portfolioCategories } from "@/data/portfolio";
import { SectionHeading } from "@/components/section-heading";
import { CTAButton } from "@/components/cta-button";
import { ServiceCard } from "@/components/service-card";
import { PortfolioCard } from "@/components/portfolio-card";
import { SimpleAccordion } from "@/components/ui/accordion";
import { FadeInSection } from "@/components/sections/fade-in-section";

const faq = [
  { q: "How do I request a quote?", a: "Use our WhatsApp button or submit the contact form with your project details." },
  { q: "Do you offer installation?", a: "Yes, for relevant signage, window, and branding projects." },
  { q: "Can you work with existing brand assets?", a: "Absolutely. We can refine and align your current assets." },
  { q: "What file formats do you accept?", a: "PDF, AI, PSD, SVG, PNG and JPG are all accepted." },
  { q: "Do you handle rush jobs?", a: "Yes, depending on current production schedules." },
  { q: "Where are you based?", a: "430 Daffordil, Cassim Park, Ermelo." }
];

export default function HomePage() {
  return (
    <div>
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-2 md:px-8 md:py-24">
        <div className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald">Branding & Marketing</p>
          <h1 className="text-5xl font-black leading-tight text-charcoal md:text-6xl">Telekinesis Studios</h1>
          <p className="text-xl text-mutedgray">Quick & Easy Printing Solutions for modern brands ready to stand out.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/services" className="inline-flex items-center rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-white">View Services <ArrowRight className="ml-2 size-4" /></Link>
            <CTAButton />
          </div>
        </div>
        <div className="relative rounded-3xl border border-charcoal/10 bg-offwhite p-8 shadow-soft">
          <div className="absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_20%_20%,rgba(31,181,106,0.18),transparent_35%)]" />
          <div className="relative flex h-full items-center justify-center">
            <Image src="/brand/telekinesis-logo.svg" alt="Telekinesis creative collage" width={360} height={360} className="opacity-90" />
          </div>
        </div>
      </section>

      <FadeInSection>
        <section className="mx-auto max-w-7xl px-4 py-8 md:px-8">
          <div className="grid gap-4 md:grid-cols-4">
            {[
              [Timer, "Fast Turnaround"],
              [ShieldCheck, "Professional Quality"],
              [MapPin, "Local Service (Ermelo)"],
              [CheckCircle2, "Full Branding Solutions"]
            ].map(([Icon, label]) => (
              <div key={label} className="rounded-2xl border border-charcoal/10 bg-white p-5 shadow-soft">
                <Icon className="size-5 text-emerald" />
                <p className="mt-3 font-semibold text-charcoal">{label}</p>
              </div>
            ))}
          </div>
        </section>
      </FadeInSection>

      <FadeInSection>
        <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
          <SectionHeading eyebrow="Services" title="What we do best" description="End-to-end creative and production services." />
          <div className="grid gap-5 md:grid-cols-3">
            {services.slice(0, 6).map((service) => <ServiceCard key={service.slug} service={service} />)}
          </div>
        </section>
      </FadeInSection>

      <FadeInSection>
        <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
          <SectionHeading eyebrow="Portfolio" title="Recent project mockups" description="Browse selected work from our catalog." />
          <div className="mb-5 flex flex-wrap gap-2 text-xs font-medium text-mutedgray">{portfolioCategories.slice(0, 5).map((c) => <span key={c} className="rounded-full bg-offwhite px-3 py-1">{c}</span>)}</div>
          <div className="grid gap-4 md:grid-cols-4">
            {portfolioItems.slice(0, 8).map((item, idx) => <PortfolioCard key={item.title + idx} item={item} onOpen={() => undefined} />)}
          </div>
        </section>
      </FadeInSection>

      <FadeInSection>
        <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
          <SectionHeading eyebrow="Process" title="How we work" />
          <div className="grid gap-4 md:grid-cols-4">
            {["Brief", "Design", "Production", "Delivery/Install"].map((step, i) => (
              <div key={step} className="rounded-2xl border border-charcoal/10 bg-white p-5">
                <p className="text-xs font-bold tracking-wide text-emerald">STEP {i + 1}</p>
                <p className="mt-2 text-xl font-semibold text-charcoal">{step}</p>
              </div>
            ))}
          </div>
        </section>
      </FadeInSection>

      <FadeInSection>
        <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
          <SectionHeading eyebrow="Testimonials" title="What clients say" />
          <div className="grid gap-4 md:grid-cols-3">
            {["Outstanding quality and speed.", "Super easy process and excellent support.", "Our branding looks premium now."].map((quote) => (
              <div key={quote} className="rounded-2xl border border-charcoal/10 bg-white p-6 text-sm text-mutedgray">“{quote}”</div>
            ))}
          </div>
        </section>
      </FadeInSection>

      <FadeInSection>
        <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
          <SectionHeading eyebrow="FAQ" title="Common questions" />
          <SimpleAccordion items={faq} />
        </section>
      </FadeInSection>

      <section className="mx-auto my-14 max-w-7xl rounded-3xl bg-charcoal px-6 py-12 text-center md:px-8">
        <h2 className="text-3xl font-bold text-white">Ready to start your next project?</h2>
        <p className="mt-2 text-sm text-white/75">Let’s craft a quote for your requirements.</p>
        <div className="mt-6 flex justify-center">
          <CTAButton service="branding and printing" />
        </div>
      </section>
    </div>
  );
}
