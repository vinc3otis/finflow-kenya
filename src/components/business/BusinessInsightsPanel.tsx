import { useState } from "react";
import { Zap, AlertTriangle, TrendingUp, Sparkles, Info, ArrowRight, Check } from "lucide-react";
import { useBusinessContext } from "@/hooks/useBusinessContext";
import ResponsiveModal from "@/components/ui/ResponsiveModal";
import type { BusinessInsight } from "@/data/businessFinanceMockData";

const iconMap = {
  warning: AlertTriangle,
  tip: TrendingUp,
  positive: Sparkles,
  info: Info,
};

const colorMap = {
  warning: "border-[hsl(var(--finance-warning))]/30 bg-[hsl(var(--finance-warning-muted))]/30",
  tip: "border-[hsl(var(--finance-info))]/30 bg-[hsl(var(--finance-info-muted))]/30",
  positive: "border-[hsl(var(--finance-positive))]/30 bg-[hsl(var(--finance-positive-muted))]/30",
  info: "border-[hsl(var(--finance-info))]/30 bg-[hsl(var(--finance-info-muted))]/30",
};

const iconColorMap = {
  warning: "text-[hsl(var(--finance-warning))]",
  tip: "text-[hsl(var(--finance-info))]",
  positive: "text-[hsl(var(--finance-positive))]",
  info: "text-[hsl(var(--finance-info))]",
};

const badgeMap: Record<string, string> = {
  warning: "badge-danger",
  tip: "badge-info",
  positive: "badge-positive",
  info: "badge-info",
};

const priorityOrder = { warning: 0, tip: 1, positive: 2, info: 3 };

type FilterType = "all" | "warning" | "tip" | "positive" | "info";
const filterChips: { key: FilterType; label: string }[] = [
  { key: "all", label: "All" },
  { key: "warning", label: "Critical" },
  { key: "tip", label: "Important" },
  { key: "positive", label: "Opportunity" },
  { key: "info", label: "Info" },
];

const InsightCard = ({
  insight,
  applied,
  onToggleApplied,
}: {
  insight: BusinessInsight;
  applied?: boolean;
  onToggleApplied?: () => void;
}) => {
  const Icon = iconMap[insight.type];
  return (
    <div className={`rounded-lg border p-3 transition-all hover:scale-[1.01] ${colorMap[insight.type]} ${applied ? "opacity-60" : ""}`}>
      <div className="flex items-start gap-2">
        <Icon className={`w-4 h-4 shrink-0 mt-0.5 ${iconColorMap[insight.type]}`} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <h4 className="text-xs font-semibold truncate">{insight.title}</h4>
            <span className={`${badgeMap[insight.type]} text-[10px] shrink-0`}>
              {insight.type === "warning" ? "Critical" : insight.type === "tip" ? "Important" : insight.type === "positive" ? "Opportunity" : "Info"}
            </span>
          </div>
          <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-2">{insight.description}</p>
          <div className="flex items-center justify-between mt-1.5">
            <button className="text-[11px] font-medium text-primary hover:text-primary/80 transition-colors">
              {insight.cta} →
            </button>
            {onToggleApplied && (
              <button
                onClick={onToggleApplied}
                className={`flex items-center gap-1 text-[10px] font-medium min-h-[44px] px-2 rounded transition-colors ${
                  applied ? "text-[hsl(var(--finance-positive))]" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Check className="w-3 h-3" />
                {applied ? "Applied" : "Mark applied"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const BusinessInsightsPanel = () => {
  const { dashboardData } = useBusinessContext();
  const insights = dashboardData?.insights || [];
  const [viewAllOpen, setViewAllOpen] = useState(false);
  const [filter, setFilter] = useState<FilterType>("all");
  const [appliedSet, setAppliedSet] = useState<Set<number>>(new Set());

  const sorted = [...insights].sort(
    (a, b) => (priorityOrder[a.type] ?? 9) - (priorityOrder[b.type] ?? 9)
  );
  const displayed = sorted.slice(0, 3);
  const headline = sorted[0];

  const filteredAll = filter === "all" ? sorted : sorted.filter((i) => i.type === filter);

  const toggleApplied = (idx: number) => {
    setAppliedSet((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  return (
    <div className="finance-card animate-fade-in h-full flex flex-col" style={{ animationDelay: "400ms" }}>
      <div className="flex items-center gap-2 mb-3">
        <div className="w-7 h-7 rounded-lg bg-primary/20 flex items-center justify-center">
          <Zap className="w-3.5 h-3.5 text-primary" />
        </div>
        <h3 className="section-title">Business Insights</h3>
      </div>

      {headline && (
        <div className="rounded-lg border border-primary/30 bg-primary/5 p-3 mb-3">
          <p className="text-sm font-medium leading-snug line-clamp-2">{headline.title}</p>
        </div>
      )}

      <div className="space-y-2 flex-1">
        {displayed.map((insight, i) => (
          <InsightCard key={i} insight={insight} />
        ))}
      </div>

      <button
        onClick={() => setViewAllOpen(true)}
        className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-colors mt-3 font-medium min-h-[44px]"
      >
        View all insights <ArrowRight className="w-3 h-3" />
      </button>

      <ResponsiveModal
        open={viewAllOpen}
        onOpenChange={setViewAllOpen}
        title="All Business Insights"
        description={`${insights.length} insights for this period`}
        className="sm:max-w-2xl"
      >
        {/* Filter chips */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {filterChips.map((chip) => (
            <button
              key={chip.key}
              onClick={() => setFilter(chip.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors min-h-[44px] ${
                filter === chip.key
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {chip.label}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          {filteredAll.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">No insights match this filter.</p>
          ) : (
            filteredAll.map((insight, i) => {
              const originalIdx = sorted.indexOf(insight);
              return (
                <InsightCard
                  key={i}
                  insight={insight}
                  applied={appliedSet.has(originalIdx)}
                  onToggleApplied={() => toggleApplied(originalIdx)}
                />
              );
            })
          )}
        </div>
      </ResponsiveModal>
    </div>
  );
};

export default BusinessInsightsPanel;
