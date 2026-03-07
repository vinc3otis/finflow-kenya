import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export interface FieldConfig {
  name: string;
  label: string;
  type: "text" | "number" | "date" | "select" | "textarea";
  placeholder?: string;
  required?: boolean;
  options?: { label: string; value: string }[];
}

interface CrudFormFieldsProps {
  fields: FieldConfig[];
  values: Record<string, any>;
  onChange: (name: string, value: any) => void;
  errors?: Record<string, string>;
}

const CrudFormFields = ({ fields, values, onChange, errors }: CrudFormFieldsProps) => {
  return (
    <div className="space-y-4">
      {fields.map((field) => (
        <div key={field.name} className="space-y-1.5">
          <Label htmlFor={field.name}>
            {field.label}
            {field.required && <span className="text-destructive ml-0.5">*</span>}
          </Label>

          {field.type === "select" ? (
            <Select
              value={values[field.name] || ""}
              onValueChange={(v) => onChange(field.name, v)}
            >
              <SelectTrigger id={field.name} className="min-h-[44px]">
                <SelectValue placeholder={field.placeholder || `Select ${field.label.toLowerCase()}`} />
              </SelectTrigger>
              <SelectContent>
                {field.options?.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ) : field.type === "textarea" ? (
            <Textarea
              id={field.name}
              value={values[field.name] || ""}
              onChange={(e) => onChange(field.name, e.target.value)}
              placeholder={field.placeholder}
              className="min-h-[44px]"
            />
          ) : field.type === "number" ? (
            <Input
              id={field.name}
              type="text"
              value={values[field.name] ?? ""}
              onChange={(e) => {
                const v = e.target.value;
                // allow empty, integers, and decimals while typing
                if (/^\d*(\.\d*)?$/.test(v)) onChange(field.name, v);
              }}
              inputMode="decimal"
              placeholder={field.placeholder}
              className="min-h-[44px]"
            />
          ) : (
            <Input
              id={field.name}
              type={field.type}
              value={values[field.name] ?? ""}
              onChange={(e) => onChange(field.name, e.target.value)}
              placeholder={field.placeholder}
              className="min-h-[44px]"
            />
          )}

          {errors?.[field.name] && (
            <p className="text-xs text-destructive">{errors[field.name]}</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default CrudFormFields;
