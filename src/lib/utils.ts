import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const WHATSAPP_MAIN = "27726530823";

export function createWhatsAppLink(service = "your service") {
  const msg = `Hi Telekinesis Studios, I'm interested in ${service}. Quantity: __ Size: __ Deadline: __ Location: __. Please send a quote.`;
  return `https://wa.me/${WHATSAPP_MAIN}?text=${encodeURIComponent(msg)}`;
}

export const businessInfo = {
  name: "Telekinesis Studios",
  tagline: "Branding & Marketing",
  supportLine: "Quick & Easy Printing Solutions",
  address: "430 Daffordil, Cassim Park, Ermelo",
  phones: ["072 653 0823", "078 535 6269"],
  email: "hello@telekinesisstudios.co.za"
};
