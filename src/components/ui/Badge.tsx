import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium tracking-wide",
      "bg-zinc-900/50 border border-zinc-800 text-zinc-300",
      className
    )}>
      {children}
    </span>
  );
}
