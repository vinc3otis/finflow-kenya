import { useState } from "react";
import { CalendarClock, Plus } from "lucide-react";
import { upcomingPayments } from "@/data/mockData";
import { Link } from "react-router-dom";
import ResponsiveModal from "@/components/ui/ResponsiveModal";
import CrudFormModal from "@/components/crud/CrudFormModal";
import { recurringPaymentFields } from "@/components/crud/formConfigs";
import { useSettingsStore } from "@/stores/useSettingsStore";

const VISIBLE_COUNT = 3;

const UpcomingPayments = () => {
  const [showAll, setShowAll] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const formatMoney = useSettingsStore((s) => s.formatMoney);
  const total = upcomingPayments.reduce((s, p) => s + p.amount, 0);
  const top = upcomingPayments.slice(0, VISIBLE_COUNT);
  const hasDebt = upcomingPayments.some((p) => p.category === "loan" || p.category === "debt");
  const hasMore = upcomingPayments.length > VISIBLE_COUNT;

  const PaymentRow = ({ payment }: { payment: typeof upcomingPayments[number] }) => (
    <div className="flex items-center justify-between py-2 border-b border-border last:border-0">
      <div>
        <p className="text-sm font-medium">{payment.name}</p>
        <div className="flex items-center gap-2">
          <p className="text-xs text-muted-foreground">{payment.dueDate}</p>
          {payment.recurring && (
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">Recurring</span>
          )}
        </div>
      </div>
      <span className="text-sm font-mono font-semibold">{formatMoney(payment.amount)}</span>
    </div>
  );

  return (
    <>
      <div className="finance-card animate-fade-in" style={{ animationDelay: "400ms" }}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[hsl(var(--finance-warning-muted))] flex items-center justify-center">
              <CalendarClock className="w-4 h-4 text-[hsl(var(--finance-warning))]" />
            </div>
            <div>
              <h3 className="section-title">Upcoming Payments</h3>
              <p className="text-xs text-muted-foreground">Next 7 days · {upcomingPayments.length} items</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAdd(true)}
              className="w-7 h-7 rounded-md bg-muted hover:bg-muted/80 flex items-center justify-center transition-colors"
              aria-label="Add payment"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
            <span className="badge-warning">{formatMoney(total)}</span>
          </div>
        </div>

        <div className="space-y-3">
          {top.map((payment, i) => (
            <PaymentRow key={i} payment={payment} />
          ))}
        </div>

        <div className="mt-4 pt-3 border-t border-border flex items-center justify-between">
          {hasMore ? (
            <button
              onClick={() => setShowAll(true)}
              className="text-xs font-medium text-primary hover:text-primary/80 transition-colors min-h-[44px] flex items-center"
            >
              View all {upcomingPayments.length} payments →
            </button>
          ) : (
            <Link to="/transactions" className="text-xs font-medium text-primary hover:text-primary/80 transition-colors min-h-[44px] flex items-center">
              View all →
            </Link>
          )}
          {hasDebt && (
            <Link to="/debt" className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors min-h-[44px] flex items-center">
              Debt payments →
            </Link>
          )}
        </div>
      </div>

      <ResponsiveModal
        open={showAll}
        onOpenChange={setShowAll}
        title="Upcoming Payments"
        description={`${upcomingPayments.length} payments · Total: ${formatMoney(total)}`}
      >
        <div className="space-y-1">
          {upcomingPayments.map((payment, i) => (
            <PaymentRow key={i} payment={payment} />
          ))}
        </div>
      </ResponsiveModal>

      <CrudFormModal
        open={showAdd}
        onOpenChange={setShowAdd}
        title="Recurring Payment"
        fields={recurringPaymentFields}
        onSave={(values) => {
          console.log("[UpcomingPayments] Added:", values);
        }}
      />
    </>
  );
};

export default UpcomingPayments;
