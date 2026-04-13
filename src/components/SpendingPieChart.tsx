import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { CATEGORY_COLORS, getCategorySpending, Transaction, formatCurrency } from "@/lib/storage";
import { useLanguage } from "@/lib/LanguageContext";

interface SpendingPieChartProps {
  transactions: Transaction[];
}

export function SpendingPieChart({ transactions }: SpendingPieChartProps) {
  const { t } = useLanguage();
  const spending = getCategorySpending(transactions);

  const data = Object.entries(spending)
    .filter(([, v]) => v > 0)
    .sort(([, a], [, b]) => b - a)
    .map(([name, value]) => ({
      name,
      displayName: t.categories[name] ?? name,
      value,
      color: CATEGORY_COLORS[name as keyof typeof CATEGORY_COLORS] || "#94a3b8",
    }));

  if (data.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground text-sm">
        {t.noExpenseData}
      </div>
    );
  }

  const total = data.reduce((sum, d) => sum + d.value, 0);

  return (
    <div className="space-y-3">
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={2}
            dataKey="value"
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} stroke="none" />
            ))}
          </Pie>
          <Tooltip
            formatter={(value: number, _name: string, props: { payload?: { displayName?: string } }) => [
              formatCurrency(value),
              props.payload?.displayName ?? _name,
            ]}
            contentStyle={{
              borderRadius: "12px",
              border: "1px solid hsl(var(--border))",
              background: "hsl(var(--card))",
              color: "hsl(var(--foreground))",
              fontSize: "12px",
            }}
          />
        </PieChart>
      </ResponsiveContainer>

      <div className="space-y-1.5">
        {data.map((d) => (
          <div key={d.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: d.color }}
              />
              <span className="text-sm text-muted-foreground">{d.displayName}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">
                {Math.round((d.value / total) * 100)}%
              </span>
              <span className="text-sm font-medium">{formatCurrency(d.value)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
