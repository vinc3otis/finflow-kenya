import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface ResponsiveModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
  preventOutsideClose?: boolean;
}

const ResponsiveModal = ({
  open,
  onOpenChange,
  title,
  description,
  children,
  className,
  preventOutsideClose = false,
}: ResponsiveModalProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          // Mobile-first: avoid centered transform (causes keyboard jitter/fidget on phones)
          "w-screen h-[100dvh] max-w-none rounded-none p-0 overflow-y-auto",
          "left-0 top-0 translate-x-0 translate-y-0",
          // Desktop fallback
          "sm:w-[95vw] sm:max-w-lg sm:h-auto sm:max-h-[90dvh] sm:rounded-lg sm:p-6 sm:overflow-y-auto",
          "sm:left-[50%] sm:top-[50%] sm:-translate-x-1/2 sm:-translate-y-1/2",
          className
        )}
        onInteractOutside={preventOutsideClose ? (e) => e.preventDefault() : undefined}
        onEscapeKeyDown={preventOutsideClose ? (e) => e.preventDefault() : undefined}
      >
        <div className="px-4 pt-4 pb-6">
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            {description && <DialogDescription>{description}</DialogDescription>}
          </DialogHeader>
          <div className="mt-4">{children}</div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ResponsiveModal;
