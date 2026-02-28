import { useState } from "react";
import { MessageSquarePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { toast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const FeedbackForm = ({ onClose }: { onClose: () => void }) => {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    if (!subject || !message.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({ title: "Thanks for your feedback!", description: "We'll review it shortly." });
      onClose();
    }, 600);
  };

  return (
    <div className="space-y-4 py-2">
      <div className="space-y-2">
        <Label className="text-sm font-medium text-foreground">Subject</Label>
        <Select value={subject} onValueChange={setSubject}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select a topic" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="bug">Bug</SelectItem>
            <SelectItem value="feature">Feature request</SelectItem>
            <SelectItem value="billing">Billing</SelectItem>
            <SelectItem value="other">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label className="text-sm font-medium text-foreground">Message</Label>
        <Textarea
          placeholder="Tell us what's on your mind..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
        />
      </div>
      <div className="space-y-2">
        <Label className="text-sm font-medium text-muted-foreground">Email (optional)</Label>
        <Input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <Button
        onClick={handleSubmit}
        disabled={!subject || !message.trim() || loading}
        className="w-full font-semibold"
      >
        {loading ? "Sending..." : "Submit Feedback"}
      </Button>
    </div>
  );
};

const FeedbackModal = () => {
  const [open, setOpen] = useState(false);
  const isMobile = useIsMobile();

  const trigger = (
    <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
      <MessageSquarePlus className="h-3.5 w-3.5" />
      Feedback
    </button>
  );

  if (isMobile) {
    return (
      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerTrigger asChild>{trigger}</DrawerTrigger>
        <DrawerContent className="px-4 pb-6">
          <DrawerHeader className="px-0">
            <DrawerTitle>Send Feedback</DrawerTitle>
          </DrawerHeader>
          <FeedbackForm onClose={() => setOpen(false)} />
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Send Feedback</DialogTitle>
        </DialogHeader>
        <FeedbackForm onClose={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
};

export default FeedbackModal;
