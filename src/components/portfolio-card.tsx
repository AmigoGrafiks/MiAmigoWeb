"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PortfolioItem } from "@/data/portfolio";
import { Card } from "@/components/ui/card";

export function PortfolioCard({ item, onOpen }: { item: PortfolioItem; onOpen: () => void }) {
  return (
    <motion.button whileHover={{ y: -4 }} className="text-left" onClick={onOpen}>
      <Card className="overflow-hidden p-0">
        <Image src={item.images[0]} alt={item.title} width={600} height={400} className="h-48 w-full object-cover" />
        <div className="p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-emerald">{item.category}</p>
          <h3 className="mt-1 text-lg font-semibold text-charcoal">{item.title}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-mutedgray">{item.description}</p>
        </div>
      </Card>
    </motion.button>
  );
}
