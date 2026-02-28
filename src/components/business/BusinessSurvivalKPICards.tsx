import { Wallet, Clock, FileText, CreditCard } from "lucide-react";
import {
  getTotalCash, getRunwayDays, getRunwayStatus,
  getReceivablesDue30Days, getPayablesDue30Days, formatKES,
} from "@/data/businessFinanceMockData";
import SensitiveAmount from "@/components/ui/SensitiveAmount";

const BusinessSurvivalKPICards = () => {
  const cash = getTotalCash();
  const runway = getRunwayDays();
  const runwayStatus = getRunwayStatus(runway);
  const receivables = getReceivablesDue30Days();
  const payables = getPayablesDue30Days();

  const statusBadge = {
    safe: { label: "Safe", class: "badge-positive" },
    watch: { label: "Watch", class: "badge-warning" },
    risk: { label: "Risk", class: "badge-danger" },
  }[runwayStatus];

  const kpis = [
    {
      label: "Cash Available",
      value: formatKES(cash),
      sub: "Bank + M-Pesa + Petty Cash",
      icon: Wallet,
      scrollTo: "forecast",
      badge: null,
      sensitive: true,
    },
    {
      label: "Runway",
      value: `${runway} days`,
      sub: "At current burn rate",
      icon: Clock,
      scrollTo: "forecast",
      badge: statusBadge,
    },
    {
      label: "Receivables (30d)",
      value: formatKES(receivables.total),
      sub: `${receivables.count} invoices`,
      icon: FileText,
      scrollTo: "receivables",
      badge: null,
    },
    {
      label: "Payables (30d)",
      value: formatKES(payables.total),
      sub: `${payables.count} obligations`,
      icon: CreditCard,
      scrollTo: "obligations",
      badge: null,
    },
  ];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
      {kpis.map((kpi, i) => {
        const sensitive = kpi.sensitive
          ? SensitiveAmount({ storageKey: `business-${kpi.label}`, value: kpi.value, label: kpi.label })
          : null;

        return (
        <button
          key={kpi.label}
          onClick={() => scrollTo(kpi.scrollTo)}
          className="finance-card group animate-fade-in text-left"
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
          <div className="kpi-value mb-1">{sensitive ? sensitive.amount : kpi.value}</div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">{kpi.sub}</span>
            {kpi.badge && (
              <span className={kpi.badge.class}>{kpi.badge.label}</span>
            )}
          </div>
        </button>
        );
      })}
    </div>
  );
};

export default BusinessSurvivalKPICards;
