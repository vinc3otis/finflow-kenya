import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  useSettingsStore,
  CATEGORIES,
  type CurrencyCode,
  type AITone,
} from "@/stores/useSettingsStore";
import TopNav from "@/components/dashboard/TopNav";
import { toast } from "@/hooks/use-toast";

const COMMON_TIMEZONES = [
  "Africa/Nairobi",
  "Africa/Lagos",
  "Africa/Cairo",
  "Africa/Johannesburg",
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "America/Sao_Paulo",
  "Europe/London",
  "Europe/Paris",
  "Europe/Berlin",
  "Europe/Moscow",
  "Asia/Dubai",
  "Asia/Kolkata",
  "Asia/Shanghai",
  "Asia/Tokyo",
  "Asia/Singapore",
  "Australia/Sydney",
  "Pacific/Auckland",
];

const ToggleRow = ({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) => (
  <div className="flex items-center justify-between py-2 min-h-[44px]">
    <span className="text-sm">{label}</span>
    <Switch checked={checked} onCheckedChange={onChange} aria-label={label} />
  </div>
);

const SettingsPage = () => {
  const navigate = useNavigate();
  const store = useSettingsStore();

  const sampleTime = useMemo(() => {
    try {
      return new Date().toLocaleString(undefined, {
        timeZone: store.timezone,
        hour12: store.hourFormat === "12h",
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return new Date().toLocaleString();
    }
  }, [store.timezone, store.hourFormat]);

  const handleReset = () => {
    store.resetToDefaults();
    toast({ title: "Settings reset", description: "All preferences restored to defaults." });
  };

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      <TopNav />
      <main className="container mx-auto px-4 py-6 max-w-2xl space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg hover:bg-muted transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold">Settings</h1>
            <p className="text-sm text-muted-foreground">Personal preferences</p>
          </div>
        </div>

        {/* Currency */}
        <section className="finance-card">
          <h2 className="section-title mb-1">Currency</h2>
          <p className="text-xs text-muted-foreground mb-4">
            Values are shown in your selected currency (mock conversion).
          </p>
          <Select
            value={store.currency}
            onValueChange={(v) => store.setCurrency(v as CurrencyCode)}
          >
            <SelectTrigger className="min-h-[44px]" aria-label="Currency">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="KES">KES – Kenyan Shilling</SelectItem>
              <SelectItem value="USD">USD – US Dollar</SelectItem>
              <SelectItem value="EUR">EUR – Euro</SelectItem>
              <SelectItem value="GBP">GBP – British Pound</SelectItem>
            </SelectContent>
          </Select>
        </section>

        {/* Time & Region */}
        <section className="finance-card">
          <h2 className="section-title mb-1">Time & Region</h2>
          <p className="text-xs text-muted-foreground mb-4">
            Dates and times display in your selected timezone.
          </p>

          <div className="space-y-4">
            <div>
              <Label className="text-xs text-muted-foreground font-medium">Timezone</Label>
              <Select
                value={store.timezone}
                onValueChange={(v) => store.setTimezone(v)}
              >
                <SelectTrigger className="min-h-[44px] mt-1.5" aria-label="Timezone">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {COMMON_TIMEZONES.map((tz) => (
                    <SelectItem key={tz} value={tz}>
                      {tz.replace(/_/g, " ")}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-xs text-muted-foreground font-medium">Hour Format</Label>
              <Select
                value={store.hourFormat}
                onValueChange={(v) => store.setHourFormat(v as "12h" | "24h")}
              >
                <SelectTrigger className="min-h-[44px] mt-1.5" aria-label="Hour format">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="24h">24-hour (14:30)</SelectItem>
                  <SelectItem value="12h">12-hour (2:30 PM)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <p className="text-xs text-muted-foreground">
              Preview: {sampleTime}
            </p>
          </div>
        </section>


        <section className="finance-card">
          <h2 className="section-title mb-1">Dashboard Sections</h2>
          <p className="text-xs text-muted-foreground mb-3">
            Show or hide dashboard widgets.
          </p>
          <ToggleRow
            label="Budget Tracking"
            checked={store.showBudgetTracking}
            onChange={(v) => store.setSection("showBudgetTracking", v)}
          />
          <ToggleRow
            label="Upcoming Payments"
            checked={store.showUpcomingPayments}
            onChange={(v) => store.setSection("showUpcomingPayments", v)}
          />
          <ToggleRow
            label="AI Financial Coach"
            checked={store.showAICoach}
            onChange={(v) => store.setSection("showAICoach", v)}
          />
          <ToggleRow
            label="Savings Goals"
            checked={store.showGoals}
            onChange={(v) => store.setSection("showGoals", v)}
          />
        </section>

        {/* Granular Tracking */}
        <section className="finance-card">
          <h2 className="section-title mb-1">Advanced Tracking</h2>
          <p className="text-xs text-muted-foreground mb-3">
            Enable receipt-level tracking for detailed item analytics.
          </p>
          <ToggleRow
            label="Enable Granular Line Items (Receipt-Level Tracking)"
            checked={store.enableGranularLineItems}
            onChange={(v) => store.setGranularLineItems(v)}
          />
          <p className="text-[10px] text-muted-foreground mt-1">
            {store.enableGranularLineItems
              ? "Line items are visible in category pages. Parent totals reconcile with items."
              : "Aggregate-only mode. Data is kept but line item tables are hidden."}
          </p>
        </section>

        {/* Category Visibility */}
        <section className="finance-card">
          <h2 className="section-title mb-1">Category Visibility</h2>
          <p className="text-xs text-muted-foreground mb-3">
            Hidden categories are removed from charts, budgets, and filters.
          </p>
          {CATEGORIES.map((cat) => (
            <ToggleRow
              key={cat}
              label={cat}
              checked={store.isCategoryVisible(cat)}
              onChange={(v) => store.setCategoryVisible(cat, v)}
            />
          ))}
        </section>

        {/* AI Coach Preferences */}
        <section className="finance-card">
          <h2 className="section-title mb-1">AI Financial Coach</h2>
          <p className="text-xs text-muted-foreground mb-3">
            {store.showAICoach
              ? "Customize your AI coach preferences."
              : "Enable AI Coach in Dashboard Sections to configure these."}
          </p>

          <div className={store.showAICoach ? "" : "opacity-50 pointer-events-none"}>
            <div className="border-b border-border pb-3 mb-3">
              <p className="text-xs text-muted-foreground mb-2 font-medium">Notification Types</p>
              <ToggleRow
                label="Critical Alerts"
                checked={store.aiNotifications.criticalAlerts}
                onChange={(v) => store.setAINotification("criticalAlerts", v)}
              />
              <ToggleRow
                label="Savings Tips"
                checked={store.aiNotifications.savingsTips}
                onChange={(v) => store.setAINotification("savingsTips", v)}
              />
              <ToggleRow
                label="Budget Warnings"
                checked={store.aiNotifications.budgetWarnings}
                onChange={(v) => store.setAINotification("budgetWarnings", v)}
              />
              <ToggleRow
                label="Payment Reminders"
                checked={store.aiNotifications.paymentReminders}
                onChange={(v) => store.setAINotification("paymentReminders", v)}
              />
            </div>

            <div>
              <Label className="text-xs text-muted-foreground font-medium">AI Tone</Label>
              <Select
                value={store.aiTone}
                onValueChange={(v) => store.setAITone(v as AITone)}
              >
                <SelectTrigger className="min-h-[44px] mt-1.5" aria-label="AI Tone">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="professional">Professional</SelectItem>
                  <SelectItem value="friendly">Friendly</SelectItem>
                  <SelectItem value="strict">Strict (Accountability)</SelectItem>
                  <SelectItem value="motivational">Motivational</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </section>

        {/* Reset */}
        <Button
          variant="outline"
          onClick={handleReset}
          className="w-full min-h-[44px] gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          Reset to Defaults
        </Button>
      </main>
    </div>
  );
};

export default SettingsPage;
