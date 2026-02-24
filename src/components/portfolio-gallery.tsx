"use client";

import { useMemo, useState } from "react";
import { CategoryChips } from "@/components/category-chips";
import { LightboxModal } from "@/components/lightbox-modal";
import { PortfolioCard } from "@/components/portfolio-card";
import { SearchInput } from "@/components/search-input";
import { portfolioCategories, portfolioItems } from "@/data/portfolio";

export function PortfolioGallery() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [imageIndex, setImageIndex] = useState(0);

  const filtered = useMemo(
    () =>
      portfolioItems.filter((item) => {
        const categoryMatch = category === "All" || item.category === category;
        const q = search.toLowerCase();
        const text = `${item.title} ${item.description} ${item.tags.join(" ")}`.toLowerCase();
        return categoryMatch && text.includes(q);
      }),
    [category, search]
  );

  const activeItem = activeIndex === null ? null : filtered[activeIndex];

  return (
    <>
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <CategoryChips categories={portfolioCategories} active={category} onChange={setCategory} />
        <SearchInput value={search} onChange={setSearch} />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {filtered.map((item, idx) => (
          <PortfolioCard key={`${item.title}-${idx}`} item={item} onOpen={() => { setActiveIndex(idx); setImageIndex(0); }} />
        ))}
      </div>
      <LightboxModal
        item={activeItem}
        imageIndex={imageIndex}
        onClose={() => setActiveIndex(null)}
        onNext={() => activeItem && setImageIndex((v) => (v + 1) % activeItem.images.length)}
        onPrev={() => activeItem && setImageIndex((v) => (v - 1 + activeItem.images.length) % activeItem.images.length)}
      />
    </>
  );
}
