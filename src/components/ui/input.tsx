import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, ...props }, ref) => (
  <input
    className={cn(
      "flex h-11 w-full rounded-xl border border-charcoal/15 bg-white px-4 py-2 text-sm text-charcoal placeholder:text-mutedgray focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald",
      className
    )}
    ref={ref}
    {...props}
  />
));
Input.displayName = "Input";
