import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, TrendingDown, AlertTriangle, ChevronDown, ChevronUp, Zap, Snowflake } from "lucide-react";
import HelperIcon from "@/components/ui/HelperIcon";
import TopNav, { MobileBottomNav } from "@/components/dashboard/TopNav";
import { debtItems, debtSummary } from "@/data/mockData";
import { mockDebtPayments } from "@/data/lineItemsData";
import { useSettingsStore } from "@/stores/useSettingsStore";
import { Progress } from "@/components/ui/progress";

const DebtPage = () => {
  const navigate = useNavigate();
  const formatMoney = useSettingsStore((s) => s.formatMoney);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  // AI advisor: determine snowball vs avalanche order
  const snowballOrder = [...debtItems].sort((a, b) => a.balance - b.balance);
  const avalancheOrder = [...debtItems].sort((a, b) => b.interestRate - a.interestRate);

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      <TopNav />
      <main className="container mx-auto px-4 py-6 max-w-4xl space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg hover:bg-muted transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-1">
              <h1 className="text-xl font-bold">Debt Management</h1>
              <HelperIcon text="Track all your debts in one place. Interest rate affects how fast your balance grows. The AI advisor helps prioritize repayments." />
            </div>
            <p className="text-sm text-muted-foreground">Track and pay off your debts</p>
          </div>
        </div>

        {/* Summary KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="finance-card">
            <p className="text-xs text-muted-foreground">Total Debt</p>
            <p className="text-lg font-bold font-mono">{formatMoney(debtSummary.totalDebt)}</p>
          </div>
          <div className="finance-card">
            <p className="text-xs text-muted-foreground">Monthly Payments</p>
            <p className="text-lg font-bold font-mono">{formatMoney(debtSummary.totalMinPayments)}</p>
          </div>
          <div className="finance-card">
            <p className="text-xs text-muted-foreground">DTI Ratio</p>
            <p className="text-lg font-bold font-mono">{debtSummary.dti}%</p>
            <p className="text-[10px] text-muted-foreground">{debtSummary.dti < 30 ? "Healthy" : "High"}</p>
          </div>
          <div className="finance-card">
            <p className="text-xs text-muted-foreground">Active Debts</p>
            <p className="text-lg font-bold font-mono">{debtItems.length}</p>
          </div>
        </div>

        {/* Debt List */}
        <section className="space-y-3">
          <h2 className="section-title">Active Debts</h2>
          {debtItems.map((debt) => {
            const isExpanded = expandedId === debt.id;
            const payments = mockDebtPayments.filter((p) => p.debtId === debt.id);
            const totalPaid = payments.reduce((s, p) => s + p.amount, 0);

            return (
              <div key={debt.id} className="finance-card">
                <button
                  onClick={() => toggleExpand(debt.id)}
                  className="w-full flex items-center justify-between min-h-[44px]"
                  aria-expanded={isExpanded}
                >
                  <div className="text-left">
                    <p className="text-sm font-semibold">{debt.lender}</p>
                    <p className="text-xs text-muted-foreground">{debt.type} · {debt.interestRate}% APR</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-right">
                      <p className="text-sm font-mono font-semibold">{formatMoney(debt.balance)}</p>
                      <p className="text-[10px] text-muted-foreground">Min: {formatMoney(debt.minPayment)}/mo</p>
                    </div>
                    {isExpanded ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
                  </div>
                </button>

                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-border space-y-4">
                    {/* Progress */}
                    <div>
                      <div className="flex justify-between text-xs text-muted-foreground mb-1">
                        <span>Paid: {formatMoney(totalPaid)}</span>
                        <span>Next: {debt.nextDueDate}</span>
                      </div>
                      <Progress value={Math.min(100, (totalPaid / (totalPaid + debt.balance)) * 100)} className="h-2" />
                    </div>

                    {/* Payment History */}
                    <div>
                      <p className="text-xs font-medium text-muted-foreground mb-2">Payment History</p>
                      {payments.length === 0 ? (
                        <p className="text-xs text-muted-foreground">No payments recorded</p>
                      ) : (
                        <div className="space-y-1">
                          {payments.map((p) => (
                            <div key={p.id} className="flex justify-between text-xs py-1.5 border-b border-border last:border-0">
                              <span>{p.date}</span>
                              <span className="font-mono">{formatMoney(p.amount)}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {debt.note && (
                      <p className="text-xs text-muted-foreground italic">{debt.note}</p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </section>

        {/* AI Advisor */}
        <section className="finance-card">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4 text-primary" />
            </div>
            <div>
              <div className="flex items-center gap-1">
                <h2 className="section-title">AI Debt Advisor</h2>
                <HelperIcon text="Two proven strategies: Snowball pays smallest debts first for motivation; Avalanche targets highest interest to save money long-term." />
              </div>
              <p className="text-xs text-muted-foreground">Recommended payoff strategies</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Snowball */}
            <div className="rounded-lg border border-border p-4">
              <div className="flex items-center gap-2 mb-3">
                <Snowflake className="w-4 h-4 text-primary" />
                <h3 className="text-sm font-semibold">Snowball Method</h3>
              </div>
              <p className="text-xs text-muted-foreground mb-3">Pay smallest balances first for quick wins and motivation.</p>
              <div className="space-y-1.5">
                {snowballOrder.map((d, i) => (
                  <div key={d.id} className="flex items-center gap-2 text-xs">
                    <span className="w-5 h-5 rounded-full bg-muted flex items-center justify-center text-[10px] font-bold shrink-0">{i + 1}</span>
                    <span className="truncate flex-1">{d.lender}</span>
                    <span className="font-mono text-muted-foreground">{formatMoney(d.balance)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Avalanche */}
            <div className="rounded-lg border border-border p-4">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="w-4 h-4 text-[hsl(var(--finance-warning))]" />
                <h3 className="text-sm font-semibold">Avalanche Method</h3>
              </div>
              <p className="text-xs text-muted-foreground mb-3">Pay highest interest first to minimize total cost.</p>
              <div className="space-y-1.5">
                {avalancheOrder.map((d, i) => (
                  <div key={d.id} className="flex items-center gap-2 text-xs">
                    <span className="w-5 h-5 rounded-full bg-muted flex items-center justify-center text-[10px] font-bold shrink-0">{i + 1}</span>
                    <span className="truncate flex-1">{d.lender}</span>
                    <span className="font-mono text-muted-foreground">{d.interestRate}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 p-3 rounded-lg bg-muted/50">
            <p className="text-xs text-muted-foreground">
              💡 <strong>Recommendation:</strong> With your DTI at {debtSummary.dti}%, the <strong>Avalanche method</strong> saves you more in interest long-term.
              Start by focusing extra payments on <strong>{avalancheOrder[0]?.lender}</strong> ({avalancheOrder[0]?.interestRate}% APR) while making minimum payments on others.
            </p>
          </div>
        </section>
      </main>
      <MobileBottomNav />
    </div>
  );
};

export default DebtPage;
