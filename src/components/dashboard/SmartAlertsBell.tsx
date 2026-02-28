import { useState, useRef, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { Bell } from "lucide-react";
import { smartAlerts } from "@/data/mockData";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";

const borderMap: Record<string, string> = {
  duplicate: "border-[hsl(var(--finance-warning))]/30",
  subscription: "border-[hsl(var(--finance-info))]/30",
  bill: "border-[hsl(var(--finance-warning))]/30",
  opportunity: "border-[hsl(var(--finance-positive))]/30",
};

const AlertItems = () => (
  <div className="space-y-3">
    {smartAlerts.map((alert, i) => (
      <div
        key={i}
        className={`flex items-start gap-3 rounded-xl border p-4 bg-muted/30 hover:bg-muted/50 transition-colors ${borderMap[alert.type]}`}
      >
        <span className="text-xl">{alert.icon}</span>
        <div>
          <h4 className="text-sm font-semibold">{alert.title}</h4>
          <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">
            {alert.description}
          </p>
        </div>
      </div>
    ))}
  </div>
);

const SmartAlertsBell = () => {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const isMobile = useIsMobile();
  const containerRef = useRef<HTMLDivElement>(null);
  const hoverTimeout = useRef<ReturnType<typeof setTimeout>>();
  const alertCount = smartAlerts.length;

  const isVisible = open || hovered;

  // Close on outside click (desktop)
  useEffect(() => {
    if (!open || isMobile) return;
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open, isMobile]);

  // Close on Escape
  useEffect(() => {
    if (!isVisible) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setHovered(false);
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isVisible]);

  const handleMouseEnter = useCallback(() => {
    if (isMobile) return;
    clearTimeout(hoverTimeout.current);
    setHovered(true);
  }, [isMobile]);

  const handleMouseLeave = useCallback(() => {
    if (isMobile) return;
    hoverTimeout.current = setTimeout(() => setHovered(false), 200);
  }, [isMobile]);

  const handleClick = useCallback(() => {
    if (isMobile) {
      setOpen((v) => !v);
    } else {
      setOpen((v) => !v);
      setHovered(false);
    }
  }, [isMobile]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleClick();
      }
    },
    [handleClick]
  );

  // Mobile: use Drawer
  if (isMobile) {
    return (
      <>
        <button
          onClick={handleClick}
          onKeyDown={handleKeyDown}
          className="relative min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg hover:bg-muted/80 transition-colors"
          aria-label="Smart Alerts"
          aria-haspopup="dialog"
          aria-expanded={open}
        >
          <Bell className="w-4.5 h-4.5" />
          {alertCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[hsl(var(--finance-danger))]" />
          )}
        </button>
        <Drawer open={open} onOpenChange={setOpen}>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Smart Alerts & Opportunities</DrawerTitle>
            </DrawerHeader>
            <div className="px-4 pb-6 max-h-[60vh] overflow-y-auto">
              <AlertItems />
            </div>
          </DrawerContent>
        </Drawer>
      </>
    );
  }

  // Desktop: dropdown with hover + click
  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className="relative min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg hover:bg-muted/80 transition-colors"
        aria-label="Smart Alerts"
        aria-haspopup="true"
        aria-expanded={isVisible}
      >
        <Bell className="w-4.5 h-4.5" />
        {alertCount > 0 && (
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[hsl(var(--finance-danger))]" />
        )}
      </button>

      {isVisible && createPortal(
        <div
          className="fixed inset-0 z-40 bg-background/30 backdrop-blur-[2px] transition-opacity"
          onClick={() => {
            setOpen(false);
            setHovered(false);
          }}
        />,
        document.body
      )}

      {isVisible && (
        <div className="absolute right-0 top-full mt-2 z-50 w-[380px] max-h-[70vh] overflow-y-auto rounded-xl border border-border bg-card p-5 shadow-lg animate-in fade-in-0 zoom-in-95 slide-in-from-top-2 duration-200">
          <h3 className="section-title mb-4">Smart Alerts & Opportunities</h3>
          <AlertItems />
        </div>
      )}
    </div>
  );
};

export default SmartAlertsBell;
