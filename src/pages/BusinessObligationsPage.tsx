import { useState } from "react";
import TopNav, { MobileBottomNav } from "@/components/dashboard/TopNav";
import { businessObligations, formatKES, type BusinessObligation, type ObligationCategory, type ObligationStatus } from "@/data/businessFinanceMockData";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Check, Pencil } from "lucide-react";
import RowActionsMenu from "@/components/crud/RowActionsMenu";
import { obligationFields } from "@/components/crud/formConfigs";

const today = new Date(2025, 1, 25);
const getDaysUntilDue = (dueDate: string): number => {
  const due = new Date(dueDate);
  return Math.floor((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
};

const categoryOptions: ObligationCategory[] = ["Payroll", "Rent", "Supplier", "Tax", "Loan", "Other"];

const categoryColors: Record<string, string> = {
  Payroll: "badge-info",
  Rent: "badge-warning",
  Supplier: "badge-positive",
  Tax: "badge-danger",
  Loan: "badge-warning",
  Other: "badge-info",
};

type ViewFilter = "upcoming" | "overdue" | "paid";

const BusinessObligationsPage = () => {
  const [obligations, setObligations] = useState<BusinessObligation[]>(businessObligations);
  const [viewFilter, setViewFilter] = useState<ViewFilter>("upcoming");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", category: "Supplier" as ObligationCategory, amount: "", dueDate: "", recurrence: "", note: "" });

  const filtered = obligations.filter((o) => {
    if (viewFilter === "paid") return o.status === "paid";
    if (viewFilter === "overdue") return o.status !== "paid" && getDaysUntilDue(o.dueDate) < 0;
    return o.status !== "paid" && getDaysUntilDue(o.dueDate) >= 0;
  });

  const markPaid = (id: string) => {
    setObligations((prev) => prev.map((o) => (o.id === id ? { ...o, status: "paid" as const } : o)));
  };

  const addObligation = () => {
    if (!form.name || !form.amount || !form.dueDate) return;
    const newObl: BusinessObligation = {
      id: `obl-${Date.now()}`,
      name: form.name,
      category: form.category,
      amount: Number(form.amount),
      dueDate: form.dueDate,
      status: "pending",
      recurrence: form.recurrence === "monthly" ? "monthly" : form.recurrence === "quarterly" ? "quarterly" : form.recurrence === "annual" ? "annual" : undefined,
      note: form.note,
    };
    setObligations([newObl, ...obligations]);
    setOpen(false);
    setForm({ name: "", category: "Supplier", amount: "", dueDate: "", recurrence: "", note: "" });
  };

  const tabs: { key: ViewFilter; label: string }[] = [
    { key: "upcoming", label: "Upcoming" },
    { key: "overdue", label: "Overdue" },
    { key: "paid", label: "Paid" },
  ];

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      <TopNav />
      <main className="container mx-auto px-4 py-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h1 className="text-xl font-bold">Obligations</h1>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-1.5">
                <Plus className="w-3.5 h-3.5" />
                Add Obligation
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>New Obligation</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-2">
                <div>
                  <Label className="text-xs">Name</Label>
                  <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Obligation name" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-xs">Category</Label>
                    <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v as ObligationCategory })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {categoryOptions.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="text-xs">Amount (KES)</Label>
                    <Input type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="0" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-xs">Due Date</Label>
                    <Input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
                  </div>
                  <div>
                    <Label className="text-xs">Recurrence</Label>
                    <Select value={form.recurrence} onValueChange={(v) => setForm({ ...form, recurrence: v })}>
                      <SelectTrigger><SelectValue placeholder="None" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">None</SelectItem>
                        <SelectItem value="monthly">Monthly</SelectItem>
                        <SelectItem value="quarterly">Quarterly</SelectItem>
                        <SelectItem value="annual">Annual</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label className="text-xs">Note</Label>
                  <Input value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="Optional note..." />
                </div>
                <Button onClick={addObligation} className="w-full">Add Obligation</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="flex gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setViewFilter(tab.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                viewFilter === tab.key
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="finance-card">
          {filtered.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground text-sm">
                {viewFilter === "paid" ? "No paid obligations yet." : viewFilter === "overdue" ? "No overdue obligations. 🎉" : "No upcoming obligations. Add one to start tracking."}
              </p>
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
                    {viewFilter !== "paid" && <TableHead className="text-right">Actions</TableHead>}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered
                    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
                    .map((obl) => {
                      const daysLeft = getDaysUntilDue(obl.dueDate);
                      return (
                        <TableRow key={obl.id}>
                          <TableCell>
                            <span className="font-medium">{obl.name}</span>
                            {obl.note && <span className="block text-[10px] text-muted-foreground">{obl.note}</span>}
                          </TableCell>
                          <TableCell><span className={categoryColors[obl.category]}>{obl.category}</span></TableCell>
                          <TableCell className="text-right font-mono">{formatKES(obl.amount)}</TableCell>
                          <TableCell className="text-sm">{obl.dueDate}</TableCell>
                          <TableCell>
                            {obl.status === "paid" ? (
                              <span className="badge-positive">Paid</span>
                            ) : daysLeft < 0 ? (
                              <span className="badge-danger">{Math.abs(daysLeft)}d overdue</span>
                            ) : daysLeft <= 7 ? (
                              <span className="badge-warning">Due in {daysLeft}d</span>
                            ) : (
                              <span className="badge-info">In {daysLeft}d</span>
                            )}
                          </TableCell>
                          {viewFilter !== "paid" && (
                            <TableCell>
                              <div className="flex items-center justify-end gap-1">
                                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => markPaid(obl.id)}><Check className="w-3.5 h-3.5" /></Button>
                                <RowActionsMenu
                                  entityName="Obligation"
                                  fields={obligationFields}
                                  values={obl}
                                  onSave={(vals) => setObligations((prev) => prev.map((o) => o.id === obl.id ? { ...o, ...vals } : o))}
                                  onDelete={() => setObligations((prev) => prev.filter((o) => o.id !== obl.id))}
                                />
                              </div>
                            </TableCell>
                          )}
                        </TableRow>
                      );
                    })}
                </TableBody>
              </Table>
            </div>
          )}
        </div>
      </main>
      <MobileBottomNav />
    </div>
  );
};

export default BusinessObligationsPage;
