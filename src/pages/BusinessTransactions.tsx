import { useState } from "react";
import TopNav, { MobileBottomNav } from "@/components/dashboard/TopNav";
import { businessTransactions, formatKES, type BusinessTransaction, type TransactionType } from "@/data/businessFinanceMockData";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus } from "lucide-react";
import RowActionsMenu from "@/components/crud/RowActionsMenu";
import { businessRevenueFields, businessExpenseFields } from "@/components/crud/formConfigs";

const categories = ["Customer Payment", "Supplier", "Rent", "Transport", "Utilities", "Office", "Payroll", "Tax", "Loan", "M-Pesa Charges", "Insurance", "Maintenance", "Other"];
const accounts = ["KCB Business Account", "M-Pesa Business Till", "Petty Cash"];

const BusinessTransactions = () => {
  const [transactions, setTransactions] = useState<BusinessTransaction[]>(businessTransactions);
  const [filterCat, setFilterCat] = useState("all");
  const [filterAccount, setFilterAccount] = useState("all");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ type: "income" as TransactionType, amount: "", date: "", account: accounts[0], category: categories[0], note: "" });

  const filtered = transactions.filter((tx) => {
    if (filterCat !== "all" && tx.category !== filterCat) return false;
    if (filterAccount !== "all" && tx.account !== filterAccount) return false;
    return true;
  });

  const addTransaction = () => {
    if (!form.amount || !form.date) return;
    const newTx: BusinessTransaction = {
      id: `tx-${Date.now()}`,
      type: form.type,
      amount: Number(form.amount),
      date: form.date,
      account: form.account,
      category: form.category,
      note: form.note,
    };
    setTransactions([newTx, ...transactions]);
    setOpen(false);
    setForm({ type: "income", amount: "", date: "", account: accounts[0], category: categories[0], note: "" });
  };

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      <TopNav />
      <main className="container mx-auto px-4 py-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h1 className="text-xl font-bold">Transactions</h1>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-1.5">
                <Plus className="w-3.5 h-3.5" />
                Add Transaction
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>New Transaction</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-2">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-xs">Type</Label>
                    <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v as TransactionType })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="income">Income</SelectItem>
                        <SelectItem value="expense">Expense</SelectItem>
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
                    <Label className="text-xs">Date</Label>
                    <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                  </div>
                  <div>
                    <Label className="text-xs">Account</Label>
                    <Select value={form.account} onValueChange={(v) => setForm({ ...form, account: v })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {accounts.map((a) => <SelectItem key={a} value={a}>{a}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label className="text-xs">Category</Label>
                  <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {categories.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-xs">Note</Label>
                  <Input value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="Description..." />
                </div>
                <Button onClick={addTransaction} className="w-full">Add Transaction</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3">
          <Select value={filterCat} onValueChange={setFilterCat}>
            <SelectTrigger className="w-[180px]"><SelectValue placeholder="Category" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={filterAccount} onValueChange={setFilterAccount}>
            <SelectTrigger className="w-[200px]"><SelectValue placeholder="Account" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Accounts</SelectItem>
              {accounts.map((a) => <SelectItem key={a} value={a}>{a}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        <div className="finance-card">
          {filtered.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground text-sm">No transactions found. Add your first transaction to get started.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                 <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead>Account</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Note</TableHead>
                    <TableHead className="w-10"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((tx) => (
                    <TableRow key={tx.id}>
                      <TableCell className="text-sm">{tx.date}</TableCell>
                      <TableCell>
                        <span className={tx.type === "income" ? "badge-positive" : "badge-danger"}>
                          {tx.type === "income" ? "Income" : "Expense"}
                        </span>
                      </TableCell>
                      <TableCell className="text-right font-mono">{formatKES(tx.amount)}</TableCell>
                      <TableCell className="text-sm">{tx.account}</TableCell>
                      <TableCell className="text-sm">{tx.category}</TableCell>
                      <TableCell className="text-sm text-muted-foreground max-w-[200px] truncate">{tx.note}</TableCell>
                      <TableCell>
                        <RowActionsMenu
                          entityName="Transaction"
                          fields={tx.type === "income" ? businessRevenueFields : businessExpenseFields}
                          values={tx}
                          onSave={(vals) => setTransactions((prev) => prev.map((t) => t.id === tx.id ? { ...t, ...vals } : t))}
                          onDelete={() => setTransactions((prev) => prev.filter((t) => t.id !== tx.id))}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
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

export default BusinessTransactions;
