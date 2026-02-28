import { useState, useEffect } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface SensitiveAmountProps {
  storageKey: string;
  value: string;
  label: string;
  defaultHidden?: boolean;
}

function getPersistedState(key: string, defaultHidden: boolean): boolean {
  try {
    const v = localStorage.getItem(`sensitive-${key}`);
    if (v !== null) return v === "true";
  } catch {}
  return defaultHidden;
}

const SensitiveAmount = ({ storageKey, value, label, defaultHidden = true }: SensitiveAmountProps) => {
  const [hidden, setHidden] = useState(() => getPersistedState(storageKey, defaultHidden));

  useEffect(() => {
    localStorage.setItem(`sensitive-${storageKey}`, String(hidden));
  }, [hidden, storageKey]);

  const toggle = (e: React.MouseEvent | React.KeyboardEvent) => {
    e.stopPropagation();
    setHidden((h) => !h);
  };

  const Icon = hidden ? EyeOff : Eye;
  const ariaLabel = hidden ? `Show amount for ${label}` : `Hide amount for ${label}`;

  return {
    amount: (
      <span
        className={hidden ? "sensitive-blur" : ""}
        style={{ transition: "filter 150ms ease, opacity 150ms ease" }}
        aria-hidden={hidden}
      >
        {value}
      </span>
    ),
    toggle: (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={toggle}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(e); } }}
              aria-label={ariaLabel}
              className="p-0.5 rounded hover:bg-muted/50 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              <Icon className="w-3.5 h-3.5 text-muted-foreground" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="top">
            <p>{hidden ? "Show amount" : "Hide amount"}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    ),
  };
};

export default SensitiveAmount;
