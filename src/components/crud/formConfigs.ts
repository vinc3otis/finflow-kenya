import { FieldConfig } from "./CrudFormFields";

// =========== PERSONAL ===========

export const incomeFields: FieldConfig[] = [
  { name: "amount", label: "Amount (KES)", type: "number", required: true, placeholder: "e.g. 185000" },
  { name: "date", label: "Date", type: "date", required: true },
  { name: "category", label: "Category", type: "select", required: true, options: [
    { label: "Salary", value: "Salary" },
    { label: "Freelance", value: "Freelance" },
    { label: "Side Hustle", value: "Side Hustle" },
    { label: "Investment Returns", value: "Investment Returns" },
    { label: "Gift", value: "Gift" },
    { label: "Other", value: "Other" },
  ]},
  { name: "account", label: "Account", type: "select", options: [
    { label: "M-Pesa", value: "M-Pesa" },
    { label: "KCB Bank", value: "KCB Bank" },
    { label: "Equity Bank", value: "Equity Bank" },
    { label: "Cash", value: "Cash" },
  ]},
  { name: "note", label: "Note", type: "textarea", placeholder: "Optional description" },
];

export const expenseFields: FieldConfig[] = [
  { name: "amount", label: "Amount (KES)", type: "number", required: true, placeholder: "e.g. 2500" },
  { name: "date", label: "Date", type: "date", required: true },
  { name: "category", label: "Category", type: "select", required: true, options: [
    { label: "Rent", value: "Rent" },
    { label: "Food & Groceries", value: "Food & Groceries" },
    { label: "Transport", value: "Transport (Matatu/Fuel)" },
    { label: "Utilities & Airtime", value: "Utilities & Airtime" },
    { label: "Entertainment", value: "Entertainment" },
    { label: "Shopping", value: "Shopping" },
    { label: "Healthcare", value: "Healthcare" },
    { label: "Black Tax", value: "Black Tax" },
    { label: "Investment", value: "Investment" },
    { label: "Transaction Costs", value: "Transaction Costs" },
    { label: "Other", value: "Other" },
  ]},
  { name: "vendor", label: "Vendor / Payee", type: "text", placeholder: "e.g. Naivas" },
  { name: "account", label: "Account", type: "select", options: [
    { label: "M-Pesa", value: "M-Pesa" },
    { label: "KCB Bank", value: "KCB Bank" },
    { label: "Card", value: "Card" },
    { label: "Cash", value: "Cash" },
  ]},
  { name: "note", label: "Note", type: "textarea", placeholder: "Optional description" },
];

export const budgetFields: FieldConfig[] = [
  { name: "category", label: "Category", type: "select", required: true, options: [
    { label: "Rent", value: "Rent" },
    { label: "Food & Groceries", value: "Food & Groceries" },
    { label: "Transport", value: "Transport" },
    { label: "Utilities & Airtime", value: "Utilities & Airtime" },
    { label: "Entertainment", value: "Entertainment" },
    { label: "Shopping", value: "Shopping" },
    { label: "Healthcare", value: "Healthcare" },
    { label: "Investment", value: "Investment" },
    { label: "Other", value: "Other" },
  ]},
  { name: "budget", label: "Budget Amount (KES)", type: "number", required: true, placeholder: "e.g. 20000" },
  { name: "spent", label: "Spent So Far (KES)", type: "number", placeholder: "0" },
];

export const recurringPaymentFields: FieldConfig[] = [
  { name: "name", label: "Payment Name", type: "text", required: true, placeholder: "e.g. Netflix" },
  { name: "amount", label: "Amount (KES)", type: "number", required: true, placeholder: "e.g. 1100" },
  { name: "dueDate", label: "Next Due Date", type: "date", required: true },
  { name: "category", label: "Category", type: "select", required: true, options: [
    { label: "Subscription", value: "subscription" },
    { label: "Bill", value: "bill" },
    { label: "Rent", value: "rent" },
    { label: "Loan", value: "loan" },
    { label: "Other", value: "other" },
  ]},
  { name: "recurring", label: "Recurring", type: "select", options: [
    { label: "Yes", value: "true" },
    { label: "No", value: "false" },
  ]},
];

export const debtFields: FieldConfig[] = [
  { name: "lender", label: "Lender", type: "text", required: true, placeholder: "e.g. M-Shwari" },
  { name: "type", label: "Loan Type", type: "select", required: true, options: [
    { label: "Mobile Loan", value: "Mobile Loan" },
    { label: "Overdraft", value: "Overdraft" },
    { label: "SACCO Loan", value: "SACCO Loan" },
    { label: "Credit Card", value: "Credit Card" },
    { label: "Personal Loan", value: "Personal Loan" },
    { label: "Other", value: "Other" },
  ]},
  { name: "balance", label: "Outstanding Balance (KES)", type: "number", required: true },
  { name: "interestRate", label: "Interest Rate (%)", type: "number", placeholder: "e.g. 12" },
  { name: "minPayment", label: "Min Monthly Payment (KES)", type: "number", required: true },
  { name: "nextDueDate", label: "Next Due Date", type: "date", required: true },
  { name: "note", label: "Note", type: "textarea", placeholder: "Optional" },
];

export const goalFields: FieldConfig[] = [
  { name: "name", label: "Goal Name", type: "text", required: true, placeholder: "e.g. Emergency Fund" },
  { name: "icon", label: "Icon Emoji", type: "text", placeholder: "🎯" },
  { name: "target", label: "Target Amount (KES)", type: "number", required: true },
  { name: "current", label: "Current Amount (KES)", type: "number", placeholder: "0" },
  { name: "monthlyContribution", label: "Monthly Contribution (KES)", type: "number" },
  { name: "projectedDate", label: "Target Date", type: "text", placeholder: "e.g. Aug 2025" },
];

// =========== BUSINESS ===========

export const businessRevenueFields: FieldConfig[] = [
  { name: "amount", label: "Amount (KES)", type: "number", required: true, placeholder: "e.g. 78000" },
  { name: "date", label: "Date", type: "date", required: true },
  { name: "category", label: "Category", type: "select", required: true, options: [
    { label: "Customer Payment", value: "Customer Payment" },
    { label: "Service Fee", value: "Service Fee" },
    { label: "Other Income", value: "Other Income" },
  ]},
  { name: "account", label: "Account", type: "select", options: [
    { label: "KCB Business Account", value: "KCB Business Account" },
    { label: "M-Pesa Business Till", value: "M-Pesa Business Till" },
    { label: "Petty Cash", value: "Petty Cash" },
  ]},
  { name: "note", label: "Note", type: "textarea", placeholder: "e.g. Customer name or description" },
];

export const businessExpenseFields: FieldConfig[] = [
  { name: "amount", label: "Amount (KES)", type: "number", required: true },
  { name: "date", label: "Date", type: "date", required: true },
  { name: "category", label: "Category", type: "select", required: true, options: [
    { label: "Supplier", value: "Supplier" },
    { label: "Rent", value: "Rent" },
    { label: "Payroll", value: "Payroll" },
    { label: "Utilities", value: "Utilities" },
    { label: "Transport", value: "Transport" },
    { label: "Tax", value: "Tax" },
    { label: "Loan", value: "Loan" },
    { label: "Insurance", value: "Insurance" },
    { label: "Maintenance", value: "Maintenance" },
    { label: "M-Pesa Charges", value: "M-Pesa Charges" },
    { label: "Marketing", value: "Marketing" },
    { label: "Other", value: "Other" },
  ]},
  { name: "account", label: "Account", type: "select", options: [
    { label: "KCB Business Account", value: "KCB Business Account" },
    { label: "M-Pesa Business Till", value: "M-Pesa Business Till" },
    { label: "Petty Cash", value: "Petty Cash" },
  ]},
  { name: "note", label: "Note", type: "textarea", placeholder: "Description" },
];

export const invoiceFields: FieldConfig[] = [
  { name: "customer", label: "Customer", type: "text", required: true, placeholder: "e.g. Java House" },
  { name: "invoiceNo", label: "Invoice Number", type: "text", required: true, placeholder: "e.g. INV-2025-046" },
  { name: "amount", label: "Amount (KES)", type: "number", required: true },
  { name: "paidAmount", label: "Paid Amount (KES)", type: "number", placeholder: "0" },
  { name: "dueDate", label: "Due Date", type: "date", required: true },
  { name: "status", label: "Status", type: "select", required: true, options: [
    { label: "Unpaid", value: "unpaid" },
    { label: "Paid", value: "paid" },
    { label: "Partial", value: "partial" },
  ]},
];

export const obligationFields: FieldConfig[] = [
  { name: "name", label: "Obligation Name", type: "text", required: true, placeholder: "e.g. Staff Salaries" },
  { name: "category", label: "Category", type: "select", required: true, options: [
    { label: "Payroll", value: "Payroll" },
    { label: "Rent", value: "Rent" },
    { label: "Supplier", value: "Supplier" },
    { label: "Tax", value: "Tax" },
    { label: "Loan", value: "Loan" },
    { label: "Other", value: "Other" },
  ]},
  { name: "amount", label: "Amount (KES)", type: "number", required: true },
  { name: "dueDate", label: "Due Date", type: "date", required: true },
  { name: "status", label: "Status", type: "select", required: true, options: [
    { label: "Pending", value: "pending" },
    { label: "Paid", value: "paid" },
    { label: "Overdue", value: "overdue" },
  ]},
  { name: "recurrence", label: "Recurrence", type: "select", options: [
    { label: "None", value: "" },
    { label: "Monthly", value: "monthly" },
    { label: "Quarterly", value: "quarterly" },
    { label: "Annual", value: "annual" },
  ]},
  { name: "note", label: "Note", type: "textarea", placeholder: "Optional" },
];

export const inventoryFields: FieldConfig[] = [
  { name: "name", label: "Item Name", type: "text", required: true, placeholder: "e.g. Fresh Tomatoes (kg)" },
  { name: "sku", label: "SKU", type: "text", placeholder: "e.g. FT-001" },
  { name: "stock", label: "Current Stock", type: "number", required: true },
  { name: "reorderLevel", label: "Reorder Level", type: "number" },
  { name: "unitCost", label: "Unit Cost (KES)", type: "number", required: true },
  { name: "sellingPrice", label: "Selling Price (KES)", type: "number", required: true },
  { name: "status", label: "Status", type: "select", options: [
    { label: "In Stock", value: "in-stock" },
    { label: "Low Stock", value: "low-stock" },
    { label: "Out of Stock", value: "out-of-stock" },
  ]},
];

export const payrollFields: FieldConfig[] = [
  { name: "name", label: "Employee Name", type: "text", required: true },
  { name: "role", label: "Role", type: "text", required: true },
  { name: "grossSalary", label: "Gross Salary (KES)", type: "number", required: true },
  { name: "paye", label: "PAYE (KES)", type: "number" },
  { name: "nhif", label: "NHIF (KES)", type: "number" },
  { name: "nssf", label: "NSSF (KES)", type: "number" },
  { name: "netSalary", label: "Net Salary (KES)", type: "number" },
];

export const taxFields: FieldConfig[] = [
  { name: "type", label: "Tax Type", type: "select", required: true, options: [
    { label: "VAT (16%)", value: "VAT (16%)" },
    { label: "Withholding Tax (5%)", value: "Withholding Tax (5%)" },
    { label: "Income Tax", value: "Income Tax" },
    { label: "PAYE", value: "PAYE" },
    { label: "NHIF", value: "NHIF" },
    { label: "NSSF", value: "NSSF" },
  ]},
  { name: "amount", label: "Amount (KES)", type: "number", required: true },
  { name: "due", label: "Due Date", type: "text", required: true, placeholder: "e.g. Mar 20, 2025" },
  { name: "period", label: "Period", type: "text", placeholder: "e.g. Feb 2025" },
  { name: "status", label: "Status", type: "select", required: true, options: [
    { label: "Pending", value: "pending" },
    { label: "Paid", value: "paid" },
    { label: "Upcoming", value: "upcoming" },
  ]},
];
