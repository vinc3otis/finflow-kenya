import { useState, useEffect, useCallback } from "react";

/* ─── Currency ─── */
export type CurrencyCode = "KES" | "USD" | "EUR" | "GBP";

export const currencySymbols: Record<CurrencyCode, string> = {
  KES: "KES",
  USD: "$",
  EUR: "€",
  GBP: "£",
};

// Mock exchange rates from KES
export const exchangeRates: Record<CurrencyCode, number> = {
  KES: 1,
  USD: 0.0065,
  EUR: 0.006,
  GBP: 0.0052,
};

/* ─── AI Tone ─── */
export type AITone = "professional" | "friendly" | "strict" | "motivational";

/* ─── Risk Tolerance ─── */
export type RiskTolerance = "low" | "medium" | "high";

/* ─── Profile ─── */
export interface UserProfileData {
  fullName: string;
  phone: string;
  email: string;
  avatarUrl: string | null;
}

/* ─── Full Settings Shape ─── */
export interface PlatformSettings {
  // Appearance
  theme: "light" | "dark";
  compactMode: boolean;

  // Currency
  currency: CurrencyCode;

  // Dashboard feature toggles — categories
  hiddenCategories: string[];

  // Dashboard section toggles
  enableBudgetTracking: boolean;
  enableUpcomingPayments: boolean;
  enableBusinessInsights: boolean;
  enableGoals: boolean;

  // AI Coach
  enableAICoach: boolean;
  aiNotifications: {
    criticalAlerts: boolean;
    savingsTips: boolean;
    budgetWarnings: boolean;
    paymentReminders: boolean;
    investmentSuggestions: boolean;
    businessProfitAlerts: boolean;
  };
  aiTone: AITone;
  monthlySavingsTarget: number;
  debtFreeTargetDate: string;
  riskTolerance: RiskTolerance;

  // Platform notifications
  pushNotifications: boolean;
  emailNotifications: boolean;
  whatsappAlerts: boolean;
}

const SETTINGS_KEY = "fintracker_settings";
const PROFILE_KEY = "fintracker_profile";

const defaultSettings: PlatformSettings = {
  theme: "dark",
  compactMode: false,
  currency: "KES",
  hiddenCategories: [],
  enableBudgetTracking: true,
  enableUpcomingPayments: true,
  enableBusinessInsights: true,
  enableGoals: true,
  enableAICoach: true,
  aiNotifications: {
    criticalAlerts: true,
    savingsTips: true,
    budgetWarnings: true,
    paymentReminders: true,
    investmentSuggestions: true,
    businessProfitAlerts: true,
  },
  aiTone: "friendly",
  monthlySavingsTarget: 30000,
  debtFreeTargetDate: "2026-12-31",
  riskTolerance: "medium",
  pushNotifications: true,
  emailNotifications: false,
  whatsappAlerts: false,
};

const defaultProfile: UserProfileData = {
  fullName: "Brian Kipchoge",
  phone: "+254 712 345 678",
  email: "brian@example.com",
  avatarUrl: null,
};

function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch {
    return fallback;
  }
}

/* ─── Settings Hook ─── */
export function usePlatformSettings() {
  const [settings, setSettingsState] = useState<PlatformSettings>(() =>
    loadJSON(SETTINGS_KEY, defaultSettings)
  );

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }, [settings]);

  const updateSettings = useCallback((patch: Partial<PlatformSettings>) => {
    setSettingsState((prev) => ({ ...prev, ...patch }));
  }, []);

  const formatCurrency = useCallback(
    (amountKES: number): string => {
      const converted = amountKES * exchangeRates[settings.currency];
      const symbol = currencySymbols[settings.currency];
      if (settings.currency === "KES") {
        return `KES ${Math.round(converted).toLocaleString()}`;
      }
      return `${symbol}${converted.toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
    },
    [settings.currency]
  );

  return { settings, updateSettings, formatCurrency };
}

/* ─── Profile Hook ─── */
export function useUserProfile() {
  const [profile, setProfileState] = useState<UserProfileData>(() =>
    loadJSON(PROFILE_KEY, defaultProfile)
  );

  useEffect(() => {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  }, [profile]);

  const updateProfile = useCallback((patch: Partial<UserProfileData>) => {
    setProfileState((prev) => ({ ...prev, ...patch }));
  }, []);

  return { profile, updateProfile };
}
