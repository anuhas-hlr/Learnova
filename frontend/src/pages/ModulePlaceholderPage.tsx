import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { useLanguage } from "@/contexts/LanguageContext";
import type { LearnovaModule } from "@/data/modules";

interface ModulePlaceholderPageProps {
  module: LearnovaModule;
}

export function ModulePlaceholderPage({ module }: ModulePlaceholderPageProps) {
  const { language } = useLanguage();
  const title = language === "en" ? module.title : module.titleSi;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Badge variant="purple">{module.phase}</Badge>
          <span className="text-xs text-slate-400">
            UI shell ready · Backend integration pending
          </span>
        </div>
        <Link to="/dashboard">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" />
            Back to Overview
          </Button>
        </Link>
      </div>

      <EmptyState
        icon={module.icon}
        title={title}
        description={`${module.shortDesc} This module is scheduled for implementation in ${module.phase}.`}
        action={
          <Link to="/dashboard">
            <Button variant="secondary" size="sm">
              Return to Dashboard
            </Button>
          </Link>
        }
      />
    </div>
  );
}
