import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createWhatsAppLink } from "@/lib/utils";

export function CTAButton({ service, className }: { service?: string; className?: string }) {
  return (
    <Link href={createWhatsAppLink(service ?? "your service")} target="_blank" aria-label="Request a quote on WhatsApp">
      <Button className={className}>
        <MessageCircle className="mr-2 size-4" /> Request a Quote
      </Button>
    </Link>
  );
}
