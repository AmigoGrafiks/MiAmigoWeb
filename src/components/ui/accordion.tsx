"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function SimpleAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <div key={item.q} className="rounded-2xl border border-charcoal/10 bg-white p-4">
          <button className="flex w-full items-center justify-between text-left" onClick={() => setOpen(open === idx ? null : idx)}>
            <span className="font-semibold text-charcoal">{item.q}</span>
            <ChevronDown className={cn("size-4 transition-transform", open === idx && "rotate-180")} />
          </button>
          {open === idx && <p className="mt-3 text-sm text-mutedgray">{item.a}</p>}
        </div>
      ))}
    </div>
  );
}
