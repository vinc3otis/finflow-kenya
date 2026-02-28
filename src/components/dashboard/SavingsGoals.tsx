import { useState } from "react";
import { savingsGoals } from "@/data/mockData";
import ResponsiveModal from "@/components/ui/ResponsiveModal";
import { ArrowRight } from "lucide-react";
import { useSettingsStore } from "@/stores/useSettingsStore";

const CircularProgress = ({ percent, size = 72 }: { percent: number; size?: number }) => {
  const strokeWidth = 6;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="hsl(217, 33%, 17%)" strokeWidth={strokeWidth} />
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="hsl(160, 84%, 39%)" strokeWidth={strokeWidth} strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" className="transition-all duration-1000 ease-out" style={{ animation: "progressFill 1.2s ease-out forwards" }} />
    </svg>
  );
};

const VISIBLE_COUNT = 4;

const SavingsGoals = () => {
  const [viewMoreOpen, setViewMoreOpen] = useState(false);
  const formatMoney = useSettingsStore((s) => s.formatMoney);
  const showViewMore = savingsGoals.length > VISIBLE_COUNT;
  const displayed = showViewMore ? savingsGoals.slice(0, VISIBLE_COUNT) : savingsGoals;

  const GoalCard = ({ goal }: { goal: typeof savingsGoals[0] }) => {
    const percent = Math.round((goal.current / goal.target) * 100);
    return (
      <div className="bg-muted/50 rounded-xl p-4 border border-border/50 hover:border-primary/20 transition-all">
        <div className="flex items-start gap-4">
          <div className="relative flex items-center justify-center">
            <CircularProgress percent={percent} />
            <span className="absolute text-lg">{goal.icon}</span>
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-sm">{goal.name}</h4>
            <p className="text-xs text-muted-foreground mt-0.5">
              {formatMoney(goal.current)} of {formatMoney(goal.target)}
            </p>
            <div className="mt-2 flex items-center gap-1">
              <span className="text-lg font-bold font-mono text-primary">{percent}%</span>
            </div>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t border-border/50 grid grid-cols-2 gap-2 text-xs text-muted-foreground">
          <div>
            <span className="block text-foreground font-medium">{goal.projectedDate}</span>
            Projected date
          </div>
          <div>
            <span className="block text-foreground font-medium">{formatMoney(goal.weeklyTarget)}/wk</span>
            Suggested save
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="finance-card animate-fade-in" style={{ animationDelay: "800ms" }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="section-title">Savings Goals</h3>
        {showViewMore && (
          <button
            onClick={() => setViewMoreOpen(true)}
            className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-colors font-medium min-h-[44px]"
          >
            View more <ArrowRight className="w-3 h-3" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {displayed.map((goal) => (
          <GoalCard key={goal.name} goal={goal} />
        ))}
      </div>

      {showViewMore && (
        <ResponsiveModal
          open={viewMoreOpen}
          onOpenChange={setViewMoreOpen}
          title="All Savings Goals"
          description={`${savingsGoals.length} goals tracked`}
          className="sm:max-w-2xl"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {savingsGoals.map((goal) => (
              <GoalCard key={goal.name} goal={goal} />
            ))}
          </div>
        </ResponsiveModal>
      )}
    </div>
  );
};

export default SavingsGoals;
