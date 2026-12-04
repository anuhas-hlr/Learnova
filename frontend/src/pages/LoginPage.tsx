import { useState, type FormEvent } from "react";
import { Eye, EyeOff, Info } from "lucide-react";
import { Link } from "react-router-dom";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { Button } from "@/components/ui/Button";
import { Input, Label } from "@/components/ui/Input";
import { useLanguage } from "@/contexts/LanguageContext";

export function LoginPage() {
  const { language } = useLanguage();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { email?: string; password?: string } = {};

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
      title={language === "en" ? "Sign in to Learnova" : "Learnova වෙත පිවිසෙන්න"}
      subtitle={
        language === "en"
          ? "Access your notes, quizzes, and study planner."
          : "ඔබේ සටහන්, ප්‍රශ්නාවලි සහ අධ්‍යයන සැලසුම් වෙත පිවිසෙන්න."
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <Label htmlFor="login-email">Email</Label>
          <Input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder="student@university.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
          />
        </div>

        <div>
          <Label htmlFor="login-password">Password</Label>
          <div className="relative">
            <Input
              id="login-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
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
              Supabase authentication is scheduled for <strong>Phase 3</strong>.
              No fake session was created. You can inspect the UI shell via the
              dashboard preview below.
            </span>
          </div>
        )}

        <Button type="submit" variant="primary" className="w-full">
          Sign in
        </Button>

        <div className="pt-2 flex flex-col gap-2 text-center text-xs text-slate-400">
          <p>
            Don&apos;t have an account?{" "}
            <Link
              to="/register"
              className="text-purple-400 hover:text-purple-300 font-medium"
            >
              Create one
            </Link>
          </p>
          <Link
            to="/dashboard"
            className="text-slate-400 hover:text-slate-200 underline underline-offset-4"
          >
            Preview Dashboard UI
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
}
