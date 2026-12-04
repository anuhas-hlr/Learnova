import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "purple" | "success" | "warning" | "neutral" | "danger";
}

const variantClasses: Record<NonNullable<BadgeProps["variant"]>, string> = {
  purple: "bg-purple-500/15 text-purple-300 border-purple-500/30",
  success: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  warning: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  neutral: "bg-slate-800/80 text-slate-300 border-slate-700/80",
  danger: "bg-rose-500/15 text-rose-300 border-rose-500/30",
};

export function Badge({
  className,
  variant = "neutral",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        variantClasses[variant],
        className
      )}
      {...props}
    />
  );
}
