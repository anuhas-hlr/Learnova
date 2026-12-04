import {
  BarChart3,
  Bell,
  BookMarked,
  Calendar,
  FileText,
  FolderKanban,
  HelpCircle,
  Layers,
  Lightbulb,
  MessageSquare,
  PenTool,
  Video,
  type LucideIcon,
} from "lucide-react";

export interface LearnovaModule {
  id: string;
  slug: string;
  path: string;
  title: string;
  titleSi: string;
  shortDesc: string;
  group: "study" | "planning" | "library";
  phase: string;
  icon: LucideIcon;
}

export const LEARNOVA_MODULES: LearnovaModule[] = [
  {
    id: "assistant",
    slug: "assistant",
    path: "/dashboard/assistant",
    title: "AI Learning Assistant",
    titleSi: "AI ඉගෙනුම් සහායක",
    shortDesc:
      "Ask questions in English or Sinhala with beginner, intermediate, and advanced explanations grounded in your study materials.",
    group: "study",
    phase: "Phase 4",
    icon: MessageSquare,
  },
  {
    id: "pdf-notes",
    slug: "pdf-notes",
    path: "/dashboard/pdf-notes",
    title: "AI PDF-to-Notes",
    titleSi: "PDF සටහන් ජනකය",
    shortDesc:
      "Upload textbooks or lecture slides to extract chapter-wise notes, key definitions, and chat directly with your documents.",
    group: "study",
    phase: "Phase 5",
    icon: FileText,
  },
  {
    id: "video-notes",
    slug: "video-notes",
    path: "/dashboard/video-notes",
    title: "AI Video-to-Notes",
    titleSi: "වීඩියෝ සටහන් ජනකය",
    shortDesc:
      "Upload lecture videos or authorized YouTube links to generate timestamped transcripts, structured notes, and clickable jumps.",
    group: "study",
    phase: "Phase 6",
    icon: Video,
  },
  {
    id: "quizzes",
    slug: "quizzes",
    path: "/dashboard/quizzes",
    title: "AI Quiz Generator",
    titleSi: "AI ප්‍රශ්නාවලි",
    shortDesc:
      "Create MCQ, true/false, and short-answer quizzes from your notes with automatic marking and detailed explanations.",
    group: "study",
    phase: "Phase 7",
    icon: HelpCircle,
  },
  {
    id: "flashcards",
    slug: "flashcards",
    path: "/dashboard/flashcards",
    title: "AI Flashcards",
    titleSi: "AI ෆ්ලෑෂ් කාඩ්පත්",
    shortDesc:
      "Generate flip-cards from any topic, organize by subject, favorite key cards, and track active recall progress.",
    group: "study",
    phase: "Phase 8",
    icon: Layers,
  },
  {
    id: "planner",
    slug: "planner",
    path: "/dashboard/planner",
    title: "AI Study Planner",
    titleSi: "අධ්‍යයන සැලසුම්කරු",
    shortDesc:
      "Manage exam deadlines, build balanced study schedules, track completed sessions, and reschedule tasks easily.",
    group: "planning",
    phase: "Phase 9",
    icon: Calendar,
  },
  {
    id: "analytics",
    slug: "analytics",
    path: "/dashboard/analytics",
    title: "Learning Analytics",
    titleSi: "ඉගෙනුම් විශ්ලේෂණ",
    shortDesc:
      "Monitor study hours, quiz performance, weekly streaks, and strong vs. weak topics with clear progress charts.",
    group: "library",
    phase: "Phase 10",
    icon: BarChart3,
  },
  {
    id: "writing",
    slug: "writing",
    path: "/dashboard/writing",
    title: "AI Writing Assistant",
    titleSi: "ලිවීමේ සහායක",
    shortDesc:
      "Improve grammar, academic tone, essay structure, and vocabulary without fabricated references.",
    group: "planning",
    phase: "Phase 11",
    icon: PenTool,
  },
  {
    id: "explainer",
    slug: "explainer",
    path: "/dashboard/explainer",
    title: "Concept Explainer",
    titleSi: "සංකල්ප පැහැදිලි කරන්නා",
    shortDesc:
      "Break down difficult concepts with simple analogies, real-world examples, comparisons, and code walkthroughs.",
    group: "planning",
    phase: "Phase 11",
    icon: Lightbulb,
  },
  {
    id: "subjects",
    slug: "subjects",
    path: "/dashboard/subjects",
    title: "Subjects & Courses",
    titleSi: "විෂයයන් සහ පාඨමාලා",
    shortDesc:
      "Organize notes, videos, quizzes, and study progress cleanly by school subject or university course.",
    group: "library",
    phase: "Phase 11",
    icon: FolderKanban,
  },
  {
    id: "library",
    slug: "library",
    path: "/dashboard/library",
    title: "Knowledge Library",
    titleSi: "දැනුම් පුස්තකාලය",
    shortDesc:
      "Search, filter, and revisit all your saved summaries, notes, quizzes, and flashcards in one place.",
    group: "library",
    phase: "Phase 11",
    icon: BookMarked,
  },
  {
    id: "notifications",
    slug: "notifications",
    path: "/dashboard/notifications",
    title: "Reminders & Alerts",
    titleSi: "සිහිකැඳවීම්",
    shortDesc:
      "Stay on top of upcoming exams, scheduled study blocks, background processing updates, and weekly reports.",
    group: "library",
    phase: "Phase 11",
    icon: Bell,
  },
];
