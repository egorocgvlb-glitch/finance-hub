import { useLanguage } from "@/lib/LanguageContext";
import { LANGUAGES, Language } from "@/lib/i18n";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Globe } from "lucide-react";

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();
  const current = LANGUAGES.find((l) => l.code === language);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          data-testid="btn-language-switcher"
          className="flex items-center gap-1.5 p-2 rounded-xl hover:bg-muted transition-colors text-muted-foreground"
          aria-label={t.changeLanguageLabel}
        >
          <Globe size={17} />
          <span className="text-sm font-medium leading-none">{current?.flag}</span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        {LANGUAGES.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            data-testid={`lang-option-${lang.code}`}
            onClick={() => setLanguage(lang.code as Language)}
            className={`flex items-center gap-2.5 cursor-pointer ${
              language === lang.code ? "font-semibold text-primary" : ""
            }`}
          >
            <span className="text-base">{lang.flag}</span>
            <span className="text-sm">{lang.label}</span>
            {language === lang.code && (
              <span className="ml-auto text-primary text-xs">✓</span>
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
