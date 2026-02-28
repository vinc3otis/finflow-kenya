import { useState } from "react";
import { businessInvoices, formatKES, type BusinessInvoice } from "@/data/businessFinanceMockData";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Send, Check, Eye } from "lucide-react";

const today = new Date(2025, 1, 25);

const getDaysOverdue = (dueDate: string): number => {
  const due = new Date(dueDate);
  const diff = Math.floor((today.getTime() - due.getTime()) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
};

const getDaysUntilDue = (dueDate: string): number => {
  const due = new Date(dueDate);
  return Math.floor((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
};

type Filter = "all" | "overdue" | "due7";

const BusinessReceivables = () => {
  const [invoices, setInvoices] = useState<BusinessInvoice[]>(businessInvoices);
  const [filter, setFilter] = useState<Filter>("all");

  const unpaidInvoices = invoices.filter((inv) => inv.status !== "paid");

  const filtered = unpaidInvoices.filter((inv) => {
    if (filter === "overdue") return getDaysOverdue(inv.dueDate) > 0;
    if (filter === "due7") {
      const d = getDaysUntilDue(inv.dueDate);
      return d >= 0 && d <= 7;
    }
    return true;
  });

  const totalReceivable = unpaidInvoices.reduce((s, inv) => s + (inv.amount - inv.paidAmount), 0);
  const overdueCount = unpaidInvoices.filter((inv) => getDaysOverdue(inv.dueDate) > 0).length;

  const markPaid = (id: string) => {
    setInvoices((prev) =>
      prev.map((inv) =>
        inv.id === id ? { ...inv, status: "paid" as const, paidAmount: inv.amount } : inv
      )
    );
  };

  const filters: { key: Filter; label: string }[] = [
    { key: "all", label: "All Unpaid" },
    { key: "due7", label: "Due in 7 Days" },
    { key: "overdue", label: "Overdue" },
  ];

  return (
    <div className="finance-card animate-fade-in" style={{ animationDelay: "900ms" }}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="section-title">Receivables</h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Total: <span className="font-mono font-semibold text-foreground">{formatKES(totalReceivable)}</span>
            {overdueCount > 0 && (
              <> · <span className="text-[hsl(var(--finance-danger))]">{overdueCount} overdue</span></>
            )}
          </p>
        </div>
        <div className="flex gap-1">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                filter === f.key
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-muted-foreground text-sm">No invoices in this view.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Invoice #</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((inv) => {
                const overdue = getDaysOverdue(inv.dueDate);
                const isOverdue = overdue > 0;
                return (
                  <TableRow
                    key={inv.id}
                    className={isOverdue ? "bg-[hsl(var(--finance-danger-muted))]/30" : ""}
                  >
                    <TableCell className="font-medium">{inv.customer}</TableCell>
                    <TableCell className="font-mono text-xs">{inv.invoiceNo}</TableCell>
                    <TableCell className="text-right font-mono">
                      {formatKES(inv.amount - inv.paidAmount)}
                      {inv.status === "partial" && (
                        <span className="block text-[10px] text-muted-foreground">
                          of {formatKES(inv.amount)}
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-sm">{inv.dueDate}</TableCell>
                    <TableCell>
                      {isOverdue ? (
                        <span className="badge-danger">{overdue}d overdue</span>
                      ) : inv.status === "partial" ? (
                        <span className="badge-warning">Partial</span>
                      ) : (
                        <span className="badge-info">Unpaid</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => markPaid(inv.id)} title="Mark Paid">
                          <Check className="w-3.5 h-3.5" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7" title="Send Reminder">
                          <Send className="w-3.5 h-3.5" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7" title="View Details">
                          <Eye className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
};

export default BusinessReceivables;
