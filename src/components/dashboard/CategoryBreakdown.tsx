import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { ChevronRight } from "lucide-react";
import { categoryBreakdown } from "@/data/mockData";
import { useSettingsStore } from "@/stores/useSettingsStore";
import { getCategorySlug } from "@/pages/CategoryDetailPage";

const tabs = ["Monthly", "Weekly", "Daily"] as const;
const multipliers = { Monthly: 1, Weekly: 0.25, Daily: 0.033 };

const CategoryBreakdown = () => {
  const [activeTab, setActiveTab] = useState<typeof tabs[number]>("Monthly");
  const navigate = useNavigate();
  const formatMoney = useSettingsStore((s) => s.formatMoney);
  const isCategoryVisible = useSettingsStore((s) => s.isCategoryVisible);
  const enableGranular = useSettingsStore((s) => s.enableGranularLineItems);

  const visibleCategories = categoryBreakdown.filter((c) => isCategoryVisible(c.name));
  const data = visibleCategories.map((c) => ({
    ...c,
    amount: Math.round(c.amount * multipliers[activeTab]),
  }));

  const total = data.reduce((sum, c) => sum + c.amount, 0);
  const dataWithPercent = data.map((c) => ({
    ...c,
    percent: total > 0 ? Math.round((c.amount / total) * 1000) / 10 : 0,
  }));

  const handleCategoryClick = (name: string) => {
    if (!enableGranular) return;
    if (name === "Debt") {
      navigate("/debt");
    } else {
      navigate(`/category/${getCategorySlug(name)}`);
    }
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (!active || !payload?.[0]) return null;
    const d = payload[0].payload;
    return (
      <div className="glass-effect rounded-lg p-3 shadow-xl">
        <p className="text-sm font-medium">{d.name}</p>
        <p className="text-xs text-muted-foreground">{formatMoney(d.amount)} ({d.percent}%)</p>
      </div>
    );
  };

  return (
    <div id="category-breakdown" className="finance-card animate-fade-in" style={{ animationDelay: "600ms" }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="section-title">Category Breakdown</h3>
          <p className="text-sm text-muted-foreground mt-0.5">Where your money goes</p>
        </div>
        <div className="flex gap-1 bg-muted rounded-lg p-0.5">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                activeTab === tab
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="h-[220px] flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={dataWithPercent}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={95}
                paddingAngle={2}
                dataKey="amount"
                stroke="none"
              >
                {dataWithPercent.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <text x="50%" y="46%" textAnchor="middle" dominantBaseline="middle" className="fill-foreground text-xs font-medium">
                Total
              </text>
              <text x="50%" y="56%" textAnchor="middle" dominantBaseline="middle" className="fill-foreground text-sm font-bold font-mono">
                {formatMoney(total)}
              </text>
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-2.5">
          {dataWithPercent.map((cat) => (
            <button
              key={cat.name}
              onClick={() => handleCategoryClick(cat.name)}
              disabled={!enableGranular}
              className={`flex items-center gap-3 w-full text-left rounded-lg px-1 py-0.5 -mx-1 transition-colors min-h-[44px] ${
                enableGranular
                  ? "cursor-pointer hover:bg-muted/50 active:bg-muted/70"
                  : "cursor-default"
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between text-sm mb-1">
                  <span className="truncate">{cat.name}</span>
                  <span className="font-mono text-xs text-muted-foreground">{formatMoney(cat.amount)}</span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill animate-progress"
                    style={{ width: `${cat.percent}%`, backgroundColor: cat.color }}
                  />
                </div>
              </div>
              {enableGranular && (
                <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
              )}
            </button>
          ))}
        </div>
      </div>

      {enableGranular && (
        <p className="text-[10px] text-muted-foreground text-center mt-4">
          Tap a category to view detailed records & insights
        </p>
      )}
      {!enableGranular && (
        <p className="text-[10px] text-muted-foreground text-center mt-4">
          Enable granular tracking in Settings to drill into categories
        </p>
      )}
    </div>
  );
};

export default CategoryBreakdown;
