import { useState, type FormEvent } from "react";
import { Eye, EyeOff, Info } from "lucide-react";
import { Link } from "react-router-dom";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { Button } from "@/components/ui/Button";
import { Input, Label } from "@/components/ui/Input";
import { useLanguage } from "@/contexts/LanguageContext";

export function RegisterPage() {
  const { language } = useLanguage();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [studyLevel, setStudyLevel] = useState<"school" | "university">(
    "university"
  );
  const [preferredLang, setPreferredLang] = useState<"en" | "si">("en");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{
    fullName?: string;
    email?: string;
    password?: string;
  }>({});
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: {
      fullName?: string;
      email?: string;
      password?: string;
    } = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = "Enter your full name.";
    }
    if (!email.trim() || !email.includes("@")) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmittedNotice(true);
    }
  };

  return (
    <AuthLayout
      title={
        language === "en" ? "Create your Learnova account" : "නව ගිණුමක් සාදන්න"
      }
      subtitle={
        language === "en"
          ? "Set up your personal AI study workspace."
          : "ඔබේ AI අධ්‍යයන අවකාශය සකසන්න."
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <Label htmlFor="register-name">Full name</Label>
          <Input
            id="register-name"
            type="text"
            autoComplete="name"
            placeholder="Amaya Perera"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            error={errors.fullName}
          />
        </div>

        <div>
          <Label htmlFor="register-email">Email</Label>
          <Input
            id="register-email"
            type="email"
            autoComplete="email"
            placeholder="student@university.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label htmlFor="study-level">Study level</Label>
            <select
              id="study-level"
              value={studyLevel}
              onChange={(e) =>
                setStudyLevel(e.target.value as "school" | "university")
              }
              className="flex h-10 w-full rounded-xl border border-slate-800 bg-[#080b14] px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-500/70"
            >
              <option value="school">School Student</option>
              <option value="university">University Student</option>
            </select>
          </div>
          <div>
            <Label htmlFor="preferred-lang">Language</Label>
            <select
              id="preferred-lang"
              value={preferredLang}
              onChange={(e) => setPreferredLang(e.target.value as "en" | "si")}
              className="flex h-10 w-full rounded-xl border border-slate-800 bg-[#080b14] px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-500/70"
            >
              <option value="en">English</option>
              <option value="si">Sinhala (සිංහල)</option>
            </select>
          </div>
        </div>

        <div>
          <Label htmlFor="register-password">Password</Label>
          <div className="relative">
            <Input
              id="register-password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Minimum 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
              className="pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-200 cursor-pointer"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {submittedNotice && (
          <div className="flex items-start gap-2.5 rounded-xl border border-purple-500/30 bg-purple-500/10 p-3 text-xs text-purple-200">
            <Info className="h-4 w-4 shrink-0 text-purple-400 mt-0.5" />
            <span>
              Account registration will connect to Supabase Auth in{" "}
              <strong>Phase 3</strong>. No fake account was stored.
            </span>
          </div>
        )}

        <Button type="submit" variant="primary" className="w-full">
          Create account
        </Button>

        <p className="pt-2 text-center text-xs text-slate-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-purple-400 hover:text-purple-300 font-medium"
          >
            Sign in
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
