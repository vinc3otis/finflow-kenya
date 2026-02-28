import { useState, useEffect } from "react";
import { Sparkles, TrendingUp, AlertTriangle, Info, Check } from "lucide-react";
import HelperIcon from "@/components/ui/HelperIcon";
import { aiInsights } from "@/data/mockData";
import ResponsiveModal from "@/components/ui/ResponsiveModal";

const iconMap = {
  warning: AlertTriangle,
  tip: TrendingUp,
  positive: Sparkles,
  info: Info,
};

const colorMap = {
  warning: "border-[hsl(var(--finance-danger))]/30 bg-[hsl(var(--finance-danger-muted))]/30",
  tip: "border-[hsl(var(--finance-info))]/30 bg-[hsl(var(--finance-info-muted))]/30",
  positive: "border-[hsl(var(--finance-positive))]/30 bg-[hsl(var(--finance-positive-muted))]/30",
  info: "border-[hsl(var(--finance-info))]/30 bg-[hsl(var(--finance-info-muted))]/30",
};

const iconColorMap = {
  warning: "text-[hsl(var(--finance-danger))]",
  tip: "text-[hsl(var(--finance-info))]",
  positive: "text-[hsl(var(--finance-positive))]",
  info: "text-[hsl(var(--finance-info))]",
};

const priorityMap: Record<string, { label: string; className: string; order: number }> = {
  warning: { label: "Critical", className: "badge-danger", order: 0 },
  tip: { label: "Important", className: "badge-warning", order: 1 },
  positive: { label: "Opportunity", className: "badge-positive", order: 2 },
  info: { label: "Opportunity", className: "badge-info", order: 2 },
};

const AICoachPanel = ({ maxItems }: { maxItems?: number }) => {
  const [showAll, setShowAll] = useState(false);
  const [appliedSet, setAppliedSet] = useState<Set<number>>(() => {
    try {
      const stored = localStorage.getItem("appliedInsights");
      return stored ? new Set(JSON.parse(stored)) : new Set();
    } catch {
      return new Set();
    }
  });

  useEffect(() => {
    localStorage.setItem("appliedInsights", JSON.stringify([...appliedSet]));
  }, [appliedSet]);

  const toggleApplied = (index: number) => {
    setAppliedSet((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const sortedInsights = [...aiInsights]
    .map((insight, originalIndex) => ({ ...insight, originalIndex }))
    .sort((a, b) => priorityMap[a.type].order - priorityMap[b.type].order);

  const displayedInsights = maxItems ? sortedInsights.slice(0, maxItems) : sortedInsights;

  const InsightCard = ({ insight }: { insight: typeof sortedInsights[number] }) => {
    const Icon = iconMap[insight.type];
    const priority = priorityMap[insight.type];
    const isApplied = appliedSet.has(insight.originalIndex);
    return (
      <div
        className={`rounded-xl border p-4 transition-all hover:scale-[1.01] ${colorMap[insight.type]} ${isApplied ? "opacity-50" : ""}`}
      >
        <div className="flex items-start gap-3">
          <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${iconColorMap[insight.type]}`} />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h4 className={`text-sm font-semibold ${isApplied ? "line-through" : ""}`}>{insight.title}</h4>
              <span className={priority.className}>{priority.label}</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">{insight.description}</p>
            <div className="flex items-center justify-between mt-2">
              <button className="text-xs font-medium text-primary hover:text-primary/80 transition-colors">
                {insight.cta} →
              </button>
              <button
                onClick={() => toggleApplied(insight.originalIndex)}
                className={`min-h-[32px] min-w-[32px] flex items-center justify-center rounded-lg transition-colors ${
                  isApplied
                    ? "bg-[hsl(var(--finance-positive))] text-primary-foreground"
                    : "bg-muted hover:bg-muted/80 text-muted-foreground"
                }`}
                title={isApplied ? "Mark as not applied" : "Mark as applied"}
              >
                <Check className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="finance-card animate-fade-in" style={{ animationDelay: "1000ms" }}>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-primary" />
          </div>
          <div className="flex items-center gap-1">
            <h3 className="section-title">AI Financial Coach</h3>
            <HelperIcon text="Your AI coach analyzes spending patterns and suggests ways to save more, pay off debt faster, and hit your goals." />
          </div>
          <p className="text-xs text-muted-foreground">Personalized insights powered by your data</p>
        </div>

        <div className="space-y-3">
          {displayedInsights.map((insight) => (
            <InsightCard key={insight.originalIndex} insight={insight} />
          ))}
        </div>

        {maxItems && sortedInsights.length > maxItems && (
          <div className="mt-4 pt-3 border-t border-border">
            <button
              onClick={() => setShowAll(true)}
              className="text-xs font-medium text-primary hover:text-primary/80 transition-colors"
            >
              View all {sortedInsights.length} insights →
            </button>
          </div>
        )}
      </div>

      <ResponsiveModal
        open={showAll}
        onOpenChange={setShowAll}
        title="AI Financial Coach"
        description={`${sortedInsights.length} personalized insights`}
      >
        <div className="space-y-3">
          {sortedInsights.map((insight) => (
            <InsightCard key={insight.originalIndex} insight={insight} />
          ))}
        </div>
      </ResponsiveModal>
    </>
  );
};

export default AICoachPanel;
