import { MessageCircle, ExternalLink } from "lucide-react";

const WHATSAPP_BOT_URL = "https://wa.me/yourbot";

const WhatsAppStrip = () => {
  return (
    <div id="whatsapp-strip" className="border-b border-border/50 bg-muted/30">
      <div className="container mx-auto px-4 flex items-center justify-between h-10">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <MessageCircle className="w-3.5 h-3.5 text-primary" />
          <span>Start tracking via WhatsApp</span>
        </div>
        <a
          href={WHATSAPP_BOT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary/80 transition-colors min-h-[44px]"
        >
          Open Bot
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
};

export default WhatsAppStrip;
