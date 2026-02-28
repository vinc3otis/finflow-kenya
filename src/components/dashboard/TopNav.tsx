import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { CalendarDays, ChevronDown, LayoutDashboard, PiggyBank, Target, Sparkles, Bell } from "lucide-react";
import SmartAlertsBell from "@/components/dashboard/SmartAlertsBell";
import ProfileDropdown from "@/components/profile/ProfileDropdown";
import { useUserProfile } from "@/hooks/usePlatformSettings";
import WhatsAppStrip from "@/components/dashboard/WhatsAppStrip";
import QuickAddMenu from "@/components/crud/QuickAddMenu";

const TopNav = () => {
  const [dateRange] = useState("Feb 2025");
  const { profile } = useUserProfile();

  return (
    <>
      <header className="sticky top-0 z-50 glass-effect border-b border-border/50">
        <div className="container mx-auto flex items-center justify-between h-14 px-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">F</span>
            </div>
            <span className="font-semibold text-sm hidden sm:block">FinTracker</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">Good evening,</span>
              <span className="font-medium">{profile.fullName.split(" ")[0]}</span>
            </div>
            <button className="flex items-center gap-1.5 bg-muted hover:bg-muted/80 px-3 py-1.5 rounded-lg text-xs transition-colors">
              <CalendarDays className="w-3.5 h-3.5" />
              {dateRange}
              <ChevronDown className="w-3 h-3" />
            </button>
            <SmartAlertsBell />
            <ProfileDropdown />
          </div>
        </div>
      </header>

      {/* WhatsApp strip */}
      <WhatsAppStrip />

      {/* Centered outlined + Add button */}
      <div className="container mx-auto px-4 pt-3">
        <QuickAddMenu variant="inline" />
      </div>
    </>
  );
};

export default TopNav;

export const MobileBottomNav = () => {
  const [active, setActive] = useState("overview");

  const items = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "savings", label: "Savings", icon: PiggyBank },
    { id: "budget", label: "Budget", icon: Target },
    { id: "insights", label: "AI Coach", icon: Sparkles },
    { id: "alerts", label: "Alerts", icon: Bell },
  ];

  const handleClick = (item: any) => {
    setActive(item.id);
    document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass-effect border-t border-border/50 md:hidden">
      <div className="flex items-center justify-around h-14">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => handleClick(item)}
            className={`flex flex-col items-center gap-0.5 text-[10px] transition-colors ${
              active === item.id ? "text-primary" : "text-muted-foreground"
            }`}
          >
            <item.icon className="w-4.5 h-4.5" />
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
};
