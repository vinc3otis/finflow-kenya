import { useState } from "react";
import TopNav, { MobileBottomNav } from "@/components/dashboard/TopNav";
import { businessInvoices, formatKES, type BusinessInvoice, type InvoiceStatus } from "@/data/businessFinanceMockData";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus } from "lucide-react";
import RowActionsMenu from "@/components/crud/RowActionsMenu";
import { invoiceFields } from "@/components/crud/formConfigs";

const today = new Date(2025, 1, 25);

const getDaysOverdue = (dueDate: string): number => {
  const due = new Date(dueDate);
  const diff = Math.floor((today.getTime() - due.getTime()) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
};

type AgingFilter = "all" | "0-30" | "31-60" | "60+";

const BusinessInvoices = () => {
  const [invoices, setInvoices] = useState<BusinessInvoice[]>(businessInvoices);
  const [aging, setAging] = useState<AgingFilter>("all");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ customer: "", invoiceNo: "", amount: "", dueDate: "", status: "unpaid" as InvoiceStatus });

  const filtered = invoices.filter((inv) => {
    if (aging === "all") return true;
    const overdue = getDaysOverdue(inv.dueDate);
    if (inv.status === "paid") return false;
    if (aging === "0-30") return overdue >= 0 && overdue <= 30;
    if (aging === "31-60") return overdue > 30 && overdue <= 60;
    if (aging === "60+") return overdue > 60;
    return true;
  });

  const addInvoice = () => {
    if (!form.customer || !form.amount || !form.dueDate) return;
    const newInv: BusinessInvoice = {
      id: `inv-${Date.now()}`,
      customer: form.customer,
      invoiceNo: form.invoiceNo || `INV-${Date.now()}`,
      amount: Number(form.amount),
      paidAmount: 0,
      dueDate: form.dueDate,
      status: form.status,
    };
    setInvoices([newInv, ...invoices]);
    setOpen(false);
    setForm({ customer: "", invoiceNo: "", amount: "", dueDate: "", status: "unpaid" });
  };

  const agingTabs: { key: AgingFilter; label: string }[] = [
    { key: "all", label: "All" },
    { key: "0-30", label: "0–30 days" },
    { key: "31-60", label: "31–60 days" },
    { key: "60+", label: "60+" },
  ];

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      <TopNav />
      <main className="container mx-auto px-4 py-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h1 className="text-xl font-bold">Invoices</h1>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-1.5">
                <Plus className="w-3.5 h-3.5" />
                Add Invoice
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>New Invoice</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-2">
                <div>
                  <Label className="text-xs">Customer</Label>
                  <Input value={form.customer} onChange={(e) => setForm({ ...form, customer: e.target.value })} placeholder="Customer name" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-xs">Invoice #</Label>
                    <Input value={form.invoiceNo} onChange={(e) => setForm({ ...form, invoiceNo: e.target.value })} placeholder="INV-XXXX" />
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
                    <Label className="text-xs">Status</Label>
                    <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v as InvoiceStatus })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="unpaid">Unpaid</SelectItem>
                        <SelectItem value="paid">Paid</SelectItem>
                        <SelectItem value="partial">Partial</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Button onClick={addInvoice} className="w-full">Add Invoice</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Aging tabs */}
        <div className="flex gap-1">
          {agingTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setAging(tab.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                aging === tab.key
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
              <p className="text-muted-foreground text-sm">No invoices yet. Add your first invoice to start tracking receivables.</p>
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
                    <TableHead className="w-10"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((inv) => {
                    const overdue = getDaysOverdue(inv.dueDate);
                    return (
                      <TableRow key={inv.id} className={overdue > 0 && inv.status !== "paid" ? "bg-[hsl(var(--finance-danger-muted))]/30" : ""}>
                        <TableCell className="font-medium">{inv.customer}</TableCell>
                        <TableCell className="font-mono text-xs">{inv.invoiceNo}</TableCell>
                        <TableCell className="text-right font-mono">{formatKES(inv.amount)}</TableCell>
                        <TableCell className="text-sm">{inv.dueDate}</TableCell>
                        <TableCell>
                          {inv.status === "paid" ? (
                            <span className="badge-positive">Paid</span>
                          ) : inv.status === "partial" ? (
                            <span className="badge-warning">Partial</span>
                          ) : overdue > 0 ? (
                            <span className="badge-danger">{overdue}d overdue</span>
                          ) : (
                            <span className="badge-info">Unpaid</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <RowActionsMenu
                            entityName="Invoice"
                            fields={invoiceFields}
                            values={inv}
                            onSave={(vals) => setInvoices((prev) => prev.map((i) => i.id === inv.id ? { ...i, ...vals } : i))}
                            onDelete={() => setInvoices((prev) => prev.filter((i) => i.id !== inv.id))}
                          />
                        </TableCell>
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

export default BusinessInvoices;
