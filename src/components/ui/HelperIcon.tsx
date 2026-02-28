import { HelpCircle } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useIsMobile } from "@/hooks/use-mobile";

interface HelperIconProps {
  text: string;
}

const HelperIcon = ({ text }: HelperIconProps) => {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <Popover>
        <PopoverTrigger asChild>
          <button
            className="min-h-[44px] min-w-[44px] flex items-center justify-center -m-2"
            aria-label="Help"
          >
            <HelpCircle className="w-3.5 h-3.5 text-muted-foreground" />
          </button>
        </PopoverTrigger>
        <PopoverContent side="bottom" className="w-64 text-xs text-muted-foreground p-3">
          {text}
        </PopoverContent>
      </Popover>
    );
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          className="min-h-[32px] min-w-[32px] flex items-center justify-center -m-1"
          aria-label="Help"
        >
          <HelpCircle className="w-3.5 h-3.5 text-muted-foreground hover:text-foreground transition-colors" />
        </button>
      </TooltipTrigger>
      <TooltipContent side="bottom" className="max-w-[240px] text-xs">
        {text}
      </TooltipContent>
    </Tooltip>
  );
};

export default HelperIcon;
