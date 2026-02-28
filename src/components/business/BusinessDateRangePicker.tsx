import { useState, forwardRef } from "react";
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { useBusinessContext, type DateRange, type DateRangeMode } from "@/hooks/useBusinessContext";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription,
} from "@/components/ui/drawer";
import {
  Popover, PopoverContent, PopoverTrigger,
} from "@/components/ui/popover";

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const PRESETS: { mode: DateRangeMode; label: string }[] = [
  { mode: "month", label: "This Month" },
  { mode: "3months", label: "Last 3 Months" },
  { mode: "6months", label: "Last 6 Months" },
  { mode: "custom", label: "Custom Range" },
];

const BusinessDateRangePicker = () => {
  const { dateRange, setDateRange } = useBusinessContext();
  const isMobile = useIsMobile();
  const [open, setOpen] = useState(false);
  const [showCustom, setShowCustom] = useState(false);
  const [year, setYear] = useState(2025);
  const [rangeStart, setRangeStart] = useState<{ month: number; year: number } | null>(null);
  const [rangeEnd, setRangeEnd] = useState<{ month: number; year: number } | null>(null);

  const handlePreset = (mode: DateRangeMode) => {
    if (mode === "custom") {
      setShowCustom(true);
      return;
    }
    const now = new Date();
    const labels: Record<string, string> = {
      month: `${MONTH_NAMES[now.getMonth()]} ${now.getFullYear()}`,
      "3months": "Last 3 Months",
      "6months": "Last 6 Months",
    };
    setDateRange({ mode, label: labels[mode] || mode });
    setOpen(false);
    setShowCustom(false);
  };

  const handleMonthClick = (monthIdx: number) => {
    const clicked = { month: monthIdx, year };
    if (!rangeStart || (rangeStart && rangeEnd)) {
      // Start new selection
      setRangeStart(clicked);
      setRangeEnd(null);
    } else {
      // Complete the range
      setRangeEnd(clicked);
    }
  };

  const toAbsolute = (p: { month: number; year: number }) => p.year * 12 + p.month;

  const isInRange = (monthIdx: number) => {
    if (!rangeStart) return false;
    const current = { month: monthIdx, year };
    const startAbs = toAbsolute(rangeStart);
    const endAbs = rangeEnd ? toAbsolute(rangeEnd) : startAbs;
    const s = Math.min(startAbs, endAbs);
    const e = Math.max(startAbs, endAbs);
    const c = toAbsolute(current);
    return c >= s && c <= e;
  };

  const isEndpoint = (monthIdx: number) => {
    const c = toAbsolute({ month: monthIdx, year });
    const startAbs = rangeStart ? toAbsolute(rangeStart) : -1;
    const endAbs = rangeEnd ? toAbsolute(rangeEnd) : -1;
    return c === startAbs || c === endAbs;
  };

  const handleApply = () => {
    if (!rangeStart) return;
    const start = rangeStart;
    const end = rangeEnd || rangeStart;
    const s = toAbsolute(start) <= toAbsolute(end) ? start : end;
    const e = toAbsolute(start) <= toAbsolute(end) ? end : start;

    const label =
      s.month === e.month && s.year === e.year
        ? `${MONTH_NAMES[s.month]} ${s.year}`
        : s.year === e.year
          ? `${MONTH_NAMES[s.month]} – ${MONTH_NAMES[e.month]} ${s.year}`
          : `${MONTH_NAMES[s.month]} ${s.year} – ${MONTH_NAMES[e.month]} ${e.year}`;

    setDateRange({
      mode: "custom",
      label,
      startMonth: s.month,
      endMonth: e.month,
      year: s.year,
    });
    setOpen(false);
    setShowCustom(false);
  };

  const MenuContent = () => (
    <div className="space-y-2">
      {/* Presets */}
      <div className="space-y-1">
        {PRESETS.map((p) => (
          <button
            key={p.mode}
            onClick={() => handlePreset(p.mode)}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
              dateRange.mode === p.mode && !showCustom
                ? "bg-primary text-primary-foreground"
                : "hover:bg-muted text-foreground"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Custom month grid with year navigation */}
      {showCustom && (
        <div className="border-t border-border pt-3 space-y-3">
          {/* Year navigator */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => setYear((y) => y - 1)}
              className="p-1.5 rounded-md hover:bg-muted transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-sm font-semibold">{year}</span>
            <button
              onClick={() => setYear((y) => y + 1)}
              className="p-1.5 rounded-md hover:bg-muted transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Month grid */}
          <div className="grid grid-cols-4 gap-1.5">
            {MONTH_NAMES.map((m, i) => (
              <button
                key={m}
                onClick={() => handleMonthClick(i)}
                className={`px-2 py-2 rounded-lg text-xs font-medium transition-all ${
                  isInRange(i)
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                } ${isEndpoint(i) ? "ring-2 ring-primary/50" : ""}`}
              >
                {m}
              </button>
            ))}
          </div>

          {/* Selection hint */}
          <p className="text-[10px] text-muted-foreground text-center">
            {!rangeStart
              ? "Click a month to start"
              : !rangeEnd
                ? "Click another month to complete range"
                : "Click a month to start a new range"}
          </p>

          <div className="flex gap-2">
            <button
              onClick={() => { setShowCustom(false); setRangeStart(null); setRangeEnd(null); }}
              className="flex-1 px-3 py-2 rounded-lg text-xs bg-muted text-muted-foreground hover:text-foreground transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleApply}
              disabled={!rangeStart}
              className="flex-1 px-3 py-2 rounded-lg text-xs bg-primary text-primary-foreground font-medium transition-colors disabled:opacity-50"
            >
              Apply
            </button>
          </div>
        </div>
      )}
    </div>
  );

  const TriggerButton = forwardRef<HTMLButtonElement, React.ComponentPropsWithoutRef<"button">>(
    (props, ref) => (
      <button
        ref={ref}
        {...props}
        className="flex items-center gap-1.5 bg-muted hover:bg-muted/80 px-3 py-1.5 rounded-lg text-xs transition-colors"
      >
        <CalendarDays className="w-3.5 h-3.5" />
        {dateRange.label}
        <ChevronDown className={`w-3 h-3 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
    )
  );

  // Mobile: drawer
  if (isMobile) {
    return (
      <>
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-1.5 bg-muted hover:bg-muted/80 px-3 py-1.5 rounded-lg text-xs transition-colors"
        >
          <CalendarDays className="w-3.5 h-3.5" />
          {dateRange.label}
          <ChevronDown className="w-3 h-3" />
        </button>
        <Drawer open={open} onOpenChange={(v) => { setOpen(v); if (!v) { setShowCustom(false); setRangeStart(null); setRangeEnd(null); } }}>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Select Date Range</DrawerTitle>
              <DrawerDescription>Choose a time period for your dashboard</DrawerDescription>
            </DrawerHeader>
            <div className="p-4 pb-8">
              <MenuContent />
            </div>
          </DrawerContent>
        </Drawer>
      </>
    );
  }

  // Desktop: anchored popover
  return (
    <Popover open={open} onOpenChange={(v) => { setOpen(v); if (!v) { setShowCustom(false); setRangeStart(null); setRangeEnd(null); } }}>
      <PopoverTrigger asChild>
        <TriggerButton />
      </PopoverTrigger>
      <PopoverContent align="end" className="w-64 p-3">
        <MenuContent />
      </PopoverContent>
    </Popover>
  );
};

export default BusinessDateRangePicker;
