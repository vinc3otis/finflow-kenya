// Realistic Kenyan personal finance mock data in KES

export const userProfile = {
  name: "Brian Kipchoge",
  avatar: "BK",
  greeting: "Good evening",
};

export const kpiData = {
  totalBalance: 487_250,
  monthlyIncome: 185_000,
  monthlyExpenses: 127_840,
  savingsRate: 31,
  investmentContribution: 25_000,
  budgetHealthScore: 78,
};

export const cashflowData = [
  { month: "Sep", income: 175_000, expenses: 118_200, net: 56_800 },
  { month: "Oct", income: 180_000, expenses: 135_600, net: 44_400 },
  { month: "Nov", income: 185_000, expenses: 122_400, net: 62_600 },
  { month: "Dec", income: 195_000, expenses: 158_900, net: 36_100 },
  { month: "Jan", income: 185_000, expenses: 119_300, net: 65_700 },
  { month: "Feb", income: 185_000, expenses: 127_840, net: 57_160 },
];

export const categoryBreakdown = [
  { name: "Rent", amount: 35_000, color: "hsl(217, 91%, 60%)", percent: 22.0 },
  { name: "Food & Groceries", amount: 22_500, color: "hsl(160, 84%, 39%)", percent: 14.1 },
  { name: "Debt", amount: 18_500, color: "hsl(0, 60%, 45%)", percent: 11.6 },
  { name: "Transport (Matatu/Fuel)", amount: 15_800, color: "hsl(38, 92%, 50%)", percent: 9.9 },
  { name: "Investment", amount: 15_000, color: "hsl(142, 70%, 45%)", percent: 9.4 },
  { name: "Utilities & Airtime", amount: 12_200, color: "hsl(280, 65%, 60%)", percent: 7.7 },
  { name: "Entertainment", amount: 11_500, color: "hsl(0, 72%, 51%)", percent: 7.2 },
  { name: "Shopping", amount: 9_200, color: "hsl(330, 70%, 55%)", percent: 5.8 },
  { name: "Healthcare", amount: 8_400, color: "hsl(190, 80%, 50%)", percent: 5.3 },
  { name: "Black Tax", amount: 8_000, color: "hsl(260, 50%, 55%)", percent: 5.0 },
  { name: "M-Pesa Transfers", amount: 7_240, color: "hsl(45, 80%, 55%)", percent: 4.5 },
  { name: "Gifts & Giveaways", amount: 5_500, color: "hsl(350, 60%, 50%)", percent: 3.4 },
  { name: "Transaction Costs", amount: 4_800, color: "hsl(25, 75%, 50%)", percent: 3.0 },
  { name: "Savings", amount: 15_000, color: "hsl(170, 60%, 45%)", percent: 9.4 },
];

export const budgetItems = [
  { category: "Rent", budget: 35_000, spent: 35_000, status: "on-track" as const },
  { category: "Food & Groceries", budget: 20_000, spent: 22_500, status: "over" as const },
  { category: "Transport", budget: 18_000, spent: 15_800, status: "on-track" as const },
  { category: "Utilities & Airtime", budget: 12_000, spent: 12_200, status: "warning" as const },
  { category: "Entertainment", budget: 8_000, spent: 11_500, status: "over" as const },
  { category: "Healthcare", budget: 10_000, spent: 8_400, status: "on-track" as const },
  { category: "Shopping", budget: 8_000, spent: 9_200, status: "over" as const },
];

export const savingsGoals = [
  {
    name: "Emergency Fund",
    icon: "🛡️",
    target: 300_000,
    current: 187_500,
    monthlyContribution: 15_000,
    projectedDate: "Aug 2025",
    weeklyTarget: 3_750,
  },
  {
    name: "Rent Deposit",
    icon: "🏠",
    target: 105_000,
    current: 78_000,
    monthlyContribution: 10_000,
    projectedDate: "May 2025",
    weeklyTarget: 2_500,
  },
  {
    name: "Car Fund",
    icon: "🚗",
    target: 1_200_000,
    current: 340_000,
    monthlyContribution: 20_000,
    projectedDate: "Mar 2027",
    weeklyTarget: 5_000,
  },
  {
    name: "Vacation (Diani)",
    icon: "🏖️",
    target: 80_000,
    current: 52_000,
    monthlyContribution: 8_000,
    projectedDate: "Jun 2025",
    weeklyTarget: 2_000,
  },
  {
    name: "Wedding Fund",
    icon: "💍",
    target: 500_000,
    current: 120_000,
    monthlyContribution: 15_000,
    projectedDate: "Dec 2026",
    weeklyTarget: 3_750,
  },
  {
    name: "Laptop Upgrade",
    icon: "💻",
    target: 150_000,
    current: 95_000,
    monthlyContribution: 12_000,
    projectedDate: "Jul 2025",
    weeklyTarget: 3_000,
  },
];

export const salaryAllocation = [
  { month: "Sep", expenses: 118_200, savings: 31_800, investments: 25_000 },
  { month: "Oct", expenses: 135_600, savings: 19_400, investments: 25_000 },
  { month: "Nov", expenses: 122_400, savings: 37_600, investments: 25_000 },
  { month: "Dec", expenses: 158_900, savings: 11_100, investments: 25_000 },
  { month: "Jan", expenses: 119_300, savings: 40_700, investments: 25_000 },
  { month: "Feb", expenses: 127_840, savings: 32_160, investments: 25_000 },
];

export const ratioCards = [
  { label: "Expense-to-Income", value: 69, status: "good" as const, target: "< 70%" },
  { label: "Savings-to-Income", value: 31, status: "excellent" as const, target: "> 20%" },
  { label: "Investment-to-Income", value: 14, status: "good" as const, target: "> 10%" },
];

export const aiInsights = [
  {
    type: "warning" as const,
    title: "Transport spend up 18%",
    description: "Your matatu and fuel costs increased by KES 2,400 compared to last month. Consider carpooling or using the company shuttle.",
    cta: "Set budget",
  },
  {
    type: "tip" as const,
    title: "Reduce dining to hit savings goal",
    description: "Cut entertainment spending by KES 3,500 this month to stay on track for your Emergency Fund goal by August.",
    cta: "Apply recommendation",
  },
  {
    type: "positive" as const,
    title: "Great savings streak! 🎉",
    description: "You've saved consistently for 4 months in a row. Your savings rate of 31% puts you in the top 15% of FinTracker users.",
    cta: "Create goal",
  },
  {
    type: "info" as const,
    title: "M-Pesa fees optimization",
    description: "You spent KES 1,240 on M-Pesa transaction fees. Bundling larger transfers could save you KES 600/month.",
    cta: "View details",
  },
];

export const smartAlerts = [
  {
    type: "duplicate" as const,
    icon: "⚠️",
    title: "Possible duplicate charge",
    description: "Two transactions of KES 2,500 at Naivas Supermarket within 10 minutes on Feb 18.",
  },
  {
    type: "subscription" as const,
    icon: "🔔",
    title: "Netflix renewal in 3 days",
    description: "Your Netflix subscription (KES 1,100) renews on Feb 28. Cancel before then if you want to save.",
  },
  {
    type: "bill" as const,
    icon: "📅",
    title: "KPLC bill due Mar 5",
    description: "Based on usage patterns, estimated bill: KES 4,200. Last month was KES 3,800.",
  },
  {
    type: "opportunity" as const,
    icon: "💡",
    title: "Savings opportunity detected",
    description: "Moving KES 50,000 from your current account to a money market fund could earn KES 4,500/year in interest.",
  },
];

export const personalTransactions = [
  { id: "t1", type: "income" as const, amount: 185_000, date: "2025-02-01", category: "Salary", account: "KCB Bank", note: "February salary", vendor: "Employer" },
  { id: "t2", type: "expense" as const, amount: 35_000, date: "2025-02-01", category: "Rent", account: "M-Pesa", note: "Monthly rent", vendor: "Landlord" },
  { id: "t3", type: "expense" as const, amount: 4_200, date: "2025-02-03", category: "Utilities & Airtime", account: "M-Pesa", note: "KPLC token", vendor: "Kenya Power" },
  { id: "t4", type: "expense" as const, amount: 2_500, date: "2025-02-04", category: "Food & Groceries", account: "M-Pesa", note: "Weekly groceries", vendor: "Naivas" },
  { id: "t5", type: "expense" as const, amount: 1_100, date: "2025-02-05", category: "Entertainment", account: "Card", note: "Netflix subscription", vendor: "Netflix" },
  { id: "t6", type: "expense" as const, amount: 3_500, date: "2025-02-06", category: "Transport (Matatu/Fuel)", account: "M-Pesa", note: "Fuel top-up", vendor: "Shell" },
  { id: "t7", type: "expense" as const, amount: 8_000, date: "2025-02-07", category: "Black Tax", account: "M-Pesa", note: "Support to family", vendor: "Family" },
  { id: "t8", type: "expense" as const, amount: 5_200, date: "2025-02-08", category: "Food & Groceries", account: "M-Pesa", note: "Weekend market shopping", vendor: "Gikomba Market" },
  { id: "t9", type: "income" as const, amount: 12_000, date: "2025-02-10", category: "Freelance", account: "M-Pesa", note: "Design project payment", vendor: "Client A" },
  { id: "t10", type: "expense" as const, amount: 2_800, date: "2025-02-11", category: "Healthcare", account: "M-Pesa", note: "Pharmacy", vendor: "Goodlife Pharmacy" },
  { id: "t11", type: "expense" as const, amount: 1_500, date: "2025-02-12", category: "Entertainment", account: "Cash", note: "Movie night", vendor: "IMAX" },
  { id: "t12", type: "expense" as const, amount: 3_200, date: "2025-02-13", category: "Shopping", account: "Card", note: "Clothes", vendor: "Mr Price" },
  { id: "t13", type: "expense" as const, amount: 6_500, date: "2025-02-14", category: "Food & Groceries", account: "M-Pesa", note: "Valentine dinner", vendor: "Java House" },
  { id: "t14", type: "expense" as const, amount: 2_000, date: "2025-02-15", category: "Utilities & Airtime", account: "M-Pesa", note: "Safaricom bundle", vendor: "Safaricom" },
  { id: "t15", type: "expense" as const, amount: 4_500, date: "2025-02-17", category: "Transport (Matatu/Fuel)", account: "M-Pesa", note: "Uber rides", vendor: "Uber" },
  { id: "t16", type: "expense" as const, amount: 15_000, date: "2025-02-18", category: "Savings", account: "KCB Bank", note: "Emergency fund contribution", vendor: "Self" },
  { id: "t17", type: "expense" as const, amount: 5_600, date: "2025-02-19", category: "Healthcare", account: "M-Pesa", note: "Doctor visit", vendor: "Nairobi Hospital" },
  { id: "t18", type: "expense" as const, amount: 9_200, date: "2025-02-20", category: "Shopping", account: "Card", note: "Electronics", vendor: "Jumia" },
  { id: "t19", type: "income" as const, amount: 5_000, date: "2025-02-21", category: "Side Hustle", account: "M-Pesa", note: "Photography gig", vendor: "Client B" },
  { id: "t20", type: "expense" as const, amount: 3_240, date: "2025-02-22", category: "M-Pesa Transfers", account: "M-Pesa", note: "Send money to friend", vendor: "Peer" },
  // Transaction Costs (fees)
  { id: "t21", type: "expense" as const, amount: 33, date: "2025-02-05", category: "Transaction Costs", account: "M-Pesa", note: "M-Pesa to bank fee", vendor: "Safaricom" },
  { id: "t22", type: "expense" as const, amount: 56, date: "2025-02-22", category: "Transaction Costs", account: "M-Pesa", note: "Send money fee", vendor: "Safaricom" },
  { id: "t23", type: "expense" as const, amount: 200, date: "2025-02-03", category: "Transaction Costs", account: "M-Pesa", note: "KPLC payment fee", vendor: "Kenya Power" },
  { id: "t24", type: "expense" as const, amount: 150, date: "2025-02-10", category: "Transaction Costs", account: "M-Pesa", note: "Till payment fee", vendor: "Safaricom" },
  { id: "t25", type: "expense" as const, amount: 100, date: "2025-02-14", category: "Transaction Costs", account: "M-Pesa", note: "Paybill fee", vendor: "Safaricom" },
  { id: "t26", type: "expense" as const, amount: 75, date: "2025-02-17", category: "Transaction Costs", account: "M-Pesa", note: "Withdrawal fee", vendor: "Safaricom" },
  { id: "t27", type: "expense" as const, amount: 250, date: "2025-02-19", category: "Transaction Costs", account: "KCB Bank", note: "ATM withdrawal fee", vendor: "KCB" },
  { id: "t28", type: "expense" as const, amount: 500, date: "2025-02-20", category: "Transaction Costs", account: "KCB Bank", note: "Bank transfer fee", vendor: "KCB" },
  { id: "t29", type: "expense" as const, amount: 180, date: "2025-02-08", category: "Transaction Costs", account: "M-Pesa", note: "M-Pesa withdraw agent", vendor: "Agent" },
  { id: "t30", type: "expense" as const, amount: 120, date: "2025-02-12", category: "Transaction Costs", account: "M-Pesa", note: "Buy goods fee", vendor: "Safaricom" },
  { id: "t31", type: "expense" as const, amount: 85, date: "2025-02-15", category: "Transaction Costs", account: "M-Pesa", note: "Lipa na M-Pesa fee", vendor: "Safaricom" },
  { id: "t32", type: "expense" as const, amount: 45, date: "2025-02-21", category: "Transaction Costs", account: "M-Pesa", note: "Balance inquiry", vendor: "Safaricom" },
  // Debt payments
  { id: "t33", type: "expense" as const, amount: 18_500, date: "2025-02-20", category: "Debt", account: "KCB Bank", note: "Equity loan installment", vendor: "Equity Bank" },
  { id: "t34", type: "expense" as const, amount: 5_500, date: "2025-02-03", category: "Debt", account: "M-Pesa", note: "M-Shwari repayment", vendor: "M-Shwari" },
  { id: "t35", type: "expense" as const, amount: 12_000, date: "2025-02-15", category: "Debt", account: "M-Pesa", note: "SACCO loan payment", vendor: "Stima SACCO" },
  { id: "t36", type: "expense" as const, amount: 4_500, date: "2025-02-10", category: "Debt", account: "Card", note: "Credit card min payment", vendor: "KCB" },
  { id: "t37", type: "expense" as const, amount: 8_200, date: "2025-02-01", category: "Debt", account: "M-Pesa", note: "Fuliza clearance", vendor: "Safaricom" },
];

export const upcomingPayments = [
  { name: "Rent", amount: 35_000, dueDate: "2025-03-01", category: "rent", recurring: true },
  { name: "Netflix Subscription", amount: 1_100, dueDate: "2025-03-05", category: "subscription", recurring: true },
  { name: "KPLC Electricity", amount: 4_200, dueDate: "2025-03-05", category: "bill", recurring: true },
  { name: "M-Shwari Loan Repayment", amount: 5_500, dueDate: "2025-03-03", category: "loan", recurring: false },
  { name: "Safaricom Bundle", amount: 2_000, dueDate: "2025-03-02", category: "bill", recurring: true },
  { name: "Gym Membership", amount: 3_500, dueDate: "2025-03-07", category: "subscription", recurring: true },
];

export const debtItems = [
  { id: "d1", lender: "M-Shwari", type: "Mobile Loan", balance: 15_000, interestRate: 7.5, minPayment: 5_500, nextDueDate: "2025-03-03", status: "active" as const, note: "Short-term loan" },
  { id: "d2", lender: "Fuliza", type: "Overdraft", balance: 8_200, interestRate: 1.0, minPayment: 8_200, nextDueDate: "2025-03-01", status: "active" as const, note: "Daily interest accruing" },
  { id: "d3", lender: "Stima SACCO", type: "SACCO Loan", balance: 120_000, interestRate: 12.0, minPayment: 12_000, nextDueDate: "2025-03-15", status: "active" as const, note: "Development loan" },
  { id: "d4", lender: "KCB Credit Card", type: "Credit Card", balance: 45_000, interestRate: 18.0, minPayment: 4_500, nextDueDate: "2025-03-10", status: "active" as const, note: "Minimum payment due" },
  { id: "d5", lender: "Equity Bank", type: "Personal Loan", balance: 250_000, interestRate: 14.0, minPayment: 18_500, nextDueDate: "2025-03-20", status: "active" as const, note: "36-month term" },
];

export const debtSummary = {
  totalDebt: 438_200,
  totalMinPayments: 48_700,
  dti: 26.3,
  paymentsNext30Days: 48_700,
};

export const netWorthData = {
  assets: {
    savings: 187_500,
    investments: 340_000,
    mpesaFloat: 12_750,
    bankBalance: 287_000,
  },
  liabilities: {
    totalDebt: 438_200,
  },
  netWorth: 389_050,
  previousNetWorth: 372_400,
};

export const formatKES = (amount: number): string => {
  return `KES ${amount.toLocaleString()}`;
};

// Runtime data scoping for dev: only Brian test account sees seeded mock data.
(() => {
  try {
    const raw = localStorage.getItem("fintracker-auth");
    const parsed = raw ? JSON.parse(raw) : null;
    const email = parsed?.state?.user?.email?.toLowerCase?.() || "";
    const fullName = parsed?.state?.user?.fullName || "User";
    const isBrian = email === "brian.kipchoge@example.com";

    if (!isBrian) {
      userProfile.name = fullName;
      userProfile.avatar = (fullName || "U").split(" ").map((p: string) => p[0]).join("").slice(0, 2).toUpperCase() || "U";

      const key = `fintracker-runtime-data-v1:${email || "anonymous"}`;
      const runtimeRaw = localStorage.getItem(key);
      const runtime = runtimeRaw ? JSON.parse(runtimeRaw) : { transactions: [], budgets: [], recurring: [], debts: [], goals: [] };

      personalTransactions.splice(0, personalTransactions.length, ...(runtime.transactions || []));
      budgetItems.splice(0, budgetItems.length, ...(runtime.budgets || []));
      upcomingPayments.splice(0, upcomingPayments.length, ...(runtime.recurring || []));
      debtItems.splice(0, debtItems.length, ...(runtime.debts || []));
      savingsGoals.splice(0, savingsGoals.length, ...(runtime.goals || []));

      const income = personalTransactions.filter((t: any) => t.type === "income").reduce((s: number, t: any) => s + Number(t.amount || 0), 0);
      const expenses = personalTransactions.filter((t: any) => t.type === "expense").reduce((s: number, t: any) => s + Number(t.amount || 0), 0);
      const balance = income - expenses;

      Object.assign(kpiData, {
        totalBalance: Math.max(balance, 0),
        monthlyIncome: income,
        monthlyExpenses: expenses,
        savingsRate: income > 0 ? Math.max(0, Math.round(((income - expenses) / income) * 100)) : 0,
        investmentContribution: 0,
        budgetHealthScore: budgetItems.length ? 70 : 0,
      });

      cashflowData.splice(0, cashflowData.length, { month: "Now", income, expenses, net: income - expenses });

      const byCat: Record<string, number> = {};
      for (const t of personalTransactions.filter((t: any) => t.type === "expense")) {
        byCat[t.category || "Other"] = (byCat[t.category || "Other"] || 0) + Number(t.amount || 0);
      }
      categoryBreakdown.splice(0, categoryBreakdown.length, ...Object.entries(byCat).map(([name, amount]) => ({ name, amount, color: "hsl(217, 91%, 60%)", percent: 0 })));

      ratioCards.splice(0, ratioCards.length,
        { label: "Expense-to-Income", value: income > 0 ? Math.round((expenses / income) * 100) : 0, status: "good", target: "< 70%" },
        { label: "Savings-to-Income", value: income > 0 ? Math.max(0, Math.round(((income-expenses)/income)*100)) : 0, status: "good", target: "> 20%" },
        { label: "Investment-to-Income", value: 0, status: "warning", target: "> 10%" },
      );

      salaryAllocation.splice(0, salaryAllocation.length, { month: "Now", expenses, savings: Math.max(income-expenses,0), investments: 0 });

      aiInsights.splice(0, aiInsights.length);
      smartAlerts.splice(0, smartAlerts.length);

      Object.assign(netWorthData.assets, { savings: Math.max(balance, 0), investments: 0, mpesaFloat: 0, bankBalance: Math.max(balance, 0) });
      netWorthData.liabilities.totalDebt = 0;
      netWorthData.netWorth = Math.max(balance, 0);
      netWorthData.previousNetWorth = 0;
      Object.assign(debtSummary, { totalDebt: 0, totalMinPayments: 0, dti: 0, paymentsNext30Days: 0 });
    }
  } catch {}
})();
