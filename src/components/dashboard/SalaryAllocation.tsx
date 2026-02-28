import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { salaryAllocation, ratioCards } from "@/data/mockData";
import { useSettingsStore } from "@/stores/useSettingsStore";

const statusColors = {
  excellent: "text-finance-positive",
  good: "text-finance-info",
  warning: "text-finance-warning",
  poor: "text-finance-danger",
};

const badgeStyles = {
  excellent: "bg-finance-positive/15 text-finance-positive border-finance-positive/30",
  good: "bg-finance-positive/15 text-finance-positive border-finance-positive/30",
  warning: "bg-finance-warning/15 text-finance-warning border-finance-warning/30",
  poor: "bg-finance-danger/15 text-finance-danger border-finance-danger/30",
};

const badgeLabels = {
  excellent: "Healthy",
  good: "Healthy",
  warning: "Needs attention",
  poor: "Critical",
};

const SalaryAllocation = () => {
  const formatMoney = useSettingsStore((s) => s.formatMoney);
  const convertAmount = useSettingsStore((s) => s.convertAmount);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload) return null;
    return (
      <div className="glass-effect rounded-lg p-3 shadow-xl">
        <p className="text-xs text-muted-foreground mb-1">{label}</p>
        {payload.map((entry: any) => (
          <p key={entry.name} className="text-sm font-medium" style={{ color: entry.color }}>
            {entry.name}: {formatMoney(entry.value)}
          </p>
        ))}
      </div>
    );
  };

  return (
    <div className="finance-card animate-fade-in" style={{ animationDelay: "900ms" }}>
      <div className="mb-6">
        <h3 className="section-title">Salary vs Expenditure vs Investments</h3>
        <p className="text-sm text-muted-foreground mt-0.5">Income allocation breakdown</p>
      </div>

      <div className="h-[240px] mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={salaryAllocation} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(217, 33%, 17%)" />
            <XAxis dataKey="month" stroke="hsl(215, 20%, 55%)" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="hsl(215, 20%, 55%)" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => {
              const converted = convertAmount(v);
              return converted >= 1000 ? `${(converted / 1000).toFixed(0)}K` : `${converted.toFixed(0)}`;
            }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend iconType="circle" wrapperStyle={{ fontSize: "12px" }} />
            <Bar dataKey="expenses" name="Expenses" stackId="a" fill="hsl(38, 92%, 50%)" radius={[0, 0, 0, 0]} />
            <Bar dataKey="savings" name="Savings" stackId="a" fill="hsl(160, 84%, 39%)" radius={[0, 0, 0, 0]} />
            <Bar dataKey="investments" name="Investments" stackId="a" fill="hsl(217, 91%, 60%)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {ratioCards.map((card) => (
          <div key={card.label} className="bg-muted/50 rounded-xl p-4 text-center border border-border/50">
            <p className="text-xs text-muted-foreground mb-2">{card.label}</p>
            <p className="text-2xl font-bold font-mono text-foreground">
              {card.value}%
            </p>
            <span className={`inline-block mt-2 px-3 py-0.5 rounded-full text-[11px] font-medium border ${badgeStyles[card.status]}`}>
              {badgeLabels[card.status]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SalaryAllocation;
