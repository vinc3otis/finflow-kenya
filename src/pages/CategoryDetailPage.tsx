import { useState, useMemo } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { ArrowLeft, ChevronDown, ChevronUp, Package, Settings } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Button } from "@/components/ui/button";
import TopNav, { MobileBottomNav } from "@/components/dashboard/TopNav";
import { personalTransactions, categoryBreakdown } from "@/data/mockData";
import { getLineItems } from "@/data/lineItemsData";
import { useSettingsStore } from "@/stores/useSettingsStore";

const CATEGORY_SLUGS: Record<string, string> = {
  "food-groceries": "Food & Groceries",
  "shopping": "Shopping",
  "transport": "Transport (Matatu/Fuel)",
  "utilities-airtime": "Utilities & Airtime",
  "entertainment": "Entertainment",
  "healthcare": "Healthcare",
  "black-tax": "Black Tax",
  "gifts-giveaways": "Gifts & Giveaways",
  "investment": "Investment",
  "mpesa-transfers": "M-Pesa Transfers",
  "transaction-costs": "Transaction Costs",
  "rent": "Rent",
  "savings": "Savings",
  "debt": "Debt",
};

export function getCategorySlug(categoryName: string): string {
  const entry = Object.entries(CATEGORY_SLUGS).find(([, v]) => v === categoryName);
  return entry ? entry[0] : categoryName.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

const CategoryDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const formatMoney = useSettingsStore((s) => s.formatMoney);
  const enableGranular = useSettingsStore((s) => s.enableGranularLineItems);

  const categoryName = slug ? CATEGORY_SLUGS[slug] || "" : "";
  const catMeta = categoryBreakdown.find((c) => c.name === categoryName);

  // Redirect debt slug to /debt
  if (slug === "debt") {
    navigate("/debt", { replace: true });
    return null;
  }

  // Granular disabled — show prompt
  if (!enableGranular) {
    return (
      <div className="min-h-screen bg-background pb-20 md:pb-8">
        <TopNav />
        <main className="container mx-auto px-4 py-6 max-w-4xl">
          <button onClick={() => navigate("/")} className="min-h-[44px] flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </button>
          <div className="mt-12 text-center space-y-4">
            <Settings className="w-10 h-10 text-muted-foreground mx-auto" />
            <h2 className="text-lg font-semibold">Granular tracking is disabled</h2>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              Enable granular tracking in Settings to view item-level records and detailed analytics for each category.
            </p>
            <Button asChild variant="outline" className="min-h-[44px]">
              <Link to="/settings">Enable in Settings</Link>
            </Button>
          </div>
        </main>
        <MobileBottomNav />
      </div>
    );
  }

  // Invalid slug
  if (!categoryName || !catMeta) {
    return (
      <div className="min-h-screen bg-background pb-20 md:pb-8">
        <TopNav />
        <main className="container mx-auto px-4 py-6 max-w-4xl">
          <button onClick={() => navigate("/")} className="min-h-[44px] flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </button>
          <div className="mt-8 text-center space-y-4">
            <p className="text-muted-foreground">Category not found</p>
            <p className="text-xs text-muted-foreground">Available categories:</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {Object.entries(CATEGORY_SLUGS)
                .filter(([k]) => k !== "debt")
                .map(([key, name]) => (
                  <Link key={key} to={`/category/${key}`} className="text-xs px-3 py-1.5 rounded-md bg-muted hover:bg-muted/80 transition-colors min-h-[44px] flex items-center">
                    {name}
                  </Link>
                ))}
            </div>
          </div>
        </main>
        <MobileBottomNav />
      </div>
    );
  }

  return <CategoryDetailContent categoryName={categoryName} catMeta={catMeta} formatMoney={formatMoney} enableGranular={enableGranular} />;
};

/* Extracted to avoid hook rules with early returns */
const CategoryDetailContent = ({
  categoryName,
  catMeta,
  formatMoney,
  enableGranular,
}: {
  categoryName: string;
  catMeta: { color: string; percent: number };
  formatMoney: (n: number) => string;
  enableGranular: boolean;
}) => {
  const navigate = useNavigate();

  const transactions = useMemo(
    () => personalTransactions.filter((t) => t.category === categoryName),
    [categoryName]
  );

  const totalSpent = transactions.reduce((s, t) => s + t.amount, 0);
  const avgPerTransaction = transactions.length > 0 ? Math.round(totalSpent / transactions.length) : 0;

  const allLineItems = useMemo(() => {
    if (!enableGranular) return [];
    return transactions.flatMap((t) => getLineItems(t.id));
  }, [transactions, enableGranular]);

  const topItems = useMemo(() => {
    const map = new Map<string, number>();
    allLineItems.forEach((li) => {
      map.set(li.name, (map.get(li.name) || 0) + li.amount);
    });
    return Array.from(map.entries())
      .map(([name, amount]) => ({ name, amount }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 8);
  }, [allLineItems]);

  const dailyTrend = useMemo(() => {
    const map = new Map<string, number>();
    transactions.forEach((t) => {
      map.set(t.date, (map.get(t.date) || 0) + t.amount);
    });
    return Array.from(map.entries())
      .map(([date, amount]) => ({ date: date.slice(5), amount }))
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [transactions]);

  const [expandedTx, setExpandedTx] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      <TopNav />
      <main className="container mx-auto px-4 py-6 max-w-4xl space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/")}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg hover:bg-muted transition-colors"
            aria-label="Back to Dashboard"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold">{categoryName}</h1>
            <p className="text-sm text-muted-foreground">{transactions.length} transactions this month</p>
          </div>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="finance-card">
            <p className="text-xs text-muted-foreground">Total Spent</p>
            <p className="text-lg font-bold font-mono">{formatMoney(totalSpent)}</p>
          </div>
          <div className="finance-card">
            <p className="text-xs text-muted-foreground">Avg / Transaction</p>
            <p className="text-lg font-bold font-mono">{formatMoney(avgPerTransaction)}</p>
          </div>
          <div className="finance-card">
            <p className="text-xs text-muted-foreground">% of Expenses</p>
            <p className="text-lg font-bold font-mono">{catMeta.percent}%</p>
          </div>
          <div className="finance-card">
            <p className="text-xs text-muted-foreground">Transactions</p>
            <p className="text-lg font-bold font-mono">{transactions.length}</p>
          </div>
        </div>

        {/* Trend Chart */}
        {dailyTrend.length > 1 && (
          <section className="finance-card">
            <h2 className="section-title mb-4">Spending Trend</h2>
            <div className="h-[180px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dailyTrend}>
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} className="fill-muted-foreground" />
                  <YAxis tick={{ fontSize: 11 }} className="fill-muted-foreground" width={50} />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (!active || !payload?.[0]) return null;
                      return (
                        <div className="glass-effect rounded-lg p-2 shadow-xl text-xs">
                          <p>{formatMoney(payload[0].value as number)}</p>
                        </div>
                      );
                    }}
                  />
                  <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
                    {dailyTrend.map((_, i) => (
                      <Cell key={i} fill={catMeta.color} fillOpacity={0.8} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>
        )}

        {/* Top Items (granular only) */}
        {enableGranular && topItems.length > 0 && (
          <section className="finance-card">
            <div className="flex items-center gap-2 mb-4">
              <Package className="w-4 h-4 text-muted-foreground" />
              <h2 className="section-title">Top Items</h2>
            </div>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topItems} layout="vertical">
                  <XAxis type="number" tick={{ fontSize: 10 }} className="fill-muted-foreground" />
                  <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 10 }} className="fill-muted-foreground" />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (!active || !payload?.[0]) return null;
                      return (
                        <div className="glass-effect rounded-lg p-2 shadow-xl text-xs">
                          <p>{formatMoney(payload[0].value as number)}</p>
                        </div>
                      );
                    }}
                  />
                  <Bar dataKey="amount" radius={[0, 4, 4, 0]}>
                    {topItems.map((_, i) => (
                      <Cell key={i} fill={catMeta.color} fillOpacity={0.7 + i * 0.03} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>
        )}

        {/* Transaction Table */}
        <section className="finance-card">
          <h2 className="section-title mb-4">Transactions</h2>
          <div className="space-y-1">
            {transactions.map((tx) => {
              const lineItems = enableGranular ? getLineItems(tx.id) : [];
              const isExpanded = expandedTx === tx.id;
              const hasItems = lineItems.length > 0;

              return (
                <div key={tx.id} className="border-b border-border last:border-0">
                  <button
                    onClick={() => hasItems && setExpandedTx(isExpanded ? null : tx.id)}
                    className={`w-full flex items-center justify-between py-3 min-h-[44px] ${hasItems ? "cursor-pointer" : "cursor-default"}`}
                    disabled={!hasItems}
                    aria-expanded={hasItems ? isExpanded : undefined}
                  >
                    <div className="text-left">
                      <p className="text-sm font-medium">{tx.vendor || tx.note}</p>
                      <p className="text-xs text-muted-foreground">{tx.date} · {tx.account}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-mono font-semibold">{formatMoney(tx.amount)}</span>
                      {hasItems && (
                        isExpanded
                          ? <ChevronUp className="w-4 h-4 text-muted-foreground" />
                          : <ChevronDown className="w-4 h-4 text-muted-foreground" />
                      )}
                    </div>
                  </button>

                  {isExpanded && hasItems && (
                    <div className="pb-3 pl-4 space-y-1">
                      <div className="grid grid-cols-[1fr_auto_auto] gap-x-3 text-[10px] text-muted-foreground font-medium uppercase tracking-wider pb-1 border-b border-border">
                        <span>Item</span>
                        <span>Qty</span>
                        <span className="text-right">Amount</span>
                      </div>
                      {lineItems.map((li) => (
                        <div key={li.id} className="grid grid-cols-[1fr_auto_auto] gap-x-3 text-xs py-1">
                          <span className="truncate">{li.name}</span>
                          <span className="text-muted-foreground">
                            {li.quantity ? `${li.quantity}${li.unit ? ` ${li.unit}` : ""}` : "—"}
                          </span>
                          <span className="text-right font-mono">{formatMoney(li.amount)}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            {transactions.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-8">No transactions in this category</p>
            )}
          </div>
        </section>
      </main>
      <MobileBottomNav />
    </div>
  );
};

export default CategoryDetailPage;
