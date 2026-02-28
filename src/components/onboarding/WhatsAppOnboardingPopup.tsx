import { useEffect, useState } from "react";
import { MessageCircle, ExternalLink, Copy } from "lucide-react";
import ResponsiveModal from "@/components/ui/ResponsiveModal";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/stores/useAuthStore";

const WHATSAPP_BOT_URL = "https://wa.me/yourbot";

const WhatsAppOnboardingPopup = () => {
  const { isAuthenticated, hasCompletedSetup, hasSeenWhatsappPopup, dismissWhatsappPopup } = useAuthStore();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isAuthenticated && hasCompletedSetup && !hasSeenWhatsappPopup) {
      // Small delay so dashboard renders first
      const t = setTimeout(() => setOpen(true), 500);
      return () => clearTimeout(t);
    }
  }, [isAuthenticated, hasCompletedSetup, hasSeenWhatsappPopup]);

  const handleDismiss = () => {
    setOpen(false);
    dismissWhatsappPopup();
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(WHATSAPP_BOT_URL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (hasSeenWhatsappPopup) return null;

  return (
    <ResponsiveModal
      open={open}
      onOpenChange={(v) => {
        if (!v) handleDismiss();
      }}
      title="Start Tracking with WhatsApp"
      description="The fastest way to log your spending"
    >
      <div className="space-y-4 py-2">
        <div className="flex items-start gap-3 p-4 rounded-xl bg-muted/50 border border-border/50">
          <MessageCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
          <div className="space-y-1">
            <p className="text-sm">Send receipts, M-Pesa messages, or type expenses directly to the bot.</p>
            <p className="text-xs text-muted-foreground">It will automatically extract and categorize your spending.</p>
          </div>
        </div>

        <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/30 border border-border/50">
          <code className="text-xs text-muted-foreground flex-1 truncate">{WHATSAPP_BOT_URL}</code>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-colors min-h-[44px] px-2"
          >
            <Copy className="w-3.5 h-3.5" />
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>

        <a
          href={WHATSAPP_BOT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-3 rounded-xl text-sm font-medium transition-colors min-h-[48px]"
        >
          <ExternalLink className="w-4 h-4" />
          Open WhatsApp
        </a>

        <Button
          variant="ghost"
          onClick={handleDismiss}
          className="w-full text-muted-foreground min-h-[44px]"
        >
          Continue to Dashboard
        </Button>
      </div>
    </ResponsiveModal>
  );
};

export default WhatsAppOnboardingPopup;
