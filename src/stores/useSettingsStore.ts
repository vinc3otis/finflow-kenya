import { create } from "zustand";
import { persist } from "zustand/middleware";

/* ─── Types ─── */
export type CurrencyCode = "KES" | "USD" | "EUR" | "GBP";
export type AITone = "professional" | "friendly" | "strict" | "motivational";
export type RiskTolerance = "low" | "medium" | "high";

export const CATEGORIES = [
  "Rent",
  "Food & Groceries",
  "Debt",
  "Transport (Matatu/Fuel)",
  "Utilities & Airtime",
  "Investment",
  "Entertainment",
  "Shopping",
  "Healthcare",
  "Black Tax",
  "M-Pesa Transfers",
  "Gifts & Giveaways",
  "Transaction Costs",
  "Savings",
] as const;

export type CategoryName = (typeof CATEGORIES)[number];

const currencySymbols: Record<CurrencyCode, string> = {
  KES: "KES",
  USD: "$",
  EUR: "€",
  GBP: "£",
};

const fxRates: Record<CurrencyCode, number> = {
  KES: 1,
  USD: 0.0065,
  EUR: 0.006,
  GBP: 0.0052,
};

/* ─── State Shape ─── */
export interface SettingsState {
  // Appearance
  theme: "light" | "dark";

  // Currency
  currency: CurrencyCode;

  // Time & Region
  timezone: string;
  hourFormat: "12h" | "24h";

  // Section toggles
  showBudgetTracking: boolean;
  showUpcomingPayments: boolean;
  showAICoach: boolean;
  showGoals: boolean;

  // Granular line items
  enableGranularLineItems: boolean;

  // Category visibility
  categoryVisibility: Record<string, boolean>;

  // AI preferences
  aiNotifications: {
    criticalAlerts: boolean;
    savingsTips: boolean;
    budgetWarnings: boolean;
    paymentReminders: boolean;
  };
  aiTone: AITone;

  // Actions
  setTheme: (theme: "light" | "dark") => void;
  setCurrency: (currency: CurrencyCode) => void;
  setTimezone: (tz: string) => void;
  setHourFormat: (fmt: "12h" | "24h") => void;
  toggleSection: (key: "showBudgetTracking" | "showUpcomingPayments" | "showAICoach" | "showGoals") => void;
  setSection: (key: "showBudgetTracking" | "showUpcomingPayments" | "showAICoach" | "showGoals", val: boolean) => void;
  setCategoryVisible: (cat: string, visible: boolean) => void;
  setAINotification: (key: keyof SettingsState["aiNotifications"], val: boolean) => void;
  setAITone: (tone: AITone) => void;
  setGranularLineItems: (val: boolean) => void;
  resetToDefaults: () => void;

  // Derived helpers (not stored, computed)
  getCurrencySymbol: () => string;
  convertAmount: (amountKES: number) => number;
  formatMoney: (amountKES: number) => string;
  isCategoryVisible: (category: string) => boolean;
  formatDateTime: (isoString: string) => string;
  formatDateOnly: (isoString: string) => string;
  formatTimeOnly: (isoString: string) => string;
}

const defaultCategoryVisibility: Record<string, boolean> = {};
CATEGORIES.forEach((c) => {
  defaultCategoryVisibility[c] = true;
});

const defaults = {
  theme: "dark" as const,
  currency: "KES" as CurrencyCode,
  timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "Africa/Nairobi",
  hourFormat: "24h" as "12h" | "24h",
  showBudgetTracking: true,
  showUpcomingPayments: true,
  showAICoach: true,
  showGoals: true,
  enableGranularLineItems: false,
  categoryVisibility: { ...defaultCategoryVisibility },
  aiNotifications: {
    criticalAlerts: true,
    savingsTips: true,
    budgetWarnings: true,
    paymentReminders: true,
  },
  aiTone: "friendly" as AITone,
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set, get) => ({
      ...defaults,

      setTheme: (theme) => {
        set({ theme });
        applyTheme(theme);
      },
      setCurrency: (currency) => set({ currency }),
      setTimezone: (tz) => set({ timezone: tz }),
      setHourFormat: (fmt) => set({ hourFormat: fmt }),
      toggleSection: (key) => set((s) => ({ [key]: !s[key] })),
      setSection: (key, val) => set({ [key]: val }),
      setCategoryVisible: (cat, visible) =>
        set((s) => ({
          categoryVisibility: { ...s.categoryVisibility, [cat]: visible },
        })),
      setAINotification: (key, val) =>
        set((s) => ({
          aiNotifications: { ...s.aiNotifications, [key]: val },
        })),
      setAITone: (tone) => set({ aiTone: tone }),
      setGranularLineItems: (val) => set({ enableGranularLineItems: val }),
      resetToDefaults: () => {
        set(defaults);
        applyTheme(defaults.theme);
      },

      // Helpers
      getCurrencySymbol: () => currencySymbols[get().currency],
      convertAmount: (amountKES) => amountKES * fxRates[get().currency],
      formatMoney: (amountKES) => {
        const { currency } = get();
        const converted = amountKES * fxRates[currency];
        const symbol = currencySymbols[currency];
        if (currency === "KES") {
          return `KES ${Math.round(converted).toLocaleString()}`;
        }
        return `${symbol}${converted.toLocaleString(undefined, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}`;
      },
      isCategoryVisible: (category) => {
        const vis = get().categoryVisibility;
        return vis[category] !== false;
      },
      formatDateTime: (isoString) => {
        const { timezone, hourFormat } = get();
        try {
          return new Date(isoString).toLocaleString(undefined, {
            timeZone: timezone,
            hour12: hourFormat === "12h",
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          });
        } catch {
          return isoString;
        }
      },
      formatDateOnly: (isoString) => {
        const { timezone } = get();
        try {
          return new Date(isoString).toLocaleDateString(undefined, {
            timeZone: timezone,
            year: "numeric",
            month: "short",
            day: "numeric",
          });
        } catch {
          return isoString;
        }
      },
      formatTimeOnly: (isoString) => {
        const { timezone, hourFormat } = get();
        try {
          return new Date(isoString).toLocaleTimeString(undefined, {
            timeZone: timezone,
            hour12: hourFormat === "12h",
            hour: "2-digit",
            minute: "2-digit",
          });
        } catch {
          return isoString;
        }
      },
    }),
    {
      name: "fintracker-settings",
      partialize: (state) => ({
        theme: state.theme,
        currency: state.currency,
        timezone: state.timezone,
        hourFormat: state.hourFormat,
        showBudgetTracking: state.showBudgetTracking,
        showUpcomingPayments: state.showUpcomingPayments,
        showAICoach: state.showAICoach,
        showGoals: state.showGoals,
        enableGranularLineItems: state.enableGranularLineItems,
        categoryVisibility: state.categoryVisibility,
        aiNotifications: state.aiNotifications,
        aiTone: state.aiTone,
      }),
    }
  )
);

/* ─── Theme side-effect ─── */
function applyTheme(theme: "light" | "dark") {
  document.documentElement.classList.toggle("dark", theme === "dark");
  document.documentElement.classList.toggle("light", theme === "light");
}

// Apply theme on load (before first render)
const stored = localStorage.getItem("fintracker-settings");
if (stored) {
  try {
    const parsed = JSON.parse(stored);
    if (parsed?.state?.theme) {
      applyTheme(parsed.state.theme);
    }
  } catch {}
}
