import { useState } from "react";
import ResponsiveModal from "@/components/ui/ResponsiveModal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import {
  usePlatformSettings,
  type CurrencyCode,
  type AITone,
  type RiskTolerance,
  type PlatformSettings,
} from "@/hooks/usePlatformSettings";
import { Palette, DollarSign, LayoutGrid, Sparkles, Bell, ChevronDown, ChevronRight } from "lucide-react";

interface SettingsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const categories = [
  "Rent",
  "Food & Groceries",
  "Transport (Matatu/Fuel)",
  "Utilities & Airtime",
  "Investment",
  "Entertainment",
  "Shopping",
  "Healthcare",
  "Black Tax",
  "M-Pesa Transfers",
  "Gifts & Giveaways",
  "Savings",
];

const sectionIcons = {
  appearance: Palette,
  currency: DollarSign,
  dashboard: LayoutGrid,
  ai: Sparkles,
  notifications: Bell,
};

type Section = keyof typeof sectionIcons;

const SettingsModal = ({ open, onOpenChange }: SettingsModalProps) => {
  const { settings, updateSettings } = usePlatformSettings();
  const [draft, setDraft] = useState<PlatformSettings>(settings);
  const [expandedSection, setExpandedSection] = useState<Section | null>("appearance");

  const handleOpenChange = (v: boolean) => {
    if (v) setDraft(settings);
    onOpenChange(v);
  };

  const patch = (p: Partial<PlatformSettings>) => setDraft((d) => ({ ...d, ...p }));

  const toggleCategory = (cat: string) => {
    const hidden = draft.hiddenCategories.includes(cat)
      ? draft.hiddenCategories.filter((c) => c !== cat)
      : [...draft.hiddenCategories, cat];
    patch({ hiddenCategories: hidden });
  };

  const patchAINotif = (key: string, val: boolean) => {
    patch({ aiNotifications: { ...draft.aiNotifications, [key]: val } });
  };

  const handleSave = () => {
    updateSettings(draft);
    onOpenChange(false);
    toast({ title: "Settings saved", description: "Your preferences have been updated." });
  };

  const toggle = (section: Section) =>
    setExpandedSection((p) => (p === section ? null : section));

  const SectionHeader = ({
    section,
    label,
  }: {
    section: Section;
    label: string;
  }) => {
    const Icon = sectionIcons[section];
    const isOpen = expandedSection === section;
    return (
      <button
        onClick={() => toggle(section)}
        className="w-full flex items-center gap-3 py-3 text-left min-h-[44px]"
        aria-expanded={isOpen}
      >
        <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
          <Icon className="w-4 h-4 text-primary" />
        </div>
        <span className="text-sm font-semibold flex-1">{label}</span>
        {isOpen ? (
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        ) : (
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        )}
      </button>
    );
  };

  const ToggleRow = ({
    label,
    checked,
    onChange,
  }: {
    label: string;
    checked: boolean;
    onChange: (v: boolean) => void;
  }) => (
    <div className="flex items-center justify-between py-1.5 min-h-[44px]">
      <span className="text-sm">{label}</span>
      <Switch checked={checked} onCheckedChange={onChange} aria-label={label} />
    </div>
  );

  return (
    <ResponsiveModal
      open={open}
      onOpenChange={handleOpenChange}
      title="Platform Settings"
      className="sm:max-w-xl"
    >
      <div className="divide-y divide-border">
        {/* ── Appearance ── */}
        <div>
          <SectionHeader section="appearance" label="Appearance" />
          {expandedSection === "appearance" && (
            <div className="pb-4 pl-11 space-y-3">
              <div className="space-y-1.5">
                <Label>Theme</Label>
                <Select
                  value={draft.theme}
                  onValueChange={(v) => patch({ theme: v as "light" | "dark" })}
                >
                  <SelectTrigger className="min-h-[44px]" aria-label="Theme">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dark">Dark Mode</SelectItem>
                    <SelectItem value="light">Light Mode</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <ToggleRow
                label="Compact Mode"
                checked={draft.compactMode}
                onChange={(v) => patch({ compactMode: v })}
              />
            </div>
          )}
        </div>

        {/* ── Currency ── */}
        <div>
          <SectionHeader section="currency" label="Currency" />
          {expandedSection === "currency" && (
            <div className="pb-4 pl-11 space-y-2">
              <Select
                value={draft.currency}
                onValueChange={(v) => patch({ currency: v as CurrencyCode })}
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
              <p className="text-xs text-muted-foreground">
                Conversion based on latest available exchange rate.
              </p>
            </div>
          )}
        </div>

        {/* ── Dashboard Toggles ── */}
        <div>
          <SectionHeader section="dashboard" label="Dashboard Features" />
          {expandedSection === "dashboard" && (
            <div className="pb-4 pl-11 space-y-3">
              <div>
                <p className="text-xs text-muted-foreground mb-2">Category Visibility</p>
                <div className="space-y-1">
                  {categories.map((cat) => (
                    <ToggleRow
                      key={cat}
                      label={cat}
                      checked={!draft.hiddenCategories.includes(cat)}
                      onChange={() => toggleCategory(cat)}
                    />
                  ))}
                </div>
              </div>
              <div className="border-t border-border pt-3">
                <p className="text-xs text-muted-foreground mb-2">Section Visibility</p>
                <ToggleRow
                  label="Budget Tracking"
                  checked={draft.enableBudgetTracking}
                  onChange={(v) => patch({ enableBudgetTracking: v })}
                />
                <ToggleRow
                  label="Upcoming Payments"
                  checked={draft.enableUpcomingPayments}
                  onChange={(v) => patch({ enableUpcomingPayments: v })}
                />
                <ToggleRow
                  label="Business Insights"
                  checked={draft.enableBusinessInsights}
                  onChange={(v) => patch({ enableBusinessInsights: v })}
                />
                <ToggleRow
                  label="Savings Goals"
                  checked={draft.enableGoals}
                  onChange={(v) => patch({ enableGoals: v })}
                />
              </div>
            </div>
          )}
        </div>

        {/* ── AI Coach ── */}
        <div>
          <SectionHeader section="ai" label="AI Financial Coach" />
          {expandedSection === "ai" && (
            <div className="pb-4 pl-11 space-y-3">
              <ToggleRow
                label="Enable AI Financial Coach"
                checked={draft.enableAICoach}
                onChange={(v) => patch({ enableAICoach: v })}
              />

              {draft.enableAICoach && (
                <>
                  <div className="border-t border-border pt-3">
                    <p className="text-xs text-muted-foreground mb-2">Notification Preferences</p>
                    <ToggleRow
                      label="Critical Alerts"
                      checked={draft.aiNotifications.criticalAlerts}
                      onChange={(v) => patchAINotif("criticalAlerts", v)}
                    />
                    <ToggleRow
                      label="Savings Tips"
                      checked={draft.aiNotifications.savingsTips}
                      onChange={(v) => patchAINotif("savingsTips", v)}
                    />
                    <ToggleRow
                      label="Budget Warnings"
                      checked={draft.aiNotifications.budgetWarnings}
                      onChange={(v) => patchAINotif("budgetWarnings", v)}
                    />
                    <ToggleRow
                      label="Payment Reminders"
                      checked={draft.aiNotifications.paymentReminders}
                      onChange={(v) => patchAINotif("paymentReminders", v)}
                    />
                    <ToggleRow
                      label="Investment Suggestions"
                      checked={draft.aiNotifications.investmentSuggestions}
                      onChange={(v) => patchAINotif("investmentSuggestions", v)}
                    />
                    <ToggleRow
                      label="Business Profit Alerts"
                      checked={draft.aiNotifications.businessProfitAlerts}
                      onChange={(v) => patchAINotif("businessProfitAlerts", v)}
                    />
                  </div>

                  <div className="border-t border-border pt-3 space-y-3">
                    <div className="space-y-1.5">
                      <Label>AI Tone</Label>
                      <Select
                        value={draft.aiTone}
                        onValueChange={(v) => patch({ aiTone: v as AITone })}
                      >
                        <SelectTrigger className="min-h-[44px]" aria-label="AI Tone">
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

                    <div className="space-y-1.5">
                      <Label>Risk Tolerance</Label>
                      <Select
                        value={draft.riskTolerance}
                        onValueChange={(v) => patch({ riskTolerance: v as RiskTolerance })}
                      >
                        <SelectTrigger className="min-h-[44px]" aria-label="Risk Tolerance">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="savings-target">Monthly Savings Target (KES)</Label>
                      <Input
                        id="savings-target"
                        type="number"
                        value={draft.monthlySavingsTarget}
                        onChange={(e) => patch({ monthlySavingsTarget: Number(e.target.value) })}
                        className="min-h-[44px]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="debt-free-date">Debt-Free Target Date</Label>
                      <Input
                        id="debt-free-date"
                        type="date"
                        value={draft.debtFreeTargetDate}
                        onChange={(e) => patch({ debtFreeTargetDate: e.target.value })}
                        className="min-h-[44px]"
                      />
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* ── Notifications ── */}
        <div>
          <SectionHeader section="notifications" label="Platform Notifications" />
          {expandedSection === "notifications" && (
            <div className="pb-4 pl-11">
              <ToggleRow
                label="Push Notifications"
                checked={draft.pushNotifications}
                onChange={(v) => patch({ pushNotifications: v })}
              />
              <ToggleRow
                label="Email Notifications"
                checked={draft.emailNotifications}
                onChange={(v) => patch({ emailNotifications: v })}
              />
              <ToggleRow
                label="WhatsApp Alerts"
                checked={draft.whatsappAlerts}
                onChange={(v) => patch({ whatsappAlerts: v })}
              />
            </div>
          )}
        </div>
      </div>

      <div className="pt-4">
        <Button onClick={handleSave} className="w-full min-h-[44px]">
          Save Settings
        </Button>
      </div>
    </ResponsiveModal>
  );
};

export default SettingsModal;
