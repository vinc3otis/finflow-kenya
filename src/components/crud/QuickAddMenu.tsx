import { useState } from "react";
import { Plus, DollarSign, ShoppingCart, Target, CalendarClock, CreditCard, PiggyBank, Receipt, FileText, Package, Users, Landmark } from "lucide-react";
import ResponsiveModal from "@/components/ui/ResponsiveModal";
import CrudFormModal from "./CrudFormModal";
import {
  incomeFields, expenseFields, budgetFields, recurringPaymentFields,
  debtFields, goalFields, businessRevenueFields, businessExpenseFields,
  invoiceFields, obligationFields, inventoryFields, payrollFields, taxFields,
} from "./formConfigs";
import { useLocation } from "react-router-dom";

interface QuickAction {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
  fields: any[];
  entityName: string;
}

const personalActions: QuickAction[] = [
  { id: "income", label: "Add Income", icon: DollarSign, fields: incomeFields, entityName: "Income" },
  { id: "expense", label: "Add Expense", icon: ShoppingCart, fields: expenseFields, entityName: "Expense" },
  { id: "budget", label: "Add Budget", icon: Target, fields: budgetFields, entityName: "Budget" },
  { id: "recurring", label: "Add Recurring Payment", icon: CalendarClock, fields: recurringPaymentFields, entityName: "Recurring Payment" },
  { id: "debt", label: "Add Debt", icon: CreditCard, fields: debtFields, entityName: "Debt" },
  { id: "goal", label: "Add Savings Goal", icon: PiggyBank, fields: goalFields, entityName: "Goal" },
];

const businessActions: QuickAction[] = [
  { id: "biz-revenue", label: "Add Revenue", icon: DollarSign, fields: businessRevenueFields, entityName: "Revenue" },
  { id: "biz-expense", label: "Add Expense", icon: ShoppingCart, fields: businessExpenseFields, entityName: "Business Expense" },
  { id: "biz-invoice", label: "Add Invoice", icon: FileText, fields: invoiceFields, entityName: "Invoice" },
  { id: "biz-obligation", label: "Add Obligation", icon: Receipt, fields: obligationFields, entityName: "Obligation" },
  { id: "biz-inventory", label: "Add Inventory Item", icon: Package, fields: inventoryFields, entityName: "Inventory Item" },
  { id: "biz-payroll", label: "Add Employee", icon: Users, fields: payrollFields, entityName: "Employee" },
  { id: "biz-tax", label: "Add Tax Obligation", icon: Landmark, fields: taxFields, entityName: "Tax Obligation" },
];

interface QuickAddMenuProps {
  variant: "topnav" | "fab" | "inline";
}

const QuickAddMenu = ({ variant }: QuickAddMenuProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeForm, setActiveForm] = useState<QuickAction | null>(null);
  const location = useLocation();
  const isBusiness = location.pathname.startsWith("/business");

  const actions = isBusiness ? businessActions : personalActions;

  const handleActionClick = (action: QuickAction) => {
    setMenuOpen(false);
    setActiveForm(action);
  };

  const handleSave = (values: Record<string, any>) => {
    // Runtime local persistence for dev testing (non-Brian users)
    try {
      const authRaw = localStorage.getItem("fintracker-auth");
      const auth = authRaw ? JSON.parse(authRaw) : null;
      const email = auth?.state?.user?.email || "anonymous";
      const key = `fintracker-runtime-data-v1:${email}`;
      const raw = localStorage.getItem(key);
      const data = raw ? JSON.parse(raw) : { transactions: [], budgets: [], recurring: [], debts: [], goals: [] };

      const now = new Date().toISOString().slice(0, 10);
      if (activeForm?.id === "income" || activeForm?.id === "expense") {
        data.transactions.unshift({
          id: `tx-${Date.now()}`,
          type: activeForm.id === "income" ? "income" : "expense",
          amount: Number(values.amount || 0),
          date: values.date || now,
          category: values.category || (activeForm.id === "income" ? "Income" : "Expense"),
          account: values.account || "M-Pesa",
          note: values.note || "",
          vendor: values.vendor || "",
        });
      }
      if (activeForm?.id === "budget") {
        data.budgets.unshift({
          category: values.category || "General",
          budget: Number(values.budget || values.amount || 0),
          spent: Number(values.spent || 0),
          status: "on-track",
        });
      }

      localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
      console.error("[QuickAdd] runtime save failed", e);
    }

    console.log(`[QuickAdd] Created ${activeForm?.entityName}:`, values);
    window.location.reload();
  };

  if (variant === "fab") {
    return (
      <>
        <button
          onClick={() => setMenuOpen(true)}
          className="fixed bottom-20 right-4 z-40 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center hover:bg-primary/90 transition-colors md:hidden"
          aria-label="Quick add"
        >
          <Plus className="w-6 h-6" />
        </button>

        <ResponsiveModal
          open={menuOpen}
          onOpenChange={setMenuOpen}
          title="Quick Add"
          description={isBusiness ? "Add business data" : "Add personal data"}
        >
          <div className="grid grid-cols-1 gap-1">
            {actions.map((action) => (
              <button
                key={action.id}
                onClick={() => handleActionClick(action)}
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-muted transition-colors text-left min-h-[44px]"
              >
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <action.icon className="w-4.5 h-4.5 text-primary" />
                </div>
                <span className="text-sm font-medium">{action.label}</span>
              </button>
            ))}
          </div>
        </ResponsiveModal>

        {activeForm && (
          <CrudFormModal
            open={!!activeForm}
            onOpenChange={(open) => !open && setActiveForm(null)}
            title={activeForm.entityName}
            fields={activeForm.fields}
            onSave={handleSave}
          />
        )}
      </>
    );
  }

  // Inline variant — centered outlined green button
  if (variant === "inline") {
    return (
      <>
        <button
          id="quick-add-inline"
          onClick={() => setMenuOpen(true)}
          className="w-full max-w-2xl mx-auto flex items-center justify-center gap-2 border-2 border-primary text-primary bg-transparent hover:bg-primary/10 px-4 py-3 rounded-xl text-sm font-medium transition-colors min-h-[48px] md:min-h-[48px]"
        >
          <Plus className="w-4 h-4" />
          Add
        </button>

        <ResponsiveModal
          open={menuOpen}
          onOpenChange={setMenuOpen}
          title="Quick Add"
          description="Add personal data"
        >
          <div className="grid grid-cols-1 gap-1">
            {actions.map((action) => (
              <button
                key={action.id}
                onClick={() => handleActionClick(action)}
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-muted transition-colors text-left min-h-[44px]"
              >
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <action.icon className="w-4.5 h-4.5 text-primary" />
                </div>
                <span className="text-sm font-medium">{action.label}</span>
              </button>
            ))}
          </div>
        </ResponsiveModal>

        {activeForm && (
          <CrudFormModal
            open={!!activeForm}
            onOpenChange={(open) => !open && setActiveForm(null)}
            title={activeForm.entityName}
            fields={activeForm.fields}
            onSave={handleSave}
          />
        )}
      </>
    );
  }

  // TopNav variant
  return (
    <>
      <button
        onClick={() => setMenuOpen(true)}
        className="hidden md:flex items-center gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground px-3 py-1.5 rounded-lg text-xs font-medium transition-colors min-h-[32px]"
      >
        <Plus className="w-3.5 h-3.5" />
        Add
      </button>

      <ResponsiveModal
        open={menuOpen}
        onOpenChange={setMenuOpen}
        title="Quick Add"
        description={isBusiness ? "Add business data" : "Add personal data"}
      >
        <div className="grid grid-cols-1 gap-1">
          {actions.map((action) => (
            <button
              key={action.id}
              onClick={() => handleActionClick(action)}
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-muted transition-colors text-left min-h-[44px]"
            >
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <action.icon className="w-4.5 h-4.5 text-primary" />
              </div>
              <span className="text-sm font-medium">{action.label}</span>
            </button>
          ))}
        </div>
      </ResponsiveModal>

      {activeForm && (
        <CrudFormModal
          open={!!activeForm}
          onOpenChange={(open) => !open && setActiveForm(null)}
          title={activeForm.entityName}
          fields={activeForm.fields}
          onSave={handleSave}
        />
      )}
    </>
  );
};

export default QuickAddMenu;
