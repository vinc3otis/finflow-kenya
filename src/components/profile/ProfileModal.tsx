import { useState, useRef } from "react";
import ResponsiveModal from "@/components/ui/ResponsiveModal";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Camera } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useUserProfile } from "@/hooks/usePlatformSettings";

interface ProfileModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ProfileModal = ({ open, onOpenChange }: ProfileModalProps) => {
  const { profile, updateProfile } = useUserProfile();
  const [draft, setDraft] = useState(profile);
  const [previewUrl, setPreviewUrl] = useState<string | null>(profile.avatarUrl);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const fileRef = useRef<HTMLInputElement>(null);

  // Reset draft when modal opens
  const handleOpenChange = (v: boolean) => {
    if (v) {
      setDraft(profile);
      setPreviewUrl(profile.avatarUrl);
      setErrors({});
    }
    onOpenChange(v);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    setDraft((p) => ({ ...p, avatarUrl: url }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!draft.fullName.trim()) e.fullName = "Full name is required";
    if (!draft.phone.trim()) e.phone = "Phone number is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    updateProfile(draft);
    onOpenChange(false);
    toast({ title: "Profile updated", description: "Your changes have been saved." });
  };

  const initials = draft.fullName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <ResponsiveModal open={open} onOpenChange={handleOpenChange} title="Profile">
      <div className="space-y-5">
        {/* Avatar */}
        <div className="flex flex-col items-center gap-2">
          <div className="relative">
            {previewUrl ? (
              <img
                src={previewUrl}
                alt="Profile"
                className="w-20 h-20 rounded-full object-cover border-2 border-primary/30"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-primary/20 border-2 border-primary/30 flex items-center justify-center text-xl font-bold text-primary">
                {initials}
              </div>
            )}
            <button
              onClick={() => fileRef.current?.click()}
              className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-md"
              aria-label="Change photo"
            >
              <Camera className="w-3.5 h-3.5" />
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
          </div>
          <button
            onClick={() => fileRef.current?.click()}
            className="text-xs text-primary hover:text-primary/80 transition-colors"
          >
            Change photo
          </button>
        </div>

        {/* Fields */}
        <div className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="profile-name">
              Full Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="profile-name"
              value={draft.fullName}
              onChange={(e) => setDraft((p) => ({ ...p, fullName: e.target.value }))}
              placeholder="Your full name"
              className="min-h-[44px]"
            />
            {errors.fullName && <p className="text-xs text-destructive">{errors.fullName}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="profile-phone">
              Phone Number <span className="text-destructive">*</span>
            </Label>
            <Input
              id="profile-phone"
              value={draft.phone}
              onChange={(e) => setDraft((p) => ({ ...p, phone: e.target.value }))}
              placeholder="+254 7XX XXX XXX"
              className="min-h-[44px]"
            />
            {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="profile-email">Email Address</Label>
            <Input
              id="profile-email"
              type="email"
              value={draft.email}
              onChange={(e) => setDraft((p) => ({ ...p, email: e.target.value }))}
              placeholder="you@example.com"
              className="min-h-[44px]"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-2 pt-2">
          <Button onClick={handleSave} className="min-h-[44px]">
            Save Changes
          </Button>
          <Button variant="outline" onClick={() => handleOpenChange(false)} className="min-h-[44px]">
            Cancel
          </Button>
        </div>
      </div>
    </ResponsiveModal>
  );
};

export default ProfileModal;
