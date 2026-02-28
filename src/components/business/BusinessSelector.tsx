import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, Plus, Check } from "lucide-react";
import { useBusinessContext } from "@/hooks/useBusinessContext";

const BusinessSelector = () => {
  const { businesses, selectedBusiness, selectBusiness } = useBusinessContext();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click / Esc
  useEffect(() => {
    if (!open) return;
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  if (!selectedBusiness) return null;

  const showDropdown = businesses.length > 1;

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => showDropdown && setOpen(!open)}
        className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <span className="hidden md:inline">{selectedBusiness.name}</span>
        <span className="md:hidden">{selectedBusiness.name.split(" ")[0]}</span>
        {showDropdown && <ChevronDown className={`w-3 h-3 transition-transform ${open ? "rotate-180" : ""}`} />}
      </button>

      {open && (
        <div className="absolute left-0 top-full mt-2 z-50 w-56 rounded-xl border border-border bg-card p-2 shadow-lg animate-in fade-in-0 zoom-in-95 slide-in-from-top-2 duration-150">
          {businesses.map((biz) => (
            <button
              key={biz.id}
              onClick={() => {
                selectBusiness(biz.id);
                setOpen(false);
              }}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-muted transition-colors text-left"
            >
              <span className="flex-1">{biz.name}</span>
              {biz.id === selectedBusiness.id && (
                <Check className="w-3.5 h-3.5 text-primary" />
              )}
            </button>
          ))}
          <div className="border-t border-border my-1" />
          <button
            onClick={() => {
              setOpen(false);
              navigate("/businesses");
            }}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-muted transition-colors text-muted-foreground"
          >
            <Plus className="w-3.5 h-3.5" />
            Add a business
          </button>
        </div>
      )}
    </div>
  );
};

export default BusinessSelector;
