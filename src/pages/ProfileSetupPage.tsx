import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAuthStore } from "@/stores/useAuthStore";
import { useSettingsStore, type CurrencyCode } from "@/stores/useSettingsStore";

const GOALS = [
  "Save for emergency fund",
  "Pay off debt",
  "Budget better",
  "Track investments",
  "General tracking",
] as const;

const TIMEZONES = [
  "Africa/Nairobi",
  "Africa/Lagos",
  "Africa/Cairo",
  "Africa/Johannesburg",
  "America/New_York",
  "America/Chicago",
  "America/Los_Angeles",
  "Europe/London",
  "Europe/Berlin",
  "Asia/Dubai",
  "Asia/Kolkata",
  "Asia/Singapore",
] as const;

const ProfileSetupPage = () => {
  const navigate = useNavigate();
  const { completeSetup } = useAuthStore();
  const { setCurrency, setTimezone, setGranularLineItems } = useSettingsStore();

  const detectedTz = Intl.DateTimeFormat().resolvedOptions().timeZone || "Africa/Nairobi";

  const [currency, setCurrencyLocal] = useState<CurrencyCode>("KES");
  const [timezone, setTimezoneLocal] = useState(detectedTz);
  const [income, setIncome] = useState("");
  const [goal, setGoal] = useState("");
  const [granular, setGranular] = useState(false);

  const handleComplete = () => {
    setCurrency(currency);
    setTimezone(timezone);
    setGranularLineItems(granular);
    completeSetup();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-sm space-y-8">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">F</span>
          </div>
          <h1 className="text-xl font-semibold">Set up your profile</h1>
          <p className="text-sm text-muted-foreground">Personalize your experience</p>
        </div>

        <div className="space-y-5">
          {/* Currency */}
          <div className="space-y-2">
            <Label>Preferred Currency</Label>
            <Select value={currency} onValueChange={(v) => setCurrencyLocal(v as CurrencyCode)}>
              <SelectTrigger className="min-h-[48px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="KES">KES — Kenyan Shilling</SelectItem>
                <SelectItem value="USD">USD — US Dollar</SelectItem>
                <SelectItem value="EUR">EUR — Euro</SelectItem>
                <SelectItem value="GBP">GBP — British Pound</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Timezone */}
          <div className="space-y-2">
            <Label>Timezone</Label>
            <Select value={timezone} onValueChange={setTimezoneLocal}>
              <SelectTrigger className="min-h-[48px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {TIMEZONES.map((tz) => (
                  <SelectItem key={tz} value={tz}>
                    {tz.replace(/_/g, " ")}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Monthly Income */}
          <div className="space-y-2">
            <Label htmlFor="income">Monthly Income (optional)</Label>
            <Input
              id="income"
              type="number"
              placeholder="e.g. 150000"
              value={income}
              onChange={(e) => setIncome(e.target.value)}
              className="min-h-[48px]"
              min={0}
              max={999999999}
            />
          </div>

          {/* Goal */}
          <div className="space-y-2">
            <Label>Primary Goal (optional)</Label>
            <Select value={goal} onValueChange={setGoal}>
              <SelectTrigger className="min-h-[48px]">
                <SelectValue placeholder="Select a goal" />
              </SelectTrigger>
              <SelectContent>
                {GOALS.map((g) => (
                  <SelectItem key={g} value={g}>{g}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Granular toggle */}
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm font-medium">Granular Tracking</p>
              <p className="text-xs text-muted-foreground">Track item-level spending</p>
            </div>
            <Switch checked={granular} onCheckedChange={setGranular} />
          </div>

          <Button onClick={handleComplete} className="w-full min-h-[48px]">
            Continue to Dashboard
          </Button>

          <button
            onClick={handleComplete}
            className="w-full text-center text-xs text-muted-foreground hover:text-foreground transition-colors py-2"
          >
            Skip for now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileSetupPage;
