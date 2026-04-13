import { SavingsJar, formatCurrency } from "@/lib/storage";
import { useLanguage } from "@/lib/LanguageContext";

interface SavingsJarCardProps {
  jar: SavingsJar;
}

export function SavingsJarCard({ jar }: SavingsJarCardProps) {
  const { t } = useLanguage();
  const percent = jar.goal > 0 ? Math.min((jar.current / jar.goal) * 100, 100) : 0;
  const remaining = Math.max(jar.goal - jar.current, 0);

  const getJarFill = () => {
    if (percent >= 100) return "🏆";
    if (percent >= 75) return "🫙";
    if (percent >= 50) return "💰";
    if (percent >= 25) return "💵";
    return "🪙";
  };

  return (
    <div
      data-testid="savings-jar-card"
      className="bg-card rounded-2xl border border-card-border shadow-sm p-4"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-0.5">
            {t.savingsJar}
          </div>
          <div className="font-semibold text-sm">{jar.name}</div>
        </div>
        <span className="text-3xl">{getJarFill()}</span>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-baseline">
          <span
            data-testid="savings-current"
            className="text-xl font-bold text-primary"
          >
            {formatCurrency(jar.current)}
          </span>
          <span className="text-sm text-muted-foreground">
            {t.ofAmount(formatCurrency(jar.goal))}
          </span>
        </div>

        <div className="h-3 bg-muted rounded-full overflow-hidden">
          <div
            data-testid="savings-progress-bar"
            className="h-full rounded-full transition-all duration-700"
            style={{
              width: `${percent}%`,
              background:
                percent >= 100
                  ? "linear-gradient(90deg, #10b981, #34d399)"
                  : "linear-gradient(90deg, hsl(var(--primary)), hsl(var(--primary) / 0.7))",
            }}
          />
        </div>

        <div className="flex justify-between text-xs text-muted-foreground">
          <span>{t.percentSaved(Math.round(percent))}</span>
          {remaining > 0 && (
            <span>{t.toGo(formatCurrency(remaining))}</span>
          )}
          {remaining === 0 && jar.goal > 0 && (
            <span className="text-emerald-500 font-medium">{t.goalReachedShort}</span>
          )}
        </div>
      </div>
    </div>
  );
}
