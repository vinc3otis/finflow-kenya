import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import {
  type Business,
  getStoredBusinesses,
  saveBusinesses,
  getSelectedBusinessId,
  setSelectedBusinessId as persistSelectedId,
  getDashboardData,
  type BusinessDashboardData,
} from "@/data/businessesData";

export type DateRangeMode = "month" | "3months" | "6months" | "custom";

export interface DateRange {
  mode: DateRangeMode;
  label: string;
  startMonth?: number; // 0-indexed
  endMonth?: number;
  year?: number;
}

interface BusinessContextValue {
  businesses: Business[];
  selectedBusiness: Business | null;
  dashboardData: BusinessDashboardData | null;
  dateRange: DateRange;
  selectBusiness: (id: string) => void;
  addBusiness: (biz: Omit<Business, "id" | "createdAt">) => string;
  setDateRange: (range: DateRange) => void;
}

const BusinessContext = createContext<BusinessContextValue | null>(null);

export function BusinessProvider({ children }: { children: ReactNode }) {
  const [businesses, setBusinesses] = useState<Business[]>(getStoredBusinesses);
  const [selectedId, setSelectedId] = useState<string | null>(getSelectedBusinessId);
  const [dateRange, setDateRange] = useState<DateRange>({
    mode: "month",
    label: "Feb 2025",
    startMonth: 1,
    endMonth: 1,
    year: 2025,
  });

  const selectedBusiness = businesses.find((b) => b.id === selectedId) || null;
  const dashboardData = selectedId ? getDashboardData(selectedId) : null;

  const selectBusiness = useCallback((id: string) => {
    setSelectedId(id);
    persistSelectedId(id);
  }, []);

  const addBusiness = useCallback((biz: Omit<Business, "id" | "createdAt">) => {
    const id = `biz-${Date.now()}`;
    const newBiz: Business = {
      ...biz,
      id,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setBusinesses((prev) => {
      const updated = [...prev, newBiz];
      saveBusinesses(updated);
      return updated;
    });
    selectBusiness(id);
    return id;
  }, [selectBusiness]);

  return (
    <BusinessContext.Provider
      value={{
        businesses,
        selectedBusiness,
        dashboardData,
        dateRange,
        selectBusiness,
        addBusiness,
        setDateRange,
      }}
    >
      {children}
    </BusinessContext.Provider>
  );
}

export function useBusinessContext() {
  const ctx = useContext(BusinessContext);
  if (!ctx) throw new Error("useBusinessContext must be inside BusinessProvider");
  return ctx;
}
