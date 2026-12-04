import { ArrowRight, CheckCircle2, Globe2, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { BrandMark } from "@/components/common/BrandMark";
import { LanguageToggle } from "@/components/common/LanguageToggle";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { useLanguage } from "@/contexts/LanguageContext";
import { LEARNOVA_MODULES } from "@/data/modules";

const COPY = {
  en: {
    badge: "Built for School & University Students",
    heroTitle: "Turn lectures, PDFs, and videos into structured mastery.",
    heroSubtitle:
      "Learnova is your AI-powered study workspace. Upload notes or lecture recordings, generate chapter summaries, practice with quizzes and flashcards, and study in English or Sinhala.",
    ctaPrimary: "Create free account",
    ctaSecondary: "Open dashboard",
    navModules: "Modules",
    navLanguages: "Bilingual",
    signIn: "Sign in",
    getStarted: "Get started",
    modulesHeading: "Everything you need to study smarter",
    modulesSubheading:
      "Twelve focused tools designed for real coursework—without clutter.",
    bilingualTitle: "Native English & Sinhala support",
    bilingualDesc:
      "Switch seamlessly between English and Sinhala for explanations, notes, and study organization.",
    privacyTitle: "Private by design",
    privacyDesc:
      "Your uploaded PDFs, videos, and notes stay isolated to your account with row-level security.",
  },
  si: {
    badge: "පාසල් සහ විශ්වවිද්‍යාල සිසුන් සඳහා",
    heroTitle: "දේශන, PDF සහ වීඩියෝ සරල සටහන් බවට පත් කරන්න.",
    heroSubtitle:
      "Learnova යනු ඔබේ AI අධ්‍යයන අවකාශයයි. සටහන් හෝ වීඩියෝ උඩුගත කර සාරාංශ, ප්‍රශ්නාවලි සහ ෆ්ලෑෂ් කාඩ්පත් ඉංග්‍රීසි හෝ සිංහලෙන් ලබාගන්න.",
    ctaPrimary: "ගිණුමක් සාදන්න",
    ctaSecondary: "ඩෑෂ්බෝඩ් වෙත යන්න",
    navModules: "මොඩියුල",
    navLanguages: "ද්විභාෂා",
    signIn: "පිවිසෙන්න",
    getStarted: "ආරම්භ කරන්න",
    modulesHeading: "බුද්ධිමත්ව ඉගෙන ගැනීමට අවශ්‍ය සියල්ල",
    modulesSubheading:
      "පාසල් හා විශ්වවිද්‍යාල අධ්‍යයන කටයුතු සඳහා නිර්මාණය කළ පැහැදිලි මෙවලම් 12ක්.",
    bilingualTitle: "ඉංග්‍රීසි සහ සිංහල සහාය",
    bilingualDesc:
      "පැහැදිලි කිරීම්, සටහන් සහ අධ්‍යයන සැලසුම් ඉංග්‍රීසි සහ සිංහල භාෂා දෙකෙන්ම ලබාගන්න.",
    privacyTitle: "ආරක්ෂිත පෞද්ගලිකත්වය",
    privacyDesc:
      "ඔබ උඩුගත කරන ලේඛන සහ සටහන් ඔබේ ගිණුමට පමණක් ආරක්ෂිතව සීමා වේ.",
  },
} as const;

export function LandingPage() {
  const { language } = useLanguage();
  const t = COPY[language];

  return (
    <div className="min-h-screen bg-[#080b14] text-slate-100 flex flex-col">
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#080b14]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <BrandMark to="/" />

          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
            <a href="#modules" className="hover:text-white transition-colors">
              {t.navModules}
            </a>
            <a href="#standards" className="hover:text-white transition-colors">
              {t.navLanguages}
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <LanguageToggle />
            <Link to="/login">
              <Button variant="ghost" size="sm">
                {t.signIn}
              </Button>
            </Link>
            <Link to="/register">
              <Button variant="primary" size="sm">
                {t.getStarted}
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-4 pt-16 pb-14 sm:px-6 sm:pt-24 sm:pb-20">
          <div className="max-w-3xl">
            <Badge variant="purple" className="mb-5">
              {t.badge}
            </Badge>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl leading-[1.15]">
              {t.heroTitle}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              {t.heroSubtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/register">
                <Button size="lg" variant="primary">
                  {t.ctaPrimary}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button size="lg" variant="secondary">
                  {t.ctaSecondary}
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Core Modules Grid */}
        <section
          id="modules"
          className="mx-auto max-w-6xl px-4 py-12 sm:px-6 border-t border-slate-800/70"
        >
          <div className="mb-8 max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight text-white">
              {t.modulesHeading}
            </h2>
            <p className="mt-2 text-sm text-slate-400">{t.modulesSubheading}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LEARNOVA_MODULES.slice(0, 6).map((mod) => {
              const Icon = mod.icon;
              return (
                <Card
                  key={mod.id}
                  className="transition-colors hover:border-purple-500/40"
                >
                  <CardHeader className="pb-3">
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/15 text-purple-400 border border-purple-500/20">
                        <Icon className="h-5 w-5" />
                      </div>
                      <Badge variant="neutral">{mod.phase}</Badge>
                    </div>
                    <CardTitle>
                      {language === "en" ? mod.title : mod.titleSi}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {mod.shortDesc}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Bilingual & Privacy Standards */}
        <section
          id="standards"
          className="mx-auto max-w-6xl px-4 py-12 sm:px-6 border-t border-slate-800/70"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-purple-500/15 text-purple-400">
                  <Globe2 className="h-5 w-5" />
                </div>
                <CardTitle>{t.bilingualTitle}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {t.bilingualDesc}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <CardTitle>{t.privacyTitle}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {t.privacyDesc}
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-6">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-6 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-3.5 w-3.5 text-purple-400" />
            <span>Learnova — Learn Smarter. Grow Further.</span>
          </div>
          <span>English &amp; සිංහල · School &amp; University Edition</span>
        </div>
      </footer>
    </div>
  );
}
