import { AlertTriangle, CheckCircle, HeartPulse } from "lucide-react";
import { budgetItems, kpiData } from "@/data/mockData";
import { useSettingsStore } from "@/stores/useSettingsStore";

const statusConfig = {
  "on-track": { badge: "badge-positive", label: "On track", icon: CheckCircle },
  warning: { badge: "badge-warning", label: "Warning", icon: AlertTriangle },
  over: { badge: "badge-danger", label: "Over budget", icon: AlertTriangle },
};

const BudgetTracking = () => {
  const formatMoney = useSettingsStore((s) => s.formatMoney);
  const isCategoryVisible = useSettingsStore((s) => s.isCategoryVisible);

  const visibleItems = budgetItems.filter((b) => isCategoryVisible(b.category));
  const totalBudget = visibleItems.reduce((s, b) => s + b.budget, 0);
  const totalSpent = visibleItems.reduce((s, b) => s + b.spent, 0);
  const overallPct = totalBudget > 0 ? Math.round((totalSpent / totalBudget) * 100) : 0;

  return (
    <div className="finance-card animate-fade-in" style={{ animationDelay: "700ms" }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="section-title">Budget Tracking</h3>
          <p className="text-sm text-muted-foreground mt-0.5">
            {formatMoney(totalSpent)} of {formatMoney(totalBudget)} spent ({overallPct}%)
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
            kpiData.budgetHealthScore >= 70
              ? "bg-[hsl(var(--finance-positive-muted))] text-[hsl(var(--finance-positive-foreground))]"
              : kpiData.budgetHealthScore >= 50
              ? "bg-[hsl(var(--finance-warning-muted))] text-[hsl(var(--finance-warning-foreground))]"
              : "bg-[hsl(var(--finance-danger-muted))] text-[hsl(var(--finance-danger-foreground))]"
          }`}>
            <HeartPulse className="w-3 h-3" />
            {kpiData.budgetHealthScore}/100
          </span>
          <span className={overallPct > 90 ? "badge-danger" : overallPct > 75 ? "badge-warning" : "badge-positive"}>
            {overallPct > 90 ? "Over budget" : overallPct > 75 ? "Caution" : "Healthy"}
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {visibleItems.map((item) => {
          const pct = Math.min(Math.round((item.spent / item.budget) * 100), 120);
          const cfg = statusConfig[item.status];
          const StatusIcon = cfg.icon;
          return (
            <div key={item.category}>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <StatusIcon className={`w-3.5 h-3.5 ${item.status === "on-track" ? "text-finance-positive" : item.status === "warning" ? "text-finance-warning" : "text-finance-danger"}`} />
                  <span className="text-sm font-medium">{item.category}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-muted-foreground">
                    {formatMoney(item.spent)} / {formatMoney(item.budget)}
                  </span>
                  <span className={cfg.badge}>{cfg.label}</span>
                </div>
              </div>
              <div className="progress-bar">
                <div
                  className={`progress-fill animate-progress ${
                    item.status === "on-track"
                      ? "bg-finance-positive"
                      : item.status === "warning"
                      ? "bg-finance-warning"
                      : "bg-finance-danger"
                  }`}
                  style={{ width: `${Math.min(pct, 100)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 pt-4 border-t border-border">
        {totalBudget > 0 ? (
          <p className="text-xs text-muted-foreground">
            📊 Forecasted end-of-month: <span className="text-finance-warning font-medium">{formatMoney(138200)}</span> (8% over budget if trends continue)
          </p>
        ) : (
          <p className="text-xs text-muted-foreground">📊 Forecast available after budget data is added.</p>
        )}
      </div>
    </div>
  );
};

export default BudgetTracking;
