import { Badge } from "@/components/ui/badge";

export function SectionHeading({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return (
    <div className="mb-8 space-y-3">
      {eyebrow ? <Badge>{eyebrow}</Badge> : null}
      <h2 className="text-3xl font-bold tracking-tight text-charcoal md:text-4xl">{title}</h2>
      {description ? <p className="max-w-2xl text-mutedgray">{description}</p> : null}
    </div>
  );
}
