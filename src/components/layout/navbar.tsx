"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { CTAButton } from "@/components/cta-button";

const links = [
  ["Home", "/"],
  ["Services", "/services"],
  ["Portfolio", "/portfolio"],
  ["About", "/about"],
  ["Contact", "/contact"]
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-charcoal/10 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8" aria-label="Main navigation">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/brand/telekinesis-logo.svg" alt="Telekinesis Studios" width={50} height={50} className="rounded-full" />
          <span className="hidden text-sm font-semibold text-charcoal sm:block">Telekinesis Studios</span>
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="text-sm font-medium text-charcoal transition hover:text-emerald">
              {label}
            </Link>
          ))}
        </div>
        <div className="hidden md:block">
          <CTAButton />
        </div>
        <button className="md:hidden" onClick={() => setOpen((p) => !p)} aria-label="Toggle mobile menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      <AnimatePresence>
        {open ? (
          <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="border-t border-charcoal/10 bg-white p-4 md:hidden">
            <div className="space-y-3">
              {links.map(([label, href]) => (
                <Link key={href} href={href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-2 text-sm font-medium text-charcoal hover:bg-offwhite">
                  {label}
                </Link>
              ))}
              <CTAButton className="w-full justify-center" />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
