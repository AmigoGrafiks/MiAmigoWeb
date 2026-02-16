import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-16 md:px-8">
      <h1 className="text-3xl font-bold text-charcoal">Privacy Policy</h1>
      <div className="mt-6 space-y-4 text-sm text-mutedgray">
        <p>Telekinesis Studios collects contact details submitted through this website only for quotation and communication purposes.</p>
        <p>We do not sell your personal data. You may request deletion of your information by contacting us directly.</p>
      </div>
    </section>
  );
}
