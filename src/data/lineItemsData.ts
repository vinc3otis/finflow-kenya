/* ─── Line Item Types ─── */

export interface LineItem {
  id: string;
  parent_transaction_id: string;
  name: string;
  quantity?: number;
  unit?: string;
  amount: number;
  notes?: string;
}

export interface TransferRecord {
  id: string;
  amount: number;
  fee_amount: number;
  from_account: string;
  to_account: string;
  date: string;
  note?: string;
}

/* ─── Mock Line Items ─── */
export const mockLineItems: LineItem[] = [
  // t4 — Weekly groceries at Naivas (total 2,500)
  { id: "li-1", parent_transaction_id: "t4", name: "Bread (White)", quantity: 2, unit: "loaf", amount: 120, notes: "Festive brand" },
  { id: "li-2", parent_transaction_id: "t4", name: "Milk (Fresh)", quantity: 3, unit: "litre", amount: 210, notes: "Brookside" },
  { id: "li-3", parent_transaction_id: "t4", name: "Cooking Oil", quantity: 1, unit: "litre", amount: 350 },
  { id: "li-4", parent_transaction_id: "t4", name: "Rice (Pishori)", quantity: 2, unit: "kg", amount: 400 },
  { id: "li-5", parent_transaction_id: "t4", name: "Vegetables & Fruits", quantity: 1, unit: "batch", amount: 650 },
  { id: "li-6", parent_transaction_id: "t4", name: "Eggs", quantity: 1, unit: "tray", amount: 430 },
  { id: "li-7", parent_transaction_id: "t4", name: "Sugar", quantity: 1, unit: "kg", amount: 180 },
  { id: "li-8", parent_transaction_id: "t4", name: "Tea Leaves", quantity: 1, unit: "pack", amount: 160 },

  // t8 — Weekend market shopping at Gikomba (total 5,200)
  { id: "li-9", parent_transaction_id: "t8", name: "Tomatoes", quantity: 5, unit: "kg", amount: 750 },
  { id: "li-10", parent_transaction_id: "t8", name: "Onions", quantity: 3, unit: "kg", amount: 450 },
  { id: "li-11", parent_transaction_id: "t8", name: "Potatoes", quantity: 5, unit: "kg", amount: 500 },
  { id: "li-12", parent_transaction_id: "t8", name: "Chicken (Whole)", quantity: 2, unit: "piece", amount: 1600 },
  { id: "li-13", parent_transaction_id: "t8", name: "Sukuma Wiki", quantity: 4, unit: "bunch", amount: 200 },
  { id: "li-14", parent_transaction_id: "t8", name: "Avocados", quantity: 6, unit: "piece", amount: 300 },
  { id: "li-15", parent_transaction_id: "t8", name: "Mangoes", quantity: 4, unit: "piece", amount: 400 },
  { id: "li-16", parent_transaction_id: "t8", name: "Spices & Herbs", quantity: 1, unit: "pack", amount: 1000 },

  // t13 — Valentine dinner at Java House (total 6,500)
  { id: "li-17", parent_transaction_id: "t13", name: "Grilled Steak", quantity: 2, unit: "plate", amount: 2400 },
  { id: "li-18", parent_transaction_id: "t13", name: "Cocktails", quantity: 3, unit: "glass", amount: 1800 },
  { id: "li-19", parent_transaction_id: "t13", name: "Dessert (Cheesecake)", quantity: 2, unit: "slice", amount: 1200 },
  { id: "li-20", parent_transaction_id: "t13", name: "Service Charge", quantity: 1, amount: 1100 },

  // t12 — Clothes at Mr Price (total 3,200)
  { id: "li-21", parent_transaction_id: "t12", name: "T-Shirt (Graphic)", quantity: 1, amount: 1200 },
  { id: "li-22", parent_transaction_id: "t12", name: "Shorts", quantity: 1, amount: 800 },
  { id: "li-23", parent_transaction_id: "t12", name: "Socks (3-pack)", quantity: 1, amount: 450 },
  { id: "li-24", parent_transaction_id: "t12", name: "Cap", quantity: 1, amount: 750 },

  // t18 — Electronics at Jumia (total 9,200)
  { id: "li-25", parent_transaction_id: "t18", name: "Wireless Mouse", quantity: 1, amount: 2500 },
  { id: "li-26", parent_transaction_id: "t18", name: "USB-C Hub", quantity: 1, amount: 3200 },
  { id: "li-27", parent_transaction_id: "t18", name: "Phone Case", quantity: 1, amount: 1500 },
  { id: "li-28", parent_transaction_id: "t18", name: "Screen Protector", quantity: 2, amount: 2000 },

  // t6 — Fuel at Shell (total 3,500)
  { id: "li-29", parent_transaction_id: "t6", name: "Petrol (Super)", quantity: 25, unit: "litre", amount: 3500 },

  // t3 — KPLC token (total 4,200)
  { id: "li-30", parent_transaction_id: "t3", name: "Electricity Token", quantity: 1, amount: 4000 },
  { id: "li-31", parent_transaction_id: "t3", name: "Transaction Fee", quantity: 1, amount: 200 },
];

/** Get line items for a transaction */
export function getLineItems(transactionId: string): LineItem[] {
  return mockLineItems.filter((li) => li.parent_transaction_id === transactionId);
}

/** Check if parent total matches line item sum */
export function reconcileTotal(parentAmount: number, items: LineItem[]): {
  matches: boolean;
  itemTotal: number;
  difference: number;
} {
  const itemTotal = items.reduce((sum, i) => sum + i.amount, 0);
  const difference = parentAmount - itemTotal;
  return {
    matches: Math.abs(difference) < 1,
    itemTotal,
    difference,
  };
}

/* ─── Mock Transfers ─── */
export const mockTransfers: TransferRecord[] = [
  { id: "tr-1", amount: 5000, fee_amount: 33, from_account: "M-Pesa", to_account: "KCB Bank", date: "2025-02-05", note: "Monthly savings transfer" },
  { id: "tr-2", amount: 2000, fee_amount: 0, from_account: "KCB Bank", to_account: "M-Pesa", date: "2025-02-12", note: "Pocket money" },
  { id: "tr-3", amount: 3240, fee_amount: 56, from_account: "M-Pesa", to_account: "M-Pesa", date: "2025-02-22", note: "Send to friend" },
];

/* ─── Debt Payment History ─── */
export interface DebtPayment {
  id: string;
  debtId: string;
  amount: number;
  date: string;
  note?: string;
}

export const mockDebtPayments: DebtPayment[] = [
  { id: "dp-1", debtId: "d1", amount: 5500, date: "2025-02-03", note: "Monthly payment" },
  { id: "dp-2", debtId: "d1", amount: 5500, date: "2025-01-03", note: "Monthly payment" },
  { id: "dp-3", debtId: "d2", amount: 8200, date: "2025-02-01", note: "Full clearance" },
  { id: "dp-4", debtId: "d3", amount: 12000, date: "2025-02-15", note: "Monthly installment" },
  { id: "dp-5", debtId: "d3", amount: 12000, date: "2025-01-15", note: "Monthly installment" },
  { id: "dp-6", debtId: "d4", amount: 4500, date: "2025-02-10", note: "Minimum payment" },
  { id: "dp-7", debtId: "d4", amount: 4500, date: "2025-01-10", note: "Minimum payment" },
  { id: "dp-8", debtId: "d5", amount: 18500, date: "2025-02-20", note: "Monthly installment" },
  { id: "dp-9", debtId: "d5", amount: 18500, date: "2025-01-20", note: "Monthly installment" },
];
