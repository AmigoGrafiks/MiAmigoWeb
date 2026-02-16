"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Service } from "@/data/services";
import { Card } from "@/components/ui/card";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.2 }}>
      <Card className="h-full p-6">
        <h3 className="text-xl font-semibold text-charcoal">{service.name}</h3>
        <p className="mt-2 text-sm text-mutedgray">{service.shortDescription}</p>
        <Link className="mt-6 inline-flex items-center text-sm font-semibold text-emerald" href={`/services/${service.slug}`}>
          View details <ArrowRight className="ml-2 size-4" />
        </Link>
      </Card>
    </motion.div>
  );
}
