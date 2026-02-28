import { useState } from "react";
import { TrendingUp, TrendingDown, ArrowRight, Download } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { useBusinessContext } from "@/hooks/useBusinessContext";
import { formatKES } from "@/data/businessFinanceMockData";
import { profitAndLoss, businessCashflow } from "@/data/businessMockData";
import ResponsiveModal from "@/components/ui/ResponsiveModal";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload) return null;
  return (
    <div className="glass-effect rounded-lg p-3 shadow-xl">
      <p className="text-xs text-muted-foreground mb-1">{label}</p>
      {payload.map((entry: any) => (
        <p key={entry.name} className="text-sm font-medium" style={{ color: entry.color }}>
          {entry.name}: {formatKES(entry.value)}
        </p>
      ))}
    </div>
  );
};

// Detailed P&L breakdown from the mock data
const pnlBreakdown = [
  { section: "Revenue", items: [
    { label: "Product Sales", value: profitAndLoss.revenue.productSales },
    { label: "Service Fees", value: profitAndLoss.revenue.serviceFees },
    { label: "Other Income", value: profitAndLoss.revenue.otherIncome },
  ], total: profitAndLoss.revenue.total, totalLabel: "Total Revenue" },
  { section: "Cost of Goods Sold", items: [
    { label: "Inventory / Purchases", value: profitAndLoss.costOfGoodsSold.inventory },
    { label: "Freight & Shipping", value: profitAndLoss.costOfGoodsSold.freight },
    { label: "Packaging", value: profitAndLoss.costOfGoodsSold.packaging },
    { label: "Spoilage / Waste", value: profitAndLoss.costOfGoodsSold.spoilage },
  ], total: profitAndLoss.costOfGoodsSold.total, totalLabel: "Total COGS" },
  { section: "Operating Expenses", items: [
    { label: "Rent", value: profitAndLoss.operatingExpenses.rent },
    { label: "Salaries & Wages", value: profitAndLoss.operatingExpenses.salaries },
    { label: "Utilities", value: profitAndLoss.operatingExpenses.utilities },
    { label: "Marketing", value: profitAndLoss.operatingExpenses.marketing },
    { label: "Transport", value: profitAndLoss.operatingExpenses.transport },
    { label: "Insurance", value: profitAndLoss.operatingExpenses.insurance },
    { label: "Maintenance", value: profitAndLoss.operatingExpenses.maintenance },
    { label: "M-Pesa & Bank Charges", value: profitAndLoss.operatingExpenses.mpesaCharges },
    { label: "Miscellaneous", value: profitAndLoss.operatingExpenses.miscellaneous },
  ], total: profitAndLoss.operatingExpenses.total, totalLabel: "Total OpEx" },
  { section: "Taxes", items: [
    { label: "VAT", value: profitAndLoss.taxes.vat },
    { label: "Withholding Tax", value: profitAndLoss.taxes.withholdingTax },
    { label: "Income Tax", value: profitAndLoss.taxes.incomeTax },
  ], total: profitAndLoss.taxes.total, totalLabel: "Total Taxes" },
];

const monthlyPnL = businessCashflow.map((m) => ({
  month: m.month,
  revenue: m.revenue,
  expenses: m.expenses,
  profit: m.profit,
  margin: Math.round((m.profit / m.revenue) * 100),
}));

const BusinessProfitLoss = () => {
  const { dashboardData } = useBusinessContext();
  const [detailsOpen, setDetailsOpen] = useState(false);

  if (!dashboardData) return null;

  const { pnl } = dashboardData;
  const revChange = pnl.prevRevenue > 0
    ? ((pnl.revenue - pnl.prevRevenue) / pnl.prevRevenue * 100).toFixed(1)
    : "0";
  const profitChange = pnl.prevNetProfit !== 0
    ? ((pnl.netProfit - pnl.prevNetProfit) / Math.abs(pnl.prevNetProfit) * 100).toFixed(1)
    : "0";

  const chartData = [
    { name: "Revenue", value: pnl.revenue },
    { name: "COGS", value: pnl.cogs },
    { name: "OpEx", value: pnl.operatingExpenses },
    { name: "Net Profit", value: Math.max(pnl.netProfit, 0) },
  ];

  const chartColors = [
    "hsl(160, 84%, 39%)",
    "hsl(38, 92%, 50%)",
    "hsl(0, 72%, 51%)",
    "hsl(217, 91%, 60%)",
  ];

  const lines = [
    { label: "Revenue", value: pnl.revenue, trend: Number(revChange) },
    { label: "Cost of Goods", value: pnl.cogs },
    { label: "Gross Profit", value: pnl.grossProfit, highlight: true },
    { label: "Operating Expenses", value: pnl.operatingExpenses },
    { label: "Net Profit", value: pnl.netProfit, highlight: true, trend: Number(profitChange) },
  ];

  return (
    <div className="finance-card animate-fade-in h-full flex flex-col" style={{ animationDelay: "450ms" }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="section-title">Profit & Loss</h3>
        <span className="text-xs text-muted-foreground">This period</span>
      </div>

      {/* Summary lines */}
      <div className="space-y-2 mb-4 flex-1">
        {lines.map((line) => (
          <div
            key={line.label}
            className={`flex items-center justify-between text-sm ${
              line.highlight ? "border-t border-border pt-2" : ""
            }`}
          >
            <span className={line.highlight ? "font-semibold" : "text-muted-foreground"}>
              {line.label}
            </span>
            <div className="flex items-center gap-2">
              <span className={`font-mono text-sm ${line.highlight ? "font-bold" : ""} ${
                line.label === "Net Profit" && line.value < 0 ? "text-[hsl(var(--finance-danger))]" : ""
              }`}>
                {formatKES(line.value)}
              </span>
              {line.trend !== undefined && (
                <span className={`flex items-center gap-0.5 text-xs ${
                  line.trend >= 0 ? "trend-up" : "trend-down"
                }`}>
                  {line.trend >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {line.trend >= 0 ? "+" : ""}{line.trend}%
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Mini chart */}
      <div className="h-[100px] mt-auto">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <XAxis dataKey="name" fontSize={10} stroke="hsl(215, 20%, 55%)" tickLine={false} axisLine={false} />
            <YAxis hide />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
              {chartData.map((_, i) => (
                <Cell key={i} fill={chartColors[i]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <button
        onClick={() => setDetailsOpen(true)}
        className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-colors mt-3 font-medium min-h-[44px]"
      >
        View P&L details <ArrowRight className="w-3 h-3" />
      </button>

      {/* P&L Details Modal */}
      <ResponsiveModal
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
        title="Profit & Loss — Detailed Breakdown"
        description="Full P&L for the current period"
        className="sm:max-w-3xl"
      >
        {/* Detailed breakdown sections */}
        <div className="space-y-6">
          {pnlBreakdown.map((section) => (
            <div key={section.section}>
              <h4 className="text-sm font-semibold mb-2 text-foreground">{section.section}</h4>
              <div className="space-y-1.5">
                {section.items.map((item) => (
                  <div key={item.label} className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="font-mono">{formatKES(item.value)}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between text-sm font-semibold border-t border-border pt-1.5">
                  <span>{section.totalLabel}</span>
                  <span className="font-mono">{formatKES(section.total)}</span>
                </div>
              </div>
            </div>
          ))}

          {/* Summary totals */}
          <div className="border-t-2 border-primary/30 pt-3 space-y-2">
            <div className="flex items-center justify-between text-sm font-semibold">
              <span>Gross Profit</span>
              <span className="font-mono text-primary">{formatKES(profitAndLoss.grossProfit)}</span>
            </div>
            <div className="flex items-center justify-between text-sm font-semibold">
              <span>Operating Profit</span>
              <span className="font-mono">{formatKES(profitAndLoss.operatingProfit)}</span>
            </div>
            <div className="flex items-center justify-between text-base font-bold border-t border-border pt-2">
              <span>Net Profit</span>
              <span className="font-mono text-primary">{formatKES(profitAndLoss.netProfit)}</span>
            </div>
          </div>

          {/* Month-by-month table */}
          <div>
            <h4 className="text-sm font-semibold mb-2">Month-by-Month Summary</h4>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Month</TableHead>
                    <TableHead className="text-right">Revenue</TableHead>
                    <TableHead className="text-right">Expenses</TableHead>
                    <TableHead className="text-right">Profit</TableHead>
                    <TableHead className="text-right">Margin</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {monthlyPnL.map((row) => (
                    <TableRow key={row.month}>
                      <TableCell className="font-medium">{row.month}</TableCell>
                      <TableCell className="text-right font-mono text-sm">{formatKES(row.revenue)}</TableCell>
                      <TableCell className="text-right font-mono text-sm">{formatKES(row.expenses)}</TableCell>
                      <TableCell className={`text-right font-mono text-sm ${row.profit >= 0 ? "trend-up" : "trend-down"}`}>
                        {formatKES(row.profit)}
                      </TableCell>
                      <TableCell className="text-right text-sm">
                        <span className={row.margin >= 30 ? "badge-positive" : row.margin >= 20 ? "badge-warning" : "badge-danger"}>
                          {row.margin}%
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>

          {/* Export button (UI-only) */}
          <Button variant="outline" className="w-full min-h-[44px] gap-2">
            <Download className="w-4 h-4" />
            Export P&L Report
          </Button>
        </div>
      </ResponsiveModal>
    </div>
  );
};

export default BusinessProfitLoss;
