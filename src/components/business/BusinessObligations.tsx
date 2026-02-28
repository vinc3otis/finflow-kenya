import { useState } from "react";
import { businessObligations, formatKES, type BusinessObligation } from "@/data/businessFinanceMockData";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Check, Pencil, Plus, AlertTriangle } from "lucide-react";

const today = new Date(2025, 1, 25);

const getDaysUntilDue = (dueDate: string): number => {
  const due = new Date(dueDate);
  return Math.floor((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
};

const categoryColors: Record<string, string> = {
  Payroll: "badge-info",
  Rent: "badge-warning",
  Supplier: "badge-positive",
  Tax: "badge-danger",
  Loan: "badge-warning",
  Other: "badge-info",
};

const BusinessObligations = () => {
  const [obligations, setObligations] = useState<BusinessObligation[]>(businessObligations);

  const pending = obligations.filter((o) => o.status !== "paid");
  const next7 = pending.filter((o) => {
    const d = getDaysUntilDue(o.dueDate);
    return d >= 0 && d <= 7;
  });
  const next7Total = next7.reduce((s, o) => s + o.amount, 0);

  const markPaid = (id: string) => {
    setObligations((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: "paid" as const } : o))
    );
  };

  return (
    <div className="finance-card animate-fade-in" style={{ animationDelay: "1000ms" }}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="section-title">Obligations & Payables</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Upcoming payments — next 30 days</p>
        </div>
        <Button size="sm" className="gap-1.5">
          <Plus className="w-3.5 h-3.5" />
          Add Obligation
        </Button>
      </div>

      {/* Next 7 days summary */}
      {next7.length > 0 && (
        <div className="rounded-xl border border-[hsl(var(--finance-warning))]/30 bg-[hsl(var(--finance-warning-muted))]/30 p-4 mb-4 flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-[hsl(var(--finance-warning))] shrink-0" />
          <div>
            <p className="text-sm font-semibold">
              {next7.length} obligation{next7.length > 1 ? "s" : ""} due in 7 days
            </p>
            <p className="text-xs text-muted-foreground">
              Total: <span className="font-mono font-semibold text-foreground">{formatKES(next7Total)}</span>
            </p>
          </div>
        </div>
      )}

      {pending.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-muted-foreground text-sm">All obligations are paid. 🎉</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pending
                .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
                .map((obl) => {
                  const daysLeft = getDaysUntilDue(obl.dueDate);
                  const isOverdue = daysLeft < 0;
                  const isDueSoon = daysLeft >= 0 && daysLeft <= 7;
                  return (
                    <TableRow
                      key={obl.id}
                      className={
                        isOverdue
                          ? "bg-[hsl(var(--finance-danger-muted))]/30"
                          : isDueSoon
                          ? "bg-[hsl(var(--finance-warning-muted))]/20"
                          : ""
                      }
                    >
                      <TableCell>
                        <div>
                          <span className="font-medium">{obl.name}</span>
                          {obl.note && (
                            <span className="block text-[10px] text-muted-foreground">{obl.note}</span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className={categoryColors[obl.category] || "badge-info"}>
                          {obl.category}
                        </span>
                      </TableCell>
                      <TableCell className="text-right font-mono">{formatKES(obl.amount)}</TableCell>
                      <TableCell className="text-sm">{obl.dueDate}</TableCell>
                      <TableCell>
                        {isOverdue ? (
                          <span className="badge-danger">{Math.abs(daysLeft)}d overdue</span>
                        ) : isDueSoon ? (
                          <span className="badge-warning">Due in {daysLeft}d</span>
                        ) : (
                          <span className="badge-info">In {daysLeft}d</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center justify-end gap-1">
                          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => markPaid(obl.id)} title="Mark Paid">
                            <Check className="w-3.5 h-3.5" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-7 w-7" title="Edit">
                            <Pencil className="w-3.5 h-3.5" />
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

export default BusinessObligations;
