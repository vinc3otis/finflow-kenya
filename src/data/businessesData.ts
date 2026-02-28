// Multi-business mock data model
import {
  businessAccounts, businessTransactions, businessInvoices,
  businessObligations, businessInsights, formatKES,
  getTotalCash, getRunwayDays, getRunwayStatus,
  getReceivablesDue30Days, getPayablesDue30Days, getAvgDailyBurn,
  revenueByMonth, expenseCategories, generate30DayForecast,
  type BusinessAccount, type BusinessTransaction, type BusinessInvoice,
  type BusinessObligation, type BusinessInsight,
} from "./businessFinanceMockData";

export interface Business {
  id: string;
  name: string;
  industry?: string;
  currency: string;
  createdAt: string;
}

export interface BusinessDashboardData {
  accounts: BusinessAccount[];
  transactions: BusinessTransaction[];
  invoices: BusinessInvoice[];
  obligations: BusinessObligation[];
  insights: BusinessInsight[];
  revenueByMonth: { thisMonth: number; lastMonth: number };
  expenseCategories: { name: string; amount: number }[];
  pnl: PnLData;
}

export interface PnLData {
  revenue: number;
  cogs: number;
  grossProfit: number;
  operatingExpenses: number;
  netProfit: number;
  prevRevenue: number;
  prevNetProfit: number;
}

// Default businesses
export const defaultBusinesses: Business[] = [
  {
    id: "biz-1",
    name: "Kipchoge Fresh Supplies",
    industry: "Food & Beverage",
    currency: "KES",
    createdAt: "2024-06-15",
  },
  {
    id: "biz-2",
    name: "Wanjiku Auto Parts",
    industry: "Automotive",
    currency: "KES",
    createdAt: "2024-09-01",
  },
];

// Dashboard data for biz-1 (the existing Kipchoge data)
const kipchogePnL: PnLData = {
  revenue: revenueByMonth.thisMonth,
  cogs: 110_000,
  grossProfit: revenueByMonth.thisMonth - 110_000,
  operatingExpenses: 263_200,
  netProfit: revenueByMonth.thisMonth - 110_000 - 263_200,
  prevRevenue: revenueByMonth.lastMonth,
  prevNetProfit: revenueByMonth.lastMonth - 95_000 - 245_000,
};

// Dashboard data for biz-2
const wanjikuPnL: PnLData = {
  revenue: 820_000,
  cogs: 490_000,
  grossProfit: 330_000,
  operatingExpenses: 215_000,
  netProfit: 115_000,
  prevRevenue: 780_000,
  prevNetProfit: 98_000,
};

const wanjikuAccounts: BusinessAccount[] = [
  { id: "w-acc-1", name: "Equity Business Account", type: "bank", balance: 620_000 },
  { id: "w-acc-2", name: "M-Pesa Till", type: "mobile_money", balance: 85_000 },
];

const wanjikuInsights: BusinessInsight[] = [
  {
    type: "positive",
    title: "Parts margins improved 4.2%",
    description: "Better supplier deals are paying off. Gross margin is now 40.2%.",
    action: "Lock in Q2 pricing with top 3 suppliers.",
    cta: "View suppliers",
  },
  {
    type: "warning",
    title: "3 invoices overdue — KES 245,000",
    description: "Two garage clients haven't paid in 20+ days.",
    action: "Send reminders and consider COD for repeat offenders.",
    cta: "View overdue",
  },
  {
    type: "tip",
    title: "Slow-moving inventory worth KES 180K",
    description: "12 SKUs haven't sold in 45+ days. Consider discounting.",
    action: "Run a clearance promotion on slow movers.",
    cta: "View inventory",
  },
];

export const businessDashboardDataMap: Record<string, BusinessDashboardData> = {
  "biz-1": {
    accounts: businessAccounts,
    transactions: businessTransactions,
    invoices: businessInvoices,
    obligations: businessObligations,
    insights: businessInsights,
    revenueByMonth,
    expenseCategories,
    pnl: kipchogePnL,
  },
  "biz-2": {
    accounts: wanjikuAccounts,
    transactions: [
      { id: "w-tx-01", type: "income", amount: 156_000, date: "2025-02-24", account: "Equity Business Account", category: "Customer Payment", note: "Isuzu garage order" },
      { id: "w-tx-02", type: "expense", amount: 92_000, date: "2025-02-23", account: "Equity Business Account", category: "Supplier", note: "Japan parts import" },
      { id: "w-tx-03", type: "income", amount: 78_000, date: "2025-02-21", account: "M-Pesa Till", category: "Customer Payment", note: "Walk-in sales" },
      { id: "w-tx-04", type: "expense", amount: 45_000, date: "2025-02-20", account: "Equity Business Account", category: "Rent", note: "Workshop rent March" },
      { id: "w-tx-05", type: "expense", amount: 120_000, date: "2025-02-18", account: "Equity Business Account", category: "Payroll", note: "Staff salaries" },
    ],
    invoices: [
      { id: "w-inv-1", customer: "Isuzu East Africa", invoiceNo: "WAP-2025-012", amount: 156_000, paidAmount: 156_000, dueDate: "2025-02-20", status: "paid" },
      { id: "w-inv-2", customer: "City Garage Ltd", invoiceNo: "WAP-2025-013", amount: 125_000, paidAmount: 0, dueDate: "2025-02-05", status: "unpaid" },
      { id: "w-inv-3", customer: "Mombasa Motors", invoiceNo: "WAP-2025-014", amount: 120_000, paidAmount: 0, dueDate: "2025-02-10", status: "unpaid" },
      { id: "w-inv-4", customer: "TransAfrica Haulage", invoiceNo: "WAP-2025-015", amount: 89_000, paidAmount: 0, dueDate: "2025-03-05", status: "unpaid" },
    ],
    obligations: [
      { id: "w-obl-1", name: "Staff Salaries (March)", category: "Payroll", amount: 120_000, dueDate: "2025-03-01", status: "pending", recurrence: "monthly", note: "4 employees" },
      { id: "w-obl-2", name: "Workshop Rent", category: "Rent", amount: 45_000, dueDate: "2025-03-05", status: "pending", recurrence: "monthly", note: "Industrial area" },
      { id: "w-obl-3", name: "Japan Import Supplier", category: "Supplier", amount: 180_000, dueDate: "2025-03-10", status: "pending", note: "Q1 parts order" },
    ],
    insights: wanjikuInsights,
    revenueByMonth: { thisMonth: 820_000, lastMonth: 780_000 },
    expenseCategories: [
      { name: "Supplier", amount: 490_000 },
      { name: "Payroll", amount: 120_000 },
      { name: "Rent", amount: 45_000 },
      { name: "Transport", amount: 32_000 },
      { name: "Utilities", amount: 18_000 },
    ],
    pnl: wanjikuPnL,
  },
};

// --- localStorage helpers ---
const SELECTED_BIZ_KEY = "selectedBusinessId";
const BUSINESSES_KEY = "businesses";

export function getStoredBusinesses(): Business[] {
  try {
    const stored = localStorage.getItem(BUSINESSES_KEY);
    if (stored) return JSON.parse(stored);
  } catch {}
  // Initialize with defaults
  localStorage.setItem(BUSINESSES_KEY, JSON.stringify(defaultBusinesses));
  return defaultBusinesses;
}

export function saveBusinesses(businesses: Business[]) {
  localStorage.setItem(BUSINESSES_KEY, JSON.stringify(businesses));
}

export function getSelectedBusinessId(): string | null {
  return localStorage.getItem(SELECTED_BIZ_KEY);
}

export function setSelectedBusinessId(id: string) {
  localStorage.setItem(SELECTED_BIZ_KEY, id);
}

export function clearSelectedBusinessId() {
  localStorage.removeItem(SELECTED_BIZ_KEY);
}

export function getDashboardData(businessId: string): BusinessDashboardData {
  return businessDashboardDataMap[businessId] || businessDashboardDataMap["biz-1"];
}
