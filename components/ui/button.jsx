"use client";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-accent text-bg hover:bg-accent-glow shadow-[0_0_0_1px_rgba(255,107,0,0.4)]",
  ghost:
    "bg-transparent text-ink border border-border hover:border-accent hover:text-accent",
};

export function Button({ className, variant = "primary", children, ...props }) {
  return (
    <button
      className={cn(
        "focus-ring inline-flex items-center gap-2 rounded-md px-5 py-2.5 font-mono text-sm font-medium transition-all duration-200",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
