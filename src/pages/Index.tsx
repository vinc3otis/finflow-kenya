import TopNav, { MobileBottomNav } from "@/components/dashboard/TopNav";
import KPICards from "@/components/dashboard/KPICards";
import CashflowChart from "@/components/dashboard/CashflowChart";
import CategoryBreakdown from "@/components/dashboard/CategoryBreakdown";
import BudgetTracking from "@/components/dashboard/BudgetTracking";
import SavingsGoals from "@/components/dashboard/SavingsGoals";
import SalaryAllocation from "@/components/dashboard/SalaryAllocation";
import AICoachPanel from "@/components/dashboard/AICoachPanel";
import UpcomingPayments from "@/components/dashboard/UpcomingPayments";
import QuickAddMenu from "@/components/crud/QuickAddMenu";
import OnboardingSpotlight from "@/components/onboarding/OnboardingSpotlight";
import { useSettingsStore } from "@/stores/useSettingsStore";

const Index = () => {
  const { showBudgetTracking, showUpcomingPayments, showAICoach, showGoals } =
    useSettingsStore();

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      <TopNav />

      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* KPI Summary Row */}
        <section id="overview">
          <KPICards />
        </section>

        {/* Upcoming Payments + AI Coach - side by side on desktop */}
        {(showUpcomingPayments || showAICoach) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {showUpcomingPayments && <UpcomingPayments />}
            {showAICoach && (
              <section id="insights">
                <AICoachPanel maxItems={3} />
              </section>
            )}
          </div>
        )}

        {/* Cashflow & Category - 2 col on desktop */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <CashflowChart />
          <CategoryBreakdown />
        </div>

        {/* Budget & Savings - 2 col on desktop */}
        {(showBudgetTracking || showGoals) && (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {showBudgetTracking && (
              <section id="budget">
                <BudgetTracking />
              </section>
            )}
            {showGoals && (
              <section id="savings">
                <SavingsGoals />
              </section>
            )}
          </div>
        )}

        {/* Salary Allocation */}
        <SalaryAllocation />
      </main>

      {/* FAB for mobile quick add */}
      <QuickAddMenu variant="fab" />
      <MobileBottomNav />
      <OnboardingSpotlight />
    </div>
  );
};

export default Index;
