import * as React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, ...props }, ref) => (
  <textarea
    className={cn(
      "flex min-h-28 w-full rounded-xl border border-charcoal/15 bg-white px-4 py-3 text-sm text-charcoal placeholder:text-mutedgray focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald",
      className
    )}
    ref={ref}
    {...props}
  />
));
Textarea.displayName = "Textarea";
