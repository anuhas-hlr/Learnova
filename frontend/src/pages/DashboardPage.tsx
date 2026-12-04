import {
  ArrowRight,
  BookOpen,
  FileText,
  FolderPlus,
  MessageSquare,
  Video,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { useLanguage } from "@/contexts/LanguageContext";

const QUICK_ACTIONS = [
  {
    title: "AI Learning Assistant",
    titleSi: "AI ඉගෙනුම් සහායක",
    desc: "Ask questions with beginner, intermediate, or advanced explanations.",
    to: "/dashboard/assistant",
    icon: MessageSquare,
    phase: "Phase 4",
  },
  {
    title: "PDF-to-Notes",
    titleSi: "PDF සටහන් ජනකය",
    desc: "Extract chapter summaries and key concepts from study PDFs.",
    to: "/dashboard/pdf-notes",
    icon: FileText,
    phase: "Phase 5",
  },
  {
    title: "Video-to-Notes",
    titleSi: "වීඩියෝ සටහන් ජනකය",
    desc: "Transcribe lecture videos with timestamps and structured notes.",
    to: "/dashboard/video-notes",
    icon: Video,
    phase: "Phase 6",
  },
];

export function DashboardPage() {
  const { language } = useLanguage();

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <section className="rounded-2xl border border-purple-500/20 bg-[#0e1322] p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <Badge variant="purple" className="mb-2.5">
              Phase 2 · UI Foundation
            </Badge>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
              {language === "en"
                ? "Welcome to your Learnova workspace"
                : "ඔබේ Learnova අධ්‍යයන අවකාශයට සාදරයෙන් පිළිගනිමු"}
            </h2>
            <p className="mt-1.5 text-sm text-slate-400 max-w-2xl">
              {language === "en"
                ? "Authentication and database persistence will be connected in Phase 3. All workspace stats below reflect your real empty state."
                : "පරිශීලක ගිණුම් සහ දත්ත ගබඩාව Phase 3 හිදී සම්බන්ධ කෙරේ."}
            </p>
          </div>
          <Link to="/register" className="shrink-0">
            <Button variant="primary" size="md">
              Set up account (Phase 3)
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Real Empty Metrics */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Subjects", value: "0", note: "No subjects created yet" },
          { label: "Saved Notes", value: "0", note: "Upload a PDF or video" },
          { label: "Quizzes Taken", value: "0", note: "No attempts recorded" },
          { label: "Study Hours", value: "0h", note: "No sessions logged" },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="pb-2">
              <CardDescription>{stat.label}</CardDescription>
              <CardTitle className="text-2xl font-bold">{stat.value}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-slate-500">{stat.note}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* Quick Actions */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-white">
            {language === "en" ? "Explore Study Modules" : "අධ්‍යයන මොඩියුල"}
          </h3>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {QUICK_ACTIONS.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.to} to={item.to} className="group block">
                <Card className="h-full transition-colors group-hover:border-purple-500/40">
                  <CardHeader>
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/15 text-purple-400 border border-purple-500/20">
                        <Icon className="h-5 w-5" />
                      </div>
                      <Badge variant="neutral">{item.phase}</Badge>
                    </div>
                    <CardTitle className="group-hover:text-purple-300 transition-colors">
                      {language === "en" ? item.title : item.titleSi}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Realistic Empty States for Activity & Library */}
      <section className="grid gap-6 lg:grid-cols-2">
        <EmptyState
          icon={BookOpen}
          title="No learning materials yet"
          description="Once PDF-to-Notes (Phase 5) and Video-to-Notes (Phase 6) are connected, your uploaded documents, transcripts, and summaries will appear here."
          action={
            <Link to="/dashboard/pdf-notes">
              <Button variant="secondary" size="sm">
                View PDF-to-Notes module
              </Button>
            </Link>
          }
        />

        <EmptyState
          icon={FolderPlus}
          title="No study schedule configured"
          description="Your upcoming exam deadlines and planned study blocks will appear here once Subjects and Study Planner are connected."
          action={
            <Link to="/dashboard/planner">
              <Button variant="secondary" size="sm">
                View Study Planner module
              </Button>
            </Link>
          }
        />
      </section>
    </div>
  );
}
