import { Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  to?: string;
  compact?: boolean;
  className?: string;
}

export function BrandMark({
  to = "/",
  compact = false,
  className,
}: BrandMarkProps) {
  return (
    <Link
      to={to}
      className={cn("inline-flex items-center gap-2.5 group", className)}
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-600/20 border border-purple-500/30 text-purple-400 transition-colors group-hover:bg-purple-600/30">
        <Sparkles className="h-4.5 w-4.5" />
      </div>
      {!compact && (
        <div className="leading-tight">
          <span className="block text-base font-semibold tracking-tight text-white">
            Learnova
          </span>
          <span className="block text-[11px] text-slate-400">
            Learn Smarter. Grow Further.
          </span>
        </div>
      )}
    </Link>
  );
}
