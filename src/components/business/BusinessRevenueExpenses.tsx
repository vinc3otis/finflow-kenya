import { TrendingUp, TrendingDown, Flame } from "lucide-react";
import { revenueByMonth, expenseCategories, getAvgDailyBurn, formatKES } from "@/data/businessFinanceMockData";

const BusinessRevenueExpenses = () => {
  const revChange = revenueByMonth.lastMonth > 0
    ? ((revenueByMonth.thisMonth - revenueByMonth.lastMonth) / revenueByMonth.lastMonth * 100).toFixed(1)
    : "0";
  const isUp = Number(revChange) >= 0;
  const dailyAvg = Math.round(revenueByMonth.thisMonth / 25); // ~25 business days
  const monthlyBurn = getAvgDailyBurn() * 30;
  const maxExpense = expenseCategories[0]?.amount || 1;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
      {/* Revenue snapshot */}
      <div className="finance-card animate-fade-in" style={{ animationDelay: "700ms" }}>
        <h3 className="section-title mb-4">Revenue Snapshot</h3>
        <div className="space-y-4">
          <div>
            <span className="text-xs text-muted-foreground uppercase tracking-wider">This Month</span>
            <div className="kpi-value mt-1">{formatKES(revenueByMonth.thisMonth)}</div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              {isUp ? (
                <TrendingUp className="w-4 h-4 text-[hsl(var(--finance-positive))]" />
              ) : (
                <TrendingDown className="w-4 h-4 text-[hsl(var(--finance-danger))]" />
              )}
              <span className={`text-sm font-medium ${isUp ? "trend-up" : "trend-down"}`}>
                {isUp ? "+" : ""}{revChange}% vs last month
              </span>
            </div>
          </div>
          <div className="border-t border-border pt-3">
            <span className="text-xs text-muted-foreground">Daily Average</span>
            <p className="text-sm font-semibold font-mono mt-0.5">{formatKES(dailyAvg)}</p>
          </div>
        </div>
      </div>

      {/* Expenses + Burn */}
      <div className="finance-card animate-fade-in" style={{ animationDelay: "800ms" }}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="section-title">Top Expenses</h3>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Flame className="w-3.5 h-3.5 text-[hsl(var(--finance-warning))]" />
            Burn: {formatKES(monthlyBurn)}/mo
          </div>
        </div>
        <div className="space-y-3">
          {expenseCategories.map((cat) => (
            <div key={cat.name}>
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-foreground">{cat.name}</span>
                <span className="font-mono text-muted-foreground">{formatKES(cat.amount)}</span>
              </div>
              <div className="progress-bar">
                <div
                  className="progress-fill bg-primary animate-progress"
                  style={{ width: `${(cat.amount / maxExpense) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BusinessRevenueExpenses;
