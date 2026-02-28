import { useState, useEffect, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/stores/useAuthStore";

interface SpotlightStep {
  targetId: string;
  title: string;
  description: string;
}

const STEPS: SpotlightStep[] = [
  {
    targetId: "overview",
    title: "Your Financial Overview",
    description: "This shows your total balance, income, expenses, and net worth at a glance.",
  },
  {
    targetId: "quick-add-inline",
    title: "Add Transactions",
    description: "Quickly add expenses, income, transfers, or debts with one tap.",
  },
  {
    targetId: "category-breakdown",
    title: "Where Your Money Goes",
    description: "See spending by category. Enable granular tracking in Settings for item-level detail.",
  },
  {
    targetId: "whatsapp-strip",
    title: "Track via WhatsApp",
    description: "Send receipts and M-Pesa messages to auto-track your spending.",
  },
];

const STORAGE_KEY = "fintracker-onboarding-complete";

const OnboardingSpotlight = () => {
  const { isAuthenticated, hasCompletedSetup, hasSeenWhatsappPopup } = useAuthStore();
  const [currentStep, setCurrentStep] = useState(0);
  const [active, setActive] = useState(false);
  const [rect, setRect] = useState<DOMRect | null>(null);
  const rafRef = useRef<number>();

  // Only show after WhatsApp popup has been dismissed and setup is done
  useEffect(() => {
    if (!isAuthenticated || !hasCompletedSetup || !hasSeenWhatsappPopup) return;
    const done = localStorage.getItem(STORAGE_KEY);
    if (done === "true") return;
    // Delay to let dashboard render
    const t = setTimeout(() => setActive(true), 800);
    return () => clearTimeout(t);
  }, [isAuthenticated, hasCompletedSetup, hasSeenWhatsappPopup]);

  const updateRect = useCallback(() => {
    if (!active) return;
    const step = STEPS[currentStep];
    const el = document.getElementById(step.targetId);
    if (el) {
      const r = el.getBoundingClientRect();
      setRect(r);
    } else {
      setRect(null);
    }
  }, [active, currentStep]);

  useEffect(() => {
    updateRect();
    const handleScroll = () => {
      cancelAnimationFrame(rafRef.current!);
      rafRef.current = requestAnimationFrame(updateRect);
    };
    window.addEventListener("scroll", handleScroll, true);
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("resize", handleScroll);
      cancelAnimationFrame(rafRef.current!);
    };
  }, [updateRect]);

  // Scroll target into view
  useEffect(() => {
    if (!active) return;
    const step = STEPS[currentStep];
    const el = document.getElementById(step.targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      // Update rect after scroll settles
      const t = setTimeout(updateRect, 400);
      return () => clearTimeout(t);
    }
  }, [active, currentStep, updateRect]);

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep((s) => s + 1);
    } else {
      handleDismiss();
    }
  };

  const handleDismiss = () => {
    setActive(false);
    localStorage.setItem(STORAGE_KEY, "true");
  };

  if (!active || !rect) return null;

  const padding = 8;
  const highlightStyle = {
    top: rect.top - padding,
    left: rect.left - padding,
    width: rect.width + padding * 2,
    height: rect.height + padding * 2,
  };

  // Position tooltip below or above the highlight
  const tooltipBelow = rect.top < window.innerHeight / 2;
  const tooltipStyle: React.CSSProperties = {
    position: "fixed" as const,
    left: Math.max(16, Math.min(rect.left, window.innerWidth - 340)),
    ...(tooltipBelow
      ? { top: rect.bottom + padding + 12 }
      : { bottom: window.innerHeight - rect.top + padding + 12 }),
    zIndex: 10002,
  };

  return createPortal(
    <>
      {/* Backdrop with cutout */}
      <div
        className="fixed inset-0 z-[10000] transition-opacity duration-300"
        style={{
          background: "rgba(0,0,0,0.6)",
          backdropFilter: "blur(2px)",
        }}
        onClick={handleDismiss}
      />

      {/* Highlight ring */}
      <div
        className="fixed z-[10001] rounded-xl border-2 border-primary transition-all duration-300 pointer-events-none"
        style={{
          ...highlightStyle,
          boxShadow: "0 0 0 9999px rgba(0,0,0,0.55), 0 0 20px 4px hsl(160 84% 39% / 0.3)",
        }}
      />

      {/* Tooltip card */}
      <div
        className="w-[320px] max-w-[calc(100vw-32px)] rounded-xl border border-border bg-card p-5 shadow-xl animate-fade-in"
        style={tooltipStyle}
      >
        {/* Step indicator */}
        <div className="flex items-center gap-1.5 mb-3">
          {STEPS.map((_, i) => (
            <div
              key={i}
              className={`h-1 rounded-full transition-all duration-300 ${
                i === currentStep ? "w-6 bg-primary" : i < currentStep ? "w-3 bg-primary/50" : "w-3 bg-muted"
              }`}
            />
          ))}
        </div>

        <h3 className="text-sm font-semibold mb-1">{STEPS[currentStep].title}</h3>
        <p className="text-xs text-muted-foreground leading-relaxed mb-4">
          {STEPS[currentStep].description}
        </p>

        <div className="flex items-center justify-between">
          <button
            onClick={handleDismiss}
            className="text-xs text-muted-foreground hover:text-foreground transition-colors min-h-[44px] px-2"
          >
            Skip
          </button>
          <Button onClick={handleNext} size="sm" className="min-h-[36px]">
            {currentStep < STEPS.length - 1 ? "Next" : "Got it"}
          </Button>
        </div>
      </div>
    </>,
    document.body
  );
};

export default OnboardingSpotlight;
