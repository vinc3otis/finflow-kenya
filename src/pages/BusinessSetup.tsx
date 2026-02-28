import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Building2, ArrowRight } from "lucide-react";
import { useBusinessContext } from "@/hooks/useBusinessContext";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";

const industryOptions = [
  "Food & Beverage", "Automotive", "Retail", "Technology",
  "Agriculture", "Manufacturing", "Services", "Other",
];

const BusinessSetup = () => {
  const { businesses, selectBusiness, addBusiness } = useBusinessContext();
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [industry, setIndustry] = useState("");
  const [currency] = useState("KES");

  const handleSelect = (id: string) => {
    selectBusiness(id);
    navigate("/business");
  };

  const handleCreate = () => {
    if (!name.trim()) return;
    addBusiness({ name: name.trim(), industry: industry || undefined, currency });
    setModalOpen(false);
    setName("");
    setIndustry("");
    navigate("/business");
  };

  const isEmpty = businesses.length === 0;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-lg space-y-8 animate-fade-in">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mx-auto mb-4">
            <Building2 className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold">
            {isEmpty ? "Add your first business" : "Select a business"}
          </h1>
          <p className="text-muted-foreground text-sm">
            {isEmpty
              ? "Get started by creating your first business to track finances."
              : "Choose a business to view its dashboard, or add a new one."}
          </p>
        </div>

        {/* Business list */}
        {businesses.length > 0 && (
          <div className="space-y-3">
            {businesses.map((biz) => (
              <button
                key={biz.id}
                onClick={() => handleSelect(biz.id)}
                className="finance-card w-full flex items-center justify-between group text-left"
              >
                <div>
                  <p className="font-semibold">{biz.name}</p>
                  {biz.industry && (
                    <p className="text-xs text-muted-foreground">{biz.industry}</p>
                  )}
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </button>
            ))}
          </div>
        )}

        {/* Add button */}
        <Button onClick={() => setModalOpen(true)} className="w-full gap-2" size="lg">
          <Plus className="w-4 h-4" />
          Add a business
        </Button>

        {/* Create modal */}
        <Dialog open={modalOpen} onOpenChange={setModalOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>New Business</DialogTitle>
              <DialogDescription>Enter your business details to get started.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 pt-2">
              <div className="space-y-2">
                <Label htmlFor="biz-name">Business Name *</Label>
                <Input
                  id="biz-name"
                  placeholder="e.g. Kipchoge Fresh Supplies"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleCreate()}
                />
              </div>
              <div className="space-y-2">
                <Label>Business Type</Label>
                <Select value={industry} onValueChange={setIndustry}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type (optional)" />
                  </SelectTrigger>
                  <SelectContent>
                    {industryOptions.map((opt) => (
                      <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Currency</Label>
                <Input value={currency} disabled className="opacity-60" />
              </div>
              <Button onClick={handleCreate} disabled={!name.trim()} className="w-full">
                Create Business
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default BusinessSetup;
