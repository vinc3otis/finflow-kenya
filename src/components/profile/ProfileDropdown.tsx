import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Settings, LogOut, Moon, Sun, MessageCircle } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Switch } from "@/components/ui/switch";
import { useIsMobile } from "@/hooks/use-mobile";
import { useUserProfile } from "@/hooks/usePlatformSettings";
import { useSettingsStore } from "@/stores/useSettingsStore";
import ProfileModal from "./ProfileModal";
import LogoutDialog from "./LogoutDialog";
import WhatsAppBotModal from "./WhatsAppBotModal";

const ProfileDropdown = () => {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const { profile } = useUserProfile();
  const { theme, setTheme } = useSettingsStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [whatsappOpen, setWhatsappOpen] = useState(false);

  const initials = profile.fullName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const isDark = theme === "dark";

  const AvatarButton = (
    <button
      onClick={() => setMenuOpen(true)}
      className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-xs font-semibold text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
      aria-label="Open profile menu"
    >
      {profile.avatarUrl ? (
        <img
          src={profile.avatarUrl}
          alt="Profile"
          className="w-8 h-8 rounded-full object-cover"
        />
      ) : (
        initials
      )}
    </button>
  );

  const MenuItems = (
    <div className="py-1">
      {/* 1) Theme toggle */}
      <div className="flex items-center justify-between px-3 py-2.5 min-h-[44px]">
        <div className="flex items-center gap-3">
          {isDark ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          <span className="text-sm">Dark Mode</span>
        </div>
        <Switch
          checked={isDark}
          onCheckedChange={(v) => setTheme(v ? "dark" : "light")}
          aria-label="Toggle theme"
        />
      </div>

      {/* 2) Profile */}
      <button
        onClick={() => {
          setMenuOpen(false);
          setProfileOpen(true);
        }}
        className="w-full flex items-center gap-3 px-3 py-2.5 text-sm transition-colors rounded-md min-h-[44px] text-foreground hover:bg-accent"
      >
        <User className="w-4 h-4" />
        Profile
      </button>

      {/* 3) Settings (navigate) */}
      <button
        onClick={() => {
          setMenuOpen(false);
          navigate("/settings");
        }}
        className="w-full flex items-center gap-3 px-3 py-2.5 text-sm transition-colors rounded-md min-h-[44px] text-foreground hover:bg-accent"
      >
        <Settings className="w-4 h-4" />
        Settings
      </button>

      {/* 4) WhatsApp Bot */}
      <button
        onClick={() => {
          setMenuOpen(false);
          setWhatsappOpen(true);
        }}
        className="w-full flex items-center gap-3 px-3 py-2.5 text-sm transition-colors rounded-md min-h-[44px] text-foreground hover:bg-accent"
      >
        <MessageCircle className="w-4 h-4" />
        WhatsApp Bot
      </button>

      {/* 5) Log Out */}
      <button
        onClick={() => {
          setMenuOpen(false);
          setLogoutOpen(true);
        }}
        className="w-full flex items-center gap-3 px-3 py-2.5 text-sm transition-colors rounded-md min-h-[44px] text-destructive hover:bg-destructive/10"
      >
        <LogOut className="w-4 h-4" />
        Log Out
      </button>
    </div>
  );

  return (
    <>
      {isMobile ? (
        <>
          {AvatarButton}
          <Drawer open={menuOpen} onOpenChange={setMenuOpen}>
            <DrawerContent className="max-h-[50vh]">
              <DrawerHeader className="text-left">
                <DrawerTitle>Account</DrawerTitle>
              </DrawerHeader>
              <div className="px-4 pb-6">{MenuItems}</div>
            </DrawerContent>
          </Drawer>
        </>
      ) : (
        <Popover open={menuOpen} onOpenChange={setMenuOpen}>
          <PopoverTrigger asChild>{AvatarButton}</PopoverTrigger>
          <PopoverContent align="end" className="w-52 p-1">
            {MenuItems}
          </PopoverContent>
        </Popover>
      )}

      <ProfileModal open={profileOpen} onOpenChange={setProfileOpen} />
      <LogoutDialog open={logoutOpen} onOpenChange={setLogoutOpen} />
      <WhatsAppBotModal open={whatsappOpen} onOpenChange={setWhatsappOpen} />
    </>
  );
};

export default ProfileDropdown;
