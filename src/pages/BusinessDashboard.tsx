import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import TopNav, { MobileBottomNav } from "@/components/dashboard/TopNav";
import { useBusinessContext } from "@/hooks/useBusinessContext";
import BusinessSurvivalKPICards from "@/components/business/BusinessSurvivalKPICards";
import BusinessInsightsPanel from "@/components/business/BusinessInsightsPanel";
import BusinessProfitLoss from "@/components/business/BusinessProfitLoss";
import BusinessCashForecast from "@/components/business/BusinessCashForecast";
import BusinessRevenueExpenses from "@/components/business/BusinessRevenueExpenses";
import BusinessReceivables from "@/components/business/BusinessReceivables";
import BusinessObligations from "@/components/business/BusinessObligations";
import QuickAddMenu from "@/components/crud/QuickAddMenu";

const BusinessDashboard = () => {
  const { selectedBusiness } = useBusinessContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (!selectedBusiness) {
      navigate("/businesses", { replace: true });
    }
  }, [selectedBusiness, navigate]);

  if (!selectedBusiness) return null;

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      <TopNav />

      <main className="container mx-auto px-4 py-6 space-y-6">
        <section id="overview">
          <BusinessSurvivalKPICards />
        </section>

        {/* Insights + P&L side by side */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div id="insights">
            <BusinessInsightsPanel />
          </div>
          <div>
            <BusinessProfitLoss />
          </div>
        </section>

        <section id="forecast">
          <BusinessCashForecast />
        </section>

        <BusinessRevenueExpenses />

        <section id="receivables">
          <BusinessReceivables />
        </section>

        <section id="obligations">
          <BusinessObligations />
        </section>
      </main>

      <QuickAddMenu variant="fab" />
      <MobileBottomNav />
    </div>
  );
};

export default BusinessDashboard;
