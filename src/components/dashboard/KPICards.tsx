import { TrendingUp, TrendingDown, Minus, Wallet, ArrowUpRight, ArrowDownRight, PiggyBank, Timer, Landmark, Info } from "lucide-react";
import { kpiData, netWorthData } from "@/data/mockData";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import SensitiveAmount from "@/components/ui/SensitiveAmount";
import { useSettingsStore } from "@/stores/useSettingsStore";

const KPICards = () => {
  const formatMoney = useSettingsStore((s) => s.formatMoney);
  const hasBaselineData = kpiData.totalBalance > 0 || kpiData.monthlyIncome > 0 || kpiData.monthlyExpenses > 0;

  const runwayMonths = kpiData.monthlyExpenses
    ? Math.round((kpiData.totalBalance / kpiData.monthlyExpenses) * 10) / 10
    : null;

  const runwayBadge = runwayMonths === null
    ? { label: "--", className: "badge-info" }
    : runwayMonths >= 6
    ? { label: "Safe", className: "badge-positive" }
    : runwayMonths >= 3
    ? { label: "Watch", className: "badge-warning" }
    : { label: "Risk", className: "badge-danger" };

  const netWorthTrendPct = netWorthData.previousNetWorth
    ? (((netWorthData.netWorth - netWorthData.previousNetWorth) / netWorthData.previousNetWorth) * 100).toFixed(1)
    : "0";

  const kpis = [
    {
      label: "Total Balance",
      value: formatMoney(kpiData.totalBalance),
      trend: hasBaselineData ? "+5.2%" : "--",
      trendDir: hasBaselineData ? ("up" as const) : ("neutral" as const),
      icon: Wallet,
      color: "finance-positive",
      sensitive: true,
    },
    {
      label: "Monthly Income",
      value: formatMoney(kpiData.monthlyIncome),
      trend: hasBaselineData ? "+2.8%" : "--",
      trendDir: hasBaselineData ? ("up" as const) : ("neutral" as const),
      icon: ArrowUpRight,
      color: "finance-positive",
      sensitive: true,
    },
    {
      label: "Monthly Expenses",
      value: formatMoney(kpiData.monthlyExpenses),
      trend: hasBaselineData ? "+7.1%" : "--",
      trendDir: hasBaselineData ? ("up" as const) : ("neutral" as const),
      icon: ArrowDownRight,
      color: "finance-warning",
    },
    {
      label: "Savings Rate",
      value: `${kpiData.savingsRate}%`,
      trend: hasBaselineData ? "-1.4%" : "--",
      trendDir: hasBaselineData ? ("down" as const) : ("neutral" as const),
      icon: PiggyBank,
      color: "finance-positive",
    },
    {
      label: "Cash Runway",
      value: runwayMonths !== null ? `${runwayMonths} mo` : "--",
      trend: runwayBadge.label,
      trendDir: (runwayMonths === null ? "neutral" : runwayMonths >= 6 ? "up" : runwayMonths >= 3 ? "neutral" : "down") as "up" | "down" | "neutral",
      icon: Timer,
      color: runwayMonths === null ? "finance-info" : runwayMonths >= 6 ? "finance-positive" : runwayMonths >= 3 ? "finance-warning" : "finance-danger",
      tooltip: runwayMonths === null ? "Needs 1+ weeks of expense data" : undefined,
      badge: runwayBadge,
    },
    {
      label: "Net Worth",
      value: formatMoney(netWorthData.netWorth),
      trend: hasBaselineData ? `+${netWorthTrendPct}%` : "--",
      trendDir: hasBaselineData ? ("up" as const) : ("neutral" as const),
      icon: Landmark,
      color: "finance-positive",
    },
  ];

  const trendColorMap = {
    up: "trend-up",
    down: "trend-down",
    neutral: "trend-neutral",
  };

  const TrendIcon = ({ dir }: { dir: "up" | "down" | "neutral" }) => {
    if (dir === "up") return <TrendingUp className="w-3.5 h-3.5" />;
    if (dir === "down") return <TrendingDown className="w-3.5 h-3.5" />;
    return <Minus className="w-3.5 h-3.5" />;
  };

  return (
    <TooltipProvider>
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 md:gap-4">
        {kpis.map((kpi, i) => {
          const sensitive = 'sensitive' in kpi && kpi.sensitive
            ? SensitiveAmount({ storageKey: `personal-${kpi.label}`, value: kpi.value, label: kpi.label })
            : null;

          return (
          <div
            key={kpi.label}
            className="finance-card group animate-fade-in"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                {kpi.label}
              </span>
              <div className="flex items-center gap-1.5">
                {sensitive && sensitive.toggle}
                <kpi.icon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </div>
            <div className="kpi-value mb-2">
              {kpi.tooltip ? (
                <Tooltip>
                  <TooltipTrigger className="flex items-center gap-1">
                    {sensitive ? sensitive.amount : kpi.value}
                    <Info className="w-3.5 h-3.5 text-muted-foreground" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{kpi.tooltip}</p>
                  </TooltipContent>
                </Tooltip>
              ) : (
                sensitive ? sensitive.amount : kpi.value
              )}
            </div>
            <div className="flex items-center gap-1.5">
              {'badge' in kpi && kpi.badge ? (
                <span className={kpi.badge.className}>{kpi.badge.label}</span>
              ) : (
                <div className={`flex items-center gap-1 text-xs ${trendColorMap[kpi.trendDir]}`}>
                  <TrendIcon dir={kpi.trendDir} />
                  <span>{kpi.trend} vs last month</span>
                </div>
              )}
            </div>
          </div>
          );
        })}
      </div>
    </TooltipProvider>
  );
};

export default KPICards;
