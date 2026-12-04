import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  LogIn,
  Menu,
  X,
} from "lucide-react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { BrandMark } from "@/components/common/BrandMark";
import { LanguageToggle } from "@/components/common/LanguageToggle";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/contexts/LanguageContext";
import { LEARNOVA_MODULES, type LearnovaModule } from "@/data/modules";
import { fetchHealth } from "@/lib/api";
import { cn } from "@/lib/utils";

const GROUP_LABELS: Record<LearnovaModule["group"], { en: string; si: string }> = {
  study: { en: "Study Tools", si: "අධ්‍යයන මෙවලම්" },
  planning: { en: "Planning & Writing", si: "සැලසුම් සහ ලිවීම" },
  library: { en: "Library & Insights", si: "පුස්තකාලය සහ විශ්ලේෂණ" },
};

export function DashboardLayout() {
  const { language } = useLanguage();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [apiOnline, setApiOnline] = useState<boolean | null>(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    let active = true;
    fetchHealth()
      .then(() => {
        if (active) setApiOnline(true);
      })
      .catch(() => {
        if (active) setApiOnline(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const currentModule = LEARNOVA_MODULES.find(
    (m) => m.path === location.pathname
  );
  const pageTitle = currentModule
    ? language === "en"
      ? currentModule.title
      : currentModule.titleSi
    : language === "en"
      ? "Dashboard"
      : "ඩෑෂ්බෝඩ්";

  const renderNavLinks = () => (
    <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
      <div>
        <NavLink
          to="/dashboard"
          end
          className={({ isActive }) =>
            cn(
              "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
              isActive
                ? "bg-purple-600/20 text-purple-200 border border-purple-500/30"
                : "text-slate-300 hover:bg-slate-800/60 hover:text-white border border-transparent"
            )
          }
        >
          <LayoutDashboard className="h-4 w-4 shrink-0 text-purple-400" />
          <span>{language === "en" ? "Overview" : "සාරාංශය"}</span>
        </NavLink>
      </div>

      {(["study", "planning", "library"] as const).map((group) => {
        const items = LEARNOVA_MODULES.filter((m) => m.group === group);
        return (
          <div key={group} className="space-y-1">
            <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              {GROUP_LABELS[group][language]}
            </p>
            {items.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.id}
                  to={item.path}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-purple-600/20 text-purple-200 border border-purple-500/30"
                        : "text-slate-300 hover:bg-slate-800/60 hover:text-white border border-transparent"
                    )
                  }
                >
                  <Icon className="h-4 w-4 shrink-0 text-slate-400" />
                  <span className="truncate">
                    {language === "en" ? item.title : item.titleSi}
                  </span>
                </NavLink>
              );
            })}
          </div>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#080b14] text-slate-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-slate-800/80 bg-[#0b0f1c]">
        <div className="flex h-16 items-center border-b border-slate-800/80 px-4">
          <BrandMark to="/" />
        </div>
        {renderNavLinks()}
        <div className="border-t border-slate-800/80 p-3">
          <Link to="/login">
            <Button variant="outline" size="sm" className="w-full justify-start">
              <LogIn className="h-4 w-4 text-purple-400" />
              <span>Sign in (Phase 3)</span>
            </Button>
          </Link>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 flex w-72 max-w-[85vw] flex-col bg-[#0b0f1c] border-r border-slate-800">
            <div className="flex h-16 items-center justify-between border-b border-slate-800/80 px-4">
              <BrandMark to="/" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {renderNavLinks()}
            <div className="border-t border-slate-800/80 p-3">
              <Link to="/login">
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <LogIn className="h-4 w-4 text-purple-400" />
                  <span>Sign in (Phase 3)</span>
                </Button>
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col lg:pl-64 min-w-0">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-800/80 bg-[#080b14]/85 backdrop-blur-md px-4 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden rounded-lg p-2 text-slate-300 hover:bg-slate-800 hover:text-white cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="text-base sm:text-lg font-semibold text-white truncate">
              {pageTitle}
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            {apiOnline === true && (
              <Badge variant="success" className="hidden sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                API Online
              </Badge>
            )}
            {apiOnline === false && (
              <Badge variant="neutral" className="hidden sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                API Offline
              </Badge>
            )}
            <LanguageToggle />
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
