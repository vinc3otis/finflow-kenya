import { TrendingUp, TrendingDown, Minus, DollarSign, Receipt, BarChart3, Wallet, FileText, Users } from "lucide-react";
import { businessKpiData, formatKES } from "@/data/businessMockData";

const kpis = [
  { label: "Total Revenue", value: formatKES(businessKpiData.totalRevenue), trend: "+10.2%", trendDir: "up" as const, icon: DollarSign },
  { label: "Total Expenses", value: formatKES(businessKpiData.totalExpenses), trend: "+3.7%", trendDir: "up" as const, icon: Receipt },
  { label: "Gross Profit", value: formatKES(businessKpiData.grossProfit), trend: "+12.4%", trendDir: "up" as const, icon: BarChart3 },
  { label: "Net Profit", value: formatKES(businessKpiData.netProfit), trend: "+8.1%", trendDir: "up" as const, icon: Wallet },
  { label: "VAT Due", value: formatKES(businessKpiData.vatDue), trend: "Due Mar 20", trendDir: "neutral" as const, icon: FileText },
  { label: "Receivables", value: formatKES(businessKpiData.accountsReceivable), trend: "-5.3%", trendDir: "down" as const, icon: Users },
];

const trendColorMap = { up: "trend-up", down: "trend-down", neutral: "trend-neutral" };

const TrendIcon = ({ dir }: { dir: "up" | "down" | "neutral" }) => {
  if (dir === "up") return <TrendingUp className="w-3.5 h-3.5" />;
  if (dir === "down") return <TrendingDown className="w-3.5 h-3.5" />;
  return <Minus className="w-3.5 h-3.5" />;
};

const BusinessKPICards = () => (
  <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 md:gap-4">
    {kpis.map((kpi, i) => (
      <div key={kpi.label} className="finance-card group animate-fade-in" style={{ animationDelay: `${i * 80}ms` }}>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{kpi.label}</span>
          <kpi.icon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
        </div>
        <div className="kpi-value mb-2">{kpi.value}</div>
        <div className={`flex items-center gap-1 text-xs ${trendColorMap[kpi.trendDir]}`}>
          <TrendIcon dir={kpi.trendDir} />
          <span>{kpi.trend}</span>
        </div>
      </div>
    ))}
  </div>
);

export default BusinessKPICards;
