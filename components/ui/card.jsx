import { cn } from "@/lib/utils";

export function Card({ className, children, ...props }) {
  return (
    <div
      className={cn(
        "editor-frame rounded-xl bg-bg-card p-6 transition-colors duration-300 hover:border-accent/50",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
