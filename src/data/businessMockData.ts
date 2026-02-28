// Realistic Kenyan small business / side hustle mock data in KES

export const businessProfile = {
  name: "Kipchoge Fresh Supplies",
  type: "Grocery & Fresh Produce",
  owner: "Brian Kipchoge",
  registrationNo: "PVT-2023-48291",
  kraPin: "A009876543Z",
};

export const businessKpiData = {
  totalRevenue: 1_485_000,
  totalExpenses: 987_600,
  grossProfit: 612_400,
  netProfit: 497_400,
  vatDue: 89_100,
  accountsReceivable: 142_500,
};

export const businessCashflow = [
  { month: "Sep", revenue: 1_280_000, expenses: 892_000, profit: 388_000 },
  { month: "Oct", revenue: 1_350_000, expenses: 945_200, profit: 404_800 },
  { month: "Nov", revenue: 1_420_000, expenses: 968_000, profit: 452_000 },
  { month: "Dec", revenue: 1_680_000, expenses: 1_156_000, profit: 524_000 },
  { month: "Jan", revenue: 1_390_000, expenses: 952_400, profit: 437_600 },
  { month: "Feb", revenue: 1_485_000, expenses: 987_600, profit: 497_400 },
];

export const profitAndLoss = {
  revenue: {
    productSales: 1_320_000,
    serviceFees: 98_000,
    otherIncome: 67_000,
    total: 1_485_000,
  },
  costOfGoodsSold: {
    inventory: 624_000,
    freight: 48_600,
    packaging: 18_000,
    spoilage: 22_000,
    total: 712_600,
  },
  grossProfit: 772_400,
  operatingExpenses: {
    rent: 45_000,
    salaries: 168_000,
    utilities: 12_800,
    marketing: 25_000,
    transport: 18_400,
    insurance: 8_500,
    maintenance: 6_200,
    mpesaCharges: 4_800,
    miscellaneous: 8_300,
    total: 297_000,
  },
  operatingProfit: 475_400,
  taxes: {
    vat: 89_100,
    withholdingTax: 22_000,
    incomeTax: 48_500,
    total: 159_600,
  },
  netProfit: 612_800,
};

export const inventoryItems = [
  { name: "Fresh Tomatoes (kg)", sku: "FT-001", stock: 450, reorderLevel: 100, unitCost: 80, sellingPrice: 140, status: "in-stock" as const },
  { name: "Sukuma Wiki (bunch)", sku: "SW-002", stock: 280, reorderLevel: 50, unitCost: 15, sellingPrice: 30, status: "in-stock" as const },
  { name: "Potatoes (kg)", sku: "PT-003", stock: 320, reorderLevel: 80, unitCost: 65, sellingPrice: 110, status: "in-stock" as const },
  { name: "Onions (kg)", sku: "ON-004", stock: 85, reorderLevel: 100, unitCost: 90, sellingPrice: 160, status: "low-stock" as const },
  { name: "Cooking Oil 5L", sku: "CO-005", stock: 42, reorderLevel: 20, unitCost: 850, sellingPrice: 1_150, status: "in-stock" as const },
  { name: "Rice 25kg Bag", sku: "RC-006", stock: 8, reorderLevel: 15, unitCost: 3_200, sellingPrice: 4_500, status: "low-stock" as const },
  { name: "Wheat Flour 2kg", sku: "WF-007", stock: 0, reorderLevel: 30, unitCost: 180, sellingPrice: 260, status: "out-of-stock" as const },
  { name: "Fresh Milk 500ml", sku: "FM-008", stock: 120, reorderLevel: 40, unitCost: 45, sellingPrice: 70, status: "in-stock" as const },
];

export const taxSummary = [
  { type: "VAT (16%)", amount: 89_100, due: "Mar 20, 2025", status: "pending" as const, period: "Feb 2025" },
  { type: "Withholding Tax (5%)", amount: 22_000, due: "Mar 20, 2025", status: "pending" as const, period: "Feb 2025" },
  { type: "Income Tax", amount: 48_500, due: "Apr 15, 2025", status: "upcoming" as const, period: "Q1 2025" },
  { type: "PAYE", amount: 28_400, due: "Mar 9, 2025", status: "pending" as const, period: "Feb 2025" },
  { type: "NHIF", amount: 5_100, due: "Mar 9, 2025", status: "paid" as const, period: "Feb 2025" },
  { type: "NSSF", amount: 4_320, due: "Mar 9, 2025", status: "paid" as const, period: "Feb 2025" },
];

export const payrollData = [
  { name: "Jane Wanjiku", role: "Store Manager", grossSalary: 55_000, paye: 8_200, nhif: 1_700, nssf: 1_080, netSalary: 44_020 },
  { name: "Peter Ochieng", role: "Sales Associate", grossSalary: 32_000, paye: 3_600, nhif: 850, nssf: 1_080, netSalary: 26_470 },
  { name: "Mary Akinyi", role: "Cashier", grossSalary: 28_000, paye: 2_800, nhif: 750, nssf: 1_080, netSalary: 23_370 },
  { name: "David Kamau", role: "Delivery Driver", grossSalary: 30_000, paye: 3_200, nhif: 800, nssf: 1_080, netSalary: 24_920 },
  { name: "Grace Muthoni", role: "Stock Clerk", grossSalary: 23_000, paye: 1_800, nhif: 600, nssf: 1_080, netSalary: 19_520 },
];

export const businessExpenseCategories = [
  { name: "Cost of Goods", amount: 712_600, color: "hsl(217, 91%, 60%)", percent: 48.0 },
  { name: "Salaries & Wages", amount: 168_000, color: "hsl(160, 84%, 39%)", percent: 11.3 },
  { name: "Rent & Utilities", amount: 57_800, color: "hsl(38, 92%, 50%)", percent: 3.9 },
  { name: "Transport & Delivery", amount: 18_400, color: "hsl(280, 65%, 60%)", percent: 1.2 },
  { name: "Marketing & Ads", amount: 25_000, color: "hsl(0, 72%, 51%)", percent: 1.7 },
  { name: "M-Pesa & Bank Charges", amount: 4_800, color: "hsl(45, 80%, 55%)", percent: 0.3 },
  { name: "Insurance", amount: 8_500, color: "hsl(190, 80%, 50%)", percent: 0.6 },
  { name: "Maintenance", amount: 6_200, color: "hsl(330, 70%, 55%)", percent: 0.4 },
  { name: "Taxes", amount: 159_600, color: "hsl(350, 60%, 50%)", percent: 10.7 },
  { name: "Other", amount: 8_300, color: "hsl(200, 20%, 50%)", percent: 0.6 },
];

export const ownerDrawings = [
  { date: "Feb 25, 2025", amount: 80_000, type: "Monthly Draw", status: "completed" as const },
  { date: "Feb 10, 2025", amount: 15_000, type: "Bonus Draw", status: "completed" as const },
  { date: "Jan 25, 2025", amount: 80_000, type: "Monthly Draw", status: "completed" as const },
  { date: "Dec 25, 2024", amount: 120_000, type: "Holiday Bonus", status: "completed" as const },
  { date: "Dec 20, 2024", amount: 80_000, type: "Monthly Draw", status: "completed" as const },
];

export const businessRatioCards = [
  { label: "Gross Margin", value: 52, status: "excellent" as const, target: "> 40%" },
  { label: "Net Margin", value: 33, status: "good" as const, target: "> 20%" },
  { label: "Operating Ratio", value: 66, status: "good" as const, target: "< 80%" },
  { label: "Tax Burden", value: 11, status: "warning" as const, target: "< 10%" },
];

export const formatKES = (amount: number): string => {
  return `KES ${amount.toLocaleString()}`;
};
