import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { BrandMark } from "@/components/common/BrandMark";
import { LanguageToggle } from "@/components/common/LanguageToggle";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-[#080b14] text-slate-100 flex flex-col">
      <header className="flex items-center justify-between px-4 py-4 sm:px-8">
        <BrandMark to="/" />
        <div className="flex items-center gap-3">
          <LanguageToggle />
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Home
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md rounded-2xl border border-slate-800/80 bg-[#0e1322] p-6 sm:p-8 shadow-xl">
          <div className="mb-6">
            <h1 className="text-xl font-semibold tracking-tight text-white">
              {title}
            </h1>
            <p className="mt-1.5 text-sm text-slate-400">{subtitle}</p>
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
