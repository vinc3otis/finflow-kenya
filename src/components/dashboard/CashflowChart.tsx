import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, ReferenceLine } from "recharts";
import { cashflowData } from "@/data/mockData";
import { useSettingsStore } from "@/stores/useSettingsStore";

const CashflowChart = () => {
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
    <div className="finance-card animate-fade-in" style={{ animationDelay: "500ms" }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="section-title">Cashflow & Trends</h3>
          <p className="text-sm text-muted-foreground mt-0.5">Income vs Expenses — Last 6 months</p>
        </div>
        <div className="flex gap-4 text-xs">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-primary" />
            Income
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-finance-warning" />
            Expenses
          </span>
        </div>
      </div>

      <div className="h-[240px] mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={cashflowData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(38, 92%, 50%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(38, 92%, 50%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(217, 33%, 17%)" />
            <XAxis dataKey="month" stroke="hsl(215, 20%, 55%)" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="hsl(215, 20%, 55%)" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => {
              const converted = convertAmount(v);
              return converted >= 1000 ? `${(converted / 1000).toFixed(0)}K` : `${converted.toFixed(0)}`;
            }} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="income" name="Income" stroke="hsl(160, 84%, 39%)" fill="url(#incomeGradient)" strokeWidth={2.5} dot={{ r: 4, fill: "hsl(160, 84%, 39%)" }} />
            <Area type="monotone" dataKey="expenses" name="Expenses" stroke="hsl(38, 92%, 50%)" fill="url(#expenseGradient)" strokeWidth={2.5} dot={{ r: 4, fill: "hsl(38, 92%, 50%)" }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div>
        <h4 className="text-sm font-medium text-muted-foreground mb-3">Monthly Net Cashflow</h4>
        <div className="h-[100px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={cashflowData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(217, 33%, 17%)" />
              <XAxis dataKey="month" stroke="hsl(215, 20%, 55%)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="hsl(215, 20%, 55%)" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => {
                const converted = convertAmount(v);
                return converted >= 1000 ? `${(converted / 1000).toFixed(0)}K` : `${converted.toFixed(0)}`;
              }} />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine y={0} stroke="hsl(215, 20%, 55%)" strokeDasharray="3 3" />
              <Bar dataKey="net" name="Net Cashflow" fill="hsl(160, 84%, 39%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default CashflowChart;
