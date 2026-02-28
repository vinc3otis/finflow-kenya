import { useState, useCallback } from "react";
import { personalTransactions, budgetItems, savingsGoals, upcomingPayments, debtItems } from "@/data/mockData";
import {
  businessTransactions,
  businessInvoices,
  businessObligations,
} from "@/data/businessFinanceMockData";
import {
  inventoryItems,
  payrollData,
  taxSummary,
} from "@/data/businessMockData";

// Generic CRUD hook
function useCrudList<T extends { id?: string }>(initial: T[]) {
  const [items, setItems] = useState<T[]>(
    initial.map((item, i) => ({ ...item, id: item.id || `auto-${i}` }))
  );

  const add = useCallback((item: Omit<T, "id">) => {
    const newItem = { ...item, id: `new-${Date.now()}` } as T;
    setItems((prev) => [newItem, ...prev]);
    return newItem;
  }, []);

  const update = useCallback((id: string, updates: Partial<T>) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  }, []);

  const remove = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return { items, add, update, remove, setItems };
}

// Personal CRUD stores
export function usePersonalIncomeStore() {
  return useCrudList(
    personalTransactions
      .filter((t) => t.type === "income")
      .map((t) => ({ id: t.id, amount: t.amount, date: t.date, category: t.category, account: t.account, note: t.note, vendor: t.vendor }))
  );
}

export function usePersonalExpenseStore() {
  return useCrudList(
    personalTransactions
      .filter((t) => t.type === "expense")
      .map((t) => ({ id: t.id, amount: t.amount, date: t.date, category: t.category, account: t.account, note: t.note, vendor: t.vendor }))
  );
}

export function useBudgetStore() {
  return useCrudList(
    budgetItems.map((b, i) => ({ id: `budget-${i}`, ...b }))
  );
}

export function useRecurringPaymentStore() {
  return useCrudList(
    upcomingPayments.map((p, i) => ({ id: `recurring-${i}`, ...p }))
  );
}

export function useDebtStore() {
  return useCrudList(debtItems);
}

export function useGoalStore() {
  return useCrudList(
    savingsGoals.map((g, i) => ({ id: `goal-${i}`, ...g }))
  );
}

// Business CRUD stores
export function useBusinessRevenueStore() {
  return useCrudList(
    businessTransactions
      .filter((t) => t.type === "income")
      .map((t) => ({ id: t.id, amount: t.amount, date: t.date, category: t.category, account: t.account, note: t.note }))
  );
}

export function useBusinessExpenseStore() {
  return useCrudList(
    businessTransactions
      .filter((t) => t.type === "expense")
      .map((t) => ({ id: t.id, amount: t.amount, date: t.date, category: t.category, account: t.account, note: t.note }))
  );
}

export function useInvoiceStore() {
  return useCrudList(businessInvoices);
}

export function useObligationStore() {
  return useCrudList(businessObligations);
}

export function useInventoryStore() {
  return useCrudList(
    inventoryItems.map((item, i) => ({ id: `inv-item-${i}`, ...item }))
  );
}

export function usePayrollStore() {
  return useCrudList(
    payrollData.map((p, i) => ({ id: `payroll-${i}`, ...p }))
  );
}

export function useTaxStore() {
  return useCrudList(
    taxSummary.map((t, i) => ({ id: `tax-${i}`, ...t }))
  );
}

export { useCrudList };
