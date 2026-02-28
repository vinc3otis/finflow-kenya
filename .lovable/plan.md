
# Quick Wins -- Personal Dashboard Refinements

## Overview
Six targeted improvements to the existing personal dashboard: preserve Budget Health Score as a mini-badge, harden Cash Runway formula, add smart "View all" links in Upcoming Payments, unify transaction data, persist Insights "Applied" state, and ensure mobile card views include actions.

---

## 1. Keep Budget Health Score as Mini-Badge

**File: `src/components/dashboard/KPICards.tsx`** (modify)

- Remove "Budget Health Score" from the main 6-card KPI row (replace with Cash Runway + Net Worth as previously planned)
- **Do NOT delete it entirely**

**File: `src/components/dashboard/BudgetTracking.tsx`** (modify)

- Add a small "Health: 78/100" badge next to the existing header badge (the "Healthy"/"Caution"/"Over budget" one)
- Render it as a compact pill: `HeartPulse` icon + score + "/100"
- Uses the same color logic: green (70+), amber (50-69), red (<50)
- This keeps it visible where it's contextually relevant without consuming a KPI slot

---

## 2. Cash Runway Formula with Fallback

**File: `src/components/dashboard/KPICards.tsx`** (modify)

When computing Cash Runway:
- Formula: `totalBalance / monthlyExpenses` (rounded to 1 decimal)
- If `monthlyExpenses` is 0, null, or undefined: display "--" as the value
- Add a Tooltip (using existing `TooltipProvider`/`Tooltip` components) on the "--" state: "Needs 1+ weeks of expense data"
- Status badge logic: Safe (6+ months, green), Watch (3-5, amber), Risk (<3, red)

---

## 3. Upcoming Payments -- Smart "View All" + Debt Link

**File: `src/components/dashboard/UpcomingPayments.tsx`** (new, as previously planned)

- Primary "View all" link always goes to `/transactions`
- After the item list, check if any upcoming payment has `category === "loan"` or `category === "debt"`
- If yes, render a secondary subtle link: "View debt payments" pointing to `/debt`
- If no debt items exist, omit the secondary link entirely
- This keeps navigation intent-driven without cluttering

---

## 4. Unify Transaction Data Source

**File: `src/data/mockData.ts`** (modify)

- Add a single `personalTransactions` array (20 items) that covers both income and expenses
- Include fields: id, type ("income"/"expense"), amount, date, category, account, note, vendor
- Ensure the existing `cashflowData` and `categoryBreakdown` remain as pre-aggregated summaries (they stay unchanged)
- The new transactions list is the source of truth for the Transactions page and Upcoming Payments widget
- Add `upcomingPayments` derived or separate array (6 items) for the dashboard widget
- Add `debtItems` array (5 debts: M-Shwari, Fuliza, SACCO, credit card, bank loan) and `debtSummary` object
- Add `netWorthData` with assets and liabilities for Net Worth KPI

No parallel/duplicate data -- charts keep using their aggregated arrays, detail pages use the transaction list.

---

## 5. Insights "Applied" Toggle with localStorage

**File: `src/components/dashboard/AICoachPanel.tsx`** (modify)

- Add `priority` field to insight rendering: map existing types to priority labels (warning = "Critical", tip = "Important", positive/info = "Opportunity")
- Show priority as a small colored badge on each insight card
- Sort insights: Critical first, then Important, then Opportunity
- Add an "Applied" toggle button on each insight (small checkmark button)
- State managed via `useState` initialized from `localStorage.getItem("appliedInsights")`
- On toggle, update both state and `localStorage.setItem("appliedInsights", JSON.stringify(...))`
- Applied insights get a muted/dimmed style (reduced opacity, strikethrough on title, or a subtle green checkmark overlay)
- Add "View all insights" link at the bottom pointing to `/insights`

---

## 6. Mobile Table-to-Card Actions

This applies to all detail pages being built (Transactions, Budgets, Goals, Debt, Insights). The rule:

- Mobile card views must include the same action buttons available in desktop table rows
- Actions render as small icon buttons or a "..." overflow menu at the card's top-right corner
- Tapping "..." opens a dropdown with: Edit, Delete, View Details (as applicable per page)
- Minimum touch target: 44px for all interactive elements
- Filters on mobile pages use a bottom Sheet (already planned, this reinforces the pattern)

No new files needed for this -- it's an implementation guideline for each detail page component.

---

## File Summary

**Modified files (4):**
- `src/data/mockData.ts` -- add personalTransactions, upcomingPayments, debtItems, debtSummary, netWorthData
- `src/components/dashboard/KPICards.tsx` -- swap Investment Contribution + Budget Health Score for Cash Runway (with fallback) + Net Worth
- `src/components/dashboard/BudgetTracking.tsx` -- add Budget Health Score mini-badge in header
- `src/components/dashboard/AICoachPanel.tsx` -- add priority badges, "Applied" toggle with localStorage, "View all" link

**New files (1):**
- `src/components/dashboard/UpcomingPayments.tsx` -- compact widget with smart "View all" + conditional debt link

**Implementation guideline (no file):**
- Mobile card views on all detail pages must include action buttons matching desktop table row actions
