import { Languages } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/Button";

export function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleLanguage}
      aria-label="Toggle language between English and Sinhala"
      title="Switch between English and Sinhala"
      className="h-8 px-2.5 text-xs font-medium"
    >
      <Languages className="h-3.5 w-3.5 text-purple-400" />
      <span>{language === "en" ? "EN" : "සිංහල"}</span>
    </Button>
  );
}
