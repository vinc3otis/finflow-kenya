import { useState } from "react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, Scatter, ScatterChart,
} from "recharts";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { generate30DayForecast, formatKES } from "@/data/businessFinanceMockData";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload) return null;
  return (
    <div className="glass-effect rounded-lg p-3 shadow-xl">
      <p className="text-xs text-muted-foreground mb-1">{label}</p>
      {payload.map((entry: any) => (
        <p key={entry.name} className="text-sm font-medium" style={{ color: entry.color }}>
          {entry.name}: {formatKES(entry.value)}
        </p>
      ))}
    </div>
  );
};

const BusinessCashForecast = () => {
  const [conservative, setConservative] = useState(false);
  const data = generate30DayForecast(conservative);

  // Show every 5th label to avoid crowding
  const tickFilter = (_: any, index: number) => index % 5 === 0;

  return (
    <div className="finance-card animate-fade-in" style={{ animationDelay: "600ms" }}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h3 className="section-title">30-Day Cash Forecast</h3>
          <p className="text-sm text-muted-foreground mt-0.5">Projected balance based on invoices & obligations</p>
        </div>
        <div className="flex items-center gap-2">
          <Switch
            id="conservative"
            checked={conservative}
            onCheckedChange={setConservative}
          />
          <Label htmlFor="conservative" className="text-xs text-muted-foreground cursor-pointer">
            Conservative Mode
          </Label>
        </div>
      </div>

      {conservative && (
        <div className="rounded-lg bg-[hsl(var(--finance-warning-muted))] border border-[hsl(var(--finance-warning))]/20 px-3 py-2 mb-4">
          <p className="text-xs text-[hsl(var(--finance-warning-foreground))]">
            Conservative mode: Excludes expected receivables from projection
          </p>
        </div>
      )}

      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(217, 33%, 17%)" />
            <XAxis
              dataKey="day"
              stroke="hsl(215, 20%, 55%)"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              interval="preserveStartEnd"
              tickFormatter={(val, i) => (i % 5 === 0 ? val : "")}
            />
            <YAxis
              stroke="hsl(215, 20%, 55%)"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine
              x={data[0]?.day}
              stroke="hsl(215, 20%, 55%)"
              strokeDasharray="3 3"
              label={{ value: "Today", position: "top", fill: "hsl(215, 20%, 55%)", fontSize: 11 }}
            />
            <Area
              type="monotone"
              dataKey="balance"
              name="Projected Balance"
              stroke="hsl(160, 84%, 39%)"
              fill="url(#balanceGradient)"
              strokeWidth={2.5}
              dot={false}
            />
            <Area
              type="monotone"
              dataKey="inflow"
              name="Inflow"
              stroke="hsl(217, 91%, 60%)"
              fill="none"
              strokeWidth={0}
              dot={{ r: 5, fill: "hsl(160, 84%, 39%)", stroke: "hsl(160, 84%, 39%)" }}
              activeDot={{ r: 6 }}
            />
            <Area
              type="monotone"
              dataKey="outflow"
              name="Outflow"
              stroke="hsl(0, 72%, 51%)"
              fill="none"
              strokeWidth={0}
              dot={{ r: 5, fill: "hsl(0, 72%, 51%)", stroke: "hsl(0, 72%, 51%)" }}
              activeDot={{ r: 6 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex gap-4 mt-4 text-xs">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-primary" />
          Balance
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[hsl(var(--finance-positive))]" />
          Inflow
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[hsl(var(--finance-danger))]" />
          Outflow
        </span>
      </div>
    </div>
  );
};

export default BusinessCashForecast;
