import ResponsiveModal from "@/components/ui/ResponsiveModal";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";
import { useAuthStore } from "@/stores/useAuthStore";

interface LogoutDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const LogoutDialog = ({ open, onOpenChange }: LogoutDialogProps) => {
  const navigate = useNavigate();
  const { logout } = useAuthStore();

  const handleLogout = () => {
    // Preserve theme
    const settingsRaw = localStorage.getItem("fintracker-settings");
    let savedTheme: string | undefined;
    try {
      savedTheme = settingsRaw ? JSON.parse(settingsRaw)?.state?.theme : undefined;
    } catch {}

    logout();

    if (savedTheme) {
      try {
        const existing = localStorage.getItem("fintracker-settings");
        const parsed = existing ? JSON.parse(existing) : { state: {} };
        parsed.state = { ...parsed.state, theme: savedTheme };
        localStorage.setItem("fintracker-settings", JSON.stringify(parsed));
      } catch {}
    }

    onOpenChange(false);
    toast({ title: "Logged out", description: "You have been signed out." });
    navigate("/login");
  };

  return (
    <ResponsiveModal open={open} onOpenChange={onOpenChange} title="Log Out">
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Are you sure you want to log out? Your saved settings will be cleared.
        </p>
        <div className="flex flex-col gap-2">
          <Button
            variant="destructive"
            onClick={handleLogout}
            className="min-h-[44px]"
          >
            Log Out
          </Button>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="min-h-[44px]"
          >
            Cancel
          </Button>
        </div>
      </div>
    </ResponsiveModal>
  );
};

export default LogoutDialog;
