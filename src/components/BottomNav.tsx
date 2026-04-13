import { Link, useLocation } from "wouter";
import { CalendarDays, BarChart3, PiggyBank, List } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export function BottomNav() {
  const [location] = useLocation();
  const { t } = useLanguage();

  const navItems = [
    { href: "/", icon: CalendarDays, label: t.navCalendar },
    { href: "/transactions", icon: List, label: t.navAll },
    { href: "/insights", icon: BarChart3, label: t.navInsights },
    { href: "/savings", icon: PiggyBank, label: t.navSavings },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-card-border safe-bottom">
      <div className="flex max-w-md mx-auto">
        {navItems.map(({ href, icon: Icon, label }) => {
          const isActive =
            href === "/" ? location === "/" : location.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              data-testid={`nav-${href === "/" ? "calendar" : href.slice(1)}`}
              className={`flex-1 flex flex-col items-center gap-1 py-3 text-xs font-medium transition-colors ${
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon size={20} strokeWidth={isActive ? 2.5 : 1.75} />
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
