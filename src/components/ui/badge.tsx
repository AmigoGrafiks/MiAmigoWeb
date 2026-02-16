import { cn } from "@/lib/utils";

export function Badge({ className, children }: { className?: string; children: React.ReactNode }) {
  return <span className={cn("inline-flex rounded-full border border-emerald/20 bg-emerald/10 px-3 py-1 text-xs font-medium text-emerald", className)}>{children}</span>;
}
