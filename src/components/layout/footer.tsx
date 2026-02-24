import Link from "next/link";
import { businessInfo } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-charcoal/10 bg-offwhite">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-4 md:px-8">
        <div>
          <h3 className="text-lg font-semibold text-charcoal">Telekinesis Studios</h3>
          <p className="mt-2 text-sm text-mutedgray">Branding & Marketing</p>
          <p className="text-sm text-mutedgray">Quick & Easy Printing Solutions</p>
        </div>
        <div>
          <h4 className="font-semibold text-charcoal">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm text-mutedgray">
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/portfolio">Portfolio</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/privacy">Privacy</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-charcoal">Top Services</h4>
          <ul className="mt-3 space-y-2 text-sm text-mutedgray">
            <li>Graphic Design</li>
            <li>Branding</li>
            <li>Signage</li>
            <li>Digital Marketing</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-charcoal">Contact</h4>
          <p className="mt-3 text-sm text-mutedgray">{businessInfo.address}</p>
          <p className="text-sm text-mutedgray">072 653 0823 / 078 535 6269</p>
          <p className="text-sm text-mutedgray">Social: Facebook • Instagram • LinkedIn</p>
        </div>
      </div>
      <div className="border-t border-charcoal/10 py-4 text-center text-xs text-mutedgray">
        © {new Date().getFullYear()} Telekinesis Studios. All rights reserved.
      </div>
    </footer>
  );
}
