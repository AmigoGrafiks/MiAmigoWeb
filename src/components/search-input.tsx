import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export function SearchInput({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="relative w-full md:max-w-sm">
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-mutedgray" />
      <Input aria-label="Search portfolio" className="pl-9" placeholder="Search projects..." value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}
