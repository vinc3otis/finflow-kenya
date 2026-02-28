// SME Business Finance Mock Data — Kenyan context (KES)
import { addDays, subDays, format } from "date-fns";

const today = new Date(2025, 1, 25); // Feb 25, 2025

export const businessProfile = {
  name: "Kipchoge Fresh Supplies",
  owner: "Brian Kipchoge",
  avatar: "KF",
};

// --- ACCOUNTS ---
export interface BusinessAccount {
  id: string;
  name: string;
  type: "bank" | "mobile_money" | "cash";
  balance: number;
}

export const businessAccounts: BusinessAccount[] = [
  { id: "acc-1", name: "KCB Business Account", type: "bank", balance: 485_000 },
  { id: "acc-2", name: "M-Pesa Business Till", type: "mobile_money", balance: 132_400 },
  { id: "acc-3", name: "Petty Cash", type: "cash", balance: 18_600 },
];

// --- TRANSACTIONS ---
export type TransactionType = "income" | "expense";
export interface BusinessTransaction {
  id: string;
  type: TransactionType;
  amount: number;
  date: string;
  account: string;
  category: string;
  note: string;
}

export const businessTransactions: BusinessTransaction[] = [
  { id: "tx-01", type: "income", amount: 78_000, date: "2025-02-24", account: "M-Pesa Business Till", category: "Customer Payment", note: "Nairobi Hospital canteen order" },
  { id: "tx-02", type: "income", amount: 145_000, date: "2025-02-22", account: "KCB Business Account", category: "Customer Payment", note: "Tuskys wholesale supply" },
  { id: "tx-03", type: "expense", amount: 62_000, date: "2025-02-22", account: "KCB Business Account", category: "Supplier", note: "Meru fresh produce supplier" },
  { id: "tx-04", type: "income", amount: 34_500, date: "2025-02-20", account: "M-Pesa Business Till", category: "Customer Payment", note: "Walk-in customers daily" },
  { id: "tx-05", type: "expense", amount: 45_000, date: "2025-02-20", account: "KCB Business Account", category: "Rent", note: "Warehouse rent - March" },
  { id: "tx-06", type: "expense", amount: 8_500, date: "2025-02-19", account: "M-Pesa Business Till", category: "Transport", note: "Delivery fuel & driver" },
  { id: "tx-07", type: "income", amount: 92_000, date: "2025-02-18", account: "KCB Business Account", category: "Customer Payment", note: "Java House weekly supply" },
  { id: "tx-08", type: "expense", amount: 15_200, date: "2025-02-17", account: "M-Pesa Business Till", category: "Utilities", note: "KPLC electricity" },
  { id: "tx-09", type: "expense", amount: 3_800, date: "2025-02-16", account: "Petty Cash", category: "Office", note: "Stationery & printing" },
  { id: "tx-10", type: "income", amount: 56_000, date: "2025-02-15", account: "M-Pesa Business Till", category: "Customer Payment", note: "Kenyatta Market vendors" },
  { id: "tx-11", type: "expense", amount: 168_000, date: "2025-02-14", account: "KCB Business Account", category: "Payroll", note: "Staff salaries February" },
  { id: "tx-12", type: "expense", amount: 22_500, date: "2025-02-13", account: "KCB Business Account", category: "Tax", note: "PAYE January" },
  { id: "tx-13", type: "income", amount: 28_000, date: "2025-02-12", account: "M-Pesa Business Till", category: "Customer Payment", note: "Counter sales" },
  { id: "tx-14", type: "expense", amount: 48_000, date: "2025-02-10", account: "KCB Business Account", category: "Supplier", note: "Packaging materials bulk" },
  { id: "tx-15", type: "income", amount: 112_000, date: "2025-02-08", account: "KCB Business Account", category: "Customer Payment", note: "Sarova Hotel monthly" },
  { id: "tx-16", type: "expense", amount: 6_500, date: "2025-02-07", account: "Petty Cash", category: "Maintenance", note: "Fridge repair" },
  { id: "tx-17", type: "expense", amount: 4_200, date: "2025-02-06", account: "M-Pesa Business Till", category: "M-Pesa Charges", note: "Transaction fees" },
  { id: "tx-18", type: "income", amount: 67_000, date: "2025-02-04", account: "KCB Business Account", category: "Customer Payment", note: "Carrefour restock" },
  { id: "tx-19", type: "expense", amount: 12_000, date: "2025-02-03", account: "KCB Business Account", category: "Insurance", note: "Business insurance premium" },
  { id: "tx-20", type: "expense", amount: 25_000, date: "2025-02-01", account: "KCB Business Account", category: "Loan", note: "KCB business loan repayment" },
];

// --- INVOICES ---
export type InvoiceStatus = "unpaid" | "paid" | "partial";
export interface BusinessInvoice {
  id: string;
  customer: string;
  invoiceNo: string;
  amount: number;
  paidAmount: number;
  dueDate: string;
  status: InvoiceStatus;
}

export const businessInvoices: BusinessInvoice[] = [
  { id: "inv-1", customer: "Java House Ltd", invoiceNo: "INV-2025-041", amount: 92_000, paidAmount: 92_000, dueDate: "2025-02-15", status: "paid" },
  { id: "inv-2", customer: "Nairobi Hospital", invoiceNo: "INV-2025-042", amount: 78_000, paidAmount: 0, dueDate: "2025-03-05", status: "unpaid" },
  { id: "inv-3", customer: "Sarova Hotel", invoiceNo: "INV-2025-038", amount: 145_000, paidAmount: 80_000, dueDate: "2025-02-20", status: "partial" },
  { id: "inv-4", customer: "Tuskys Supermarket", invoiceNo: "INV-2025-039", amount: 210_000, paidAmount: 0, dueDate: "2025-01-25", status: "unpaid" }, // overdue
  { id: "inv-5", customer: "Carrefour Kenya", invoiceNo: "INV-2025-043", amount: 67_000, paidAmount: 67_000, dueDate: "2025-02-10", status: "paid" },
  { id: "inv-6", customer: "Kenyatta Market Vendors", invoiceNo: "INV-2025-044", amount: 42_000, paidAmount: 0, dueDate: "2025-03-01", status: "unpaid" },
  { id: "inv-7", customer: "Hilton Nairobi", invoiceNo: "INV-2025-035", amount: 156_000, paidAmount: 0, dueDate: "2025-01-15", status: "unpaid" }, // overdue
  { id: "inv-8", customer: "Quickmart", invoiceNo: "INV-2025-045", amount: 38_500, paidAmount: 0, dueDate: "2025-03-10", status: "unpaid" },
];

// --- OBLIGATIONS ---
export type ObligationStatus = "pending" | "paid" | "overdue";
export type ObligationCategory = "Payroll" | "Rent" | "Supplier" | "Tax" | "Loan" | "Other";
export interface BusinessObligation {
  id: string;
  name: string;
  category: ObligationCategory;
  amount: number;
  dueDate: string;
  status: ObligationStatus;
  recurrence?: "monthly" | "quarterly" | "annual";
  note: string;
}

export const businessObligations: BusinessObligation[] = [
  { id: "obl-1", name: "Staff Salaries (March)", category: "Payroll", amount: 168_000, dueDate: "2025-03-01", status: "pending", recurrence: "monthly", note: "5 employees" },
  { id: "obl-2", name: "Warehouse Rent", category: "Rent", amount: 45_000, dueDate: "2025-03-05", status: "pending", recurrence: "monthly", note: "Industrial Area unit" },
  { id: "obl-3", name: "Meru Produce Supplier", category: "Supplier", amount: 85_000, dueDate: "2025-02-28", status: "pending", note: "Weekly fresh stock" },
  { id: "obl-4", name: "KRA VAT (Feb)", category: "Tax", amount: 89_100, dueDate: "2025-03-20", status: "pending", recurrence: "monthly", note: "16% VAT return" },
  { id: "obl-5", name: "PAYE (Feb)", category: "Tax", amount: 28_400, dueDate: "2025-03-09", status: "pending", recurrence: "monthly", note: "Employee tax" },
  { id: "obl-6", name: "NHIF Contributions", category: "Tax", amount: 5_100, dueDate: "2025-03-09", status: "pending", recurrence: "monthly", note: "Staff NHIF" },
  { id: "obl-7", name: "NSSF Contributions", category: "Tax", amount: 4_320, dueDate: "2025-03-09", status: "pending", recurrence: "monthly", note: "Staff NSSF" },
  { id: "obl-8", name: "KCB Business Loan", category: "Loan", amount: 25_000, dueDate: "2025-03-01", status: "pending", recurrence: "monthly", note: "24-month term loan" },
  { id: "obl-9", name: "Safaricom Internet", category: "Other", amount: 5_500, dueDate: "2025-03-03", status: "pending", recurrence: "monthly", note: "Business fiber" },
  { id: "obl-10", name: "Packaging Materials Co.", category: "Supplier", amount: 32_000, dueDate: "2025-02-26", status: "pending", note: "Crates and wrapping" },
];

// --- INSIGHTS ---
export interface BusinessInsight {
  type: "warning" | "positive" | "tip" | "info";
  title: string;
  description: string;
  action: string;
  cta: string;
}

export const businessInsights: BusinessInsight[] = [
  {
    type: "warning",
    title: "2 invoices overdue — KES 366,000",
    description: "Tuskys (31 days) and Hilton (41 days) haven't paid. This impacts your runway by 15 days.",
    action: "Send payment reminders to both customers immediately.",
    cta: "View overdue",
  },
  {
    type: "positive",
    title: "Revenue up 10.2% vs last month",
    description: "February collections are trending higher than January. Keep momentum with Sarova partial balance.",
    action: "Follow up on Sarova's remaining KES 65,000.",
    cta: "Track receivables",
  },
  {
    type: "tip",
    title: "Cash runway is 42 days — safe zone",
    description: "At current burn rate of KES 14,200/day, your cash covers 42 days after obligations.",
    action: "Consider moving KES 100K to a short-term deposit for better returns.",
    cta: "Optimize cash",
  },
  {
    type: "warning",
    title: "Payroll due in 4 days",
    description: "March salaries (KES 168,000) are due March 1. Ensure sufficient funds in KCB account.",
    action: "Transfer from M-Pesa till if needed.",
    cta: "View obligations",
  },
  {
    type: "info",
    title: "VAT filing deadline March 20",
    description: "Your estimated VAT liability for February is KES 89,100. Start preparing documents.",
    action: "Compile February sales records for filing.",
    cta: "Tax calendar",
  },
];

// --- HELPER FUNCTIONS ---
export const formatKES = (amount: number): string => {
  return `KES ${amount.toLocaleString()}`;
};

export const getTotalCash = (): number => {
  return businessAccounts.reduce((sum, acc) => sum + acc.balance, 0);
};

export const getReceivablesDue30Days = () => {
  const cutoff = addDays(today, 30);
  const invoices = businessInvoices.filter(
    (inv) => inv.status !== "paid" && new Date(inv.dueDate) <= cutoff
  );
  const total = invoices.reduce((sum, inv) => sum + (inv.amount - inv.paidAmount), 0);
  return { total, count: invoices.length };
};

export const getPayablesDue30Days = () => {
  const cutoff = addDays(today, 30);
  const obligations = businessObligations.filter(
    (obl) => obl.status !== "paid" && new Date(obl.dueDate) <= cutoff
  );
  const total = obligations.reduce((sum, obl) => sum + obl.amount, 0);
  return { total, count: obligations.length };
};

export const getAvgDailyBurn = (): number => {
  const expenses = businessTransactions
    .filter((tx) => tx.type === "expense")
    .reduce((sum, tx) => sum + tx.amount, 0);
  return Math.round(expenses / 30);
};

export const getRunwayDays = (): number => {
  const cash = getTotalCash();
  const payables = getPayablesDue30Days().total;
  const dailyBurn = getAvgDailyBurn();
  if (dailyBurn === 0) return 999;
  return Math.round((cash - payables) / dailyBurn);
};

export const getRunwayStatus = (days: number): "safe" | "watch" | "risk" => {
  if (days >= 60) return "safe";
  if (days >= 30) return "watch";
  return "risk";
};

// Revenue data for last 2 months (daily aggregates simplified)
export const revenueByMonth = {
  thisMonth: businessTransactions
    .filter((tx) => tx.type === "income" && tx.date.startsWith("2025-02"))
    .reduce((sum, tx) => sum + tx.amount, 0),
  lastMonth: 548_000, // Jan total
};

export const expenseCategories = (() => {
  const cats: Record<string, number> = {};
  businessTransactions
    .filter((tx) => tx.type === "expense")
    .forEach((tx) => {
      cats[tx.category] = (cats[tx.category] || 0) + tx.amount;
    });
  return Object.entries(cats)
    .map(([name, amount]) => ({ name, amount }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);
})();

// --- 30-DAY FORECAST DATA ---
export const generate30DayForecast = (conservative: boolean) => {
  const cash = getTotalCash();
  const data: { day: string; date: string; balance: number; inflow: number; outflow: number }[] = [];
  let runningBalance = cash;

  for (let i = 0; i <= 30; i++) {
    const d = addDays(today, i);
    const dateStr = format(d, "yyyy-MM-dd");
    const dayLabel = format(d, "MMM d");

    // find inflows (invoices due on this day)
    let inflow = 0;
    if (!conservative) {
      businessInvoices
        .filter((inv) => inv.status !== "paid" && inv.dueDate === dateStr)
        .forEach((inv) => {
          inflow += inv.amount - inv.paidAmount;
        });
    }

    // find outflows (obligations due on this day)
    let outflow = 0;
    businessObligations
      .filter((obl) => obl.status !== "paid" && obl.dueDate === dateStr)
      .forEach((obl) => {
        outflow += obl.amount;
      });

    runningBalance = runningBalance + inflow - outflow;

    data.push({ day: dayLabel, date: dateStr, balance: runningBalance, inflow, outflow });
  }

  return data;
};
