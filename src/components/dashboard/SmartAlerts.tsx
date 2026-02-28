import { smartAlerts } from "@/data/mockData";

const borderMap = {
  duplicate: "border-finance-warning/30",
  subscription: "border-finance-info/30",
  bill: "border-finance-warning/30",
  opportunity: "border-finance-positive/30",
};

const SmartAlerts = () => {
  return (
    <div className="finance-card animate-fade-in" style={{ animationDelay: "1100ms" }}>
      <h3 className="section-title mb-4">Smart Alerts & Opportunities</h3>

      <div className="space-y-3">
        {smartAlerts.map((alert, i) => (
          <div
            key={i}
            className={`flex items-start gap-3 rounded-xl border p-4 bg-muted/30 hover:bg-muted/50 transition-colors ${borderMap[alert.type]}`}
          >
            <span className="text-xl">{alert.icon}</span>
            <div>
              <h4 className="text-sm font-semibold">{alert.title}</h4>
              <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">{alert.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SmartAlerts;
