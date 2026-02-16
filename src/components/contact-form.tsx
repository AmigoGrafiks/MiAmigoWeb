"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "", message: "" });
  const [status, setStatus] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.phone || !form.message) {
      setStatus("Please complete name, phone, and message.");
      return;
    }
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    setStatus(res.ok ? "Thanks! We will contact you shortly." : "Something went wrong.");
    if (res.ok) setForm({ name: "", phone: "", email: "", service: "", message: "" });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-charcoal/10 bg-white p-6">
      <Input placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
      <Input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
      <Input placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <Input placeholder="Service of interest" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} />
      <Textarea placeholder="Tell us about your project" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
      <Button type="submit">Send Message</Button>
      {status ? <p className="text-sm text-mutedgray">{status}</p> : null}
    </form>
  );
}
