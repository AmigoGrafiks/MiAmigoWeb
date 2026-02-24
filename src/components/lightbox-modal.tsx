"use client";

import { useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { PortfolioItem } from "@/data/portfolio";

export function LightboxModal({
  item,
  imageIndex,
  onClose,
  onNext,
  onPrev
}: {
  item: PortfolioItem | null;
  imageIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!item) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, onClose, onNext, onPrev]);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/85 p-4" role="dialog" aria-modal="true" aria-label="Project gallery">
      <button className="absolute right-4 top-4 rounded-full bg-white p-2" onClick={onClose} aria-label="Close lightbox">
        <X className="size-4" />
      </button>
      <button className="absolute left-4 rounded-full bg-white p-2" onClick={onPrev} aria-label="Previous image">
        <ChevronLeft className="size-4" />
      </button>
      <div className="w-full max-w-4xl overflow-hidden rounded-2xl bg-white">
        <Image src={item.images[imageIndex]} alt={item.title} width={1200} height={800} className="h-[55vh] w-full object-cover" />
        <div className="p-5">
          <h3 className="text-xl font-semibold text-charcoal">{item.title}</h3>
          <p className="mt-2 text-sm text-mutedgray">{item.description}</p>
          {item.clientName ? <p className="mt-2 text-sm font-medium text-emerald">{item.clientName}</p> : null}
        </div>
      </div>
      <button className="absolute right-4 rounded-full bg-white p-2" onClick={onNext} aria-label="Next image">
        <ChevronRight className="size-4" />
      </button>
    </div>
  );
}
