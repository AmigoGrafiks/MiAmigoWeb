"use client";

import { cn } from "@/lib/utils";

export function CategoryChips({ categories, active, onChange }: { categories: string[]; active: string; onChange: (value: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {["All", ...categories].map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={cn(
            "rounded-full border px-4 py-2 text-sm transition",
            active === cat ? "border-emerald bg-emerald text-white" : "border-charcoal/15 bg-white text-charcoal hover:border-emerald/50"
          )}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
