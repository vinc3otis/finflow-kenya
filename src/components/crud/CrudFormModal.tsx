import { useState, useCallback, useEffect, useMemo } from "react";
import ResponsiveModal from "@/components/ui/ResponsiveModal";
import CrudFormFields, { FieldConfig } from "./CrudFormFields";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

interface CrudFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  fields: FieldConfig[];
  initialValues?: Record<string, any>;
  onSave: (values: Record<string, any>) => void;
  onDelete?: () => void;
  isEdit?: boolean;
}

const CrudFormModal = ({
  open,
  onOpenChange,
  title,
  fields,
  initialValues = {},
  onSave,
  onDelete,
  isEdit = false,
}: CrudFormModalProps) => {
  const [values, setValues] = useState<Record<string, any>>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const draftKey = useMemo(() => `crud-draft:${title}:${isEdit ? "edit" : "create"}`, [title, isEdit]);

  useEffect(() => {
    if (!open) return;
    try {
      const raw = sessionStorage.getItem(draftKey);
      if (raw) {
        setValues(JSON.parse(raw));
      } else {
        setValues(initialValues);
      }
    } catch {}
  }, [open, draftKey, initialValues]);

  useEffect(() => {
    if (!open) return;
    try {
      sessionStorage.setItem(draftKey, JSON.stringify(values));
    } catch {}
  }, [values, open, draftKey]);

  const handleChange = useCallback((name: string, value: any) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }, []);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    fields.forEach((field) => {
      if (field.required && !values[field.name] && values[field.name] !== 0) {
        newErrors[field.name] = `${field.label} is required`;
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    onSave(values);
    try { sessionStorage.removeItem(draftKey); } catch {}
    onOpenChange(false);
    toast({
      title: isEdit ? "Updated successfully" : "Created successfully",
      description: `${title} has been ${isEdit ? "updated" : "saved"}.`,
    });
  };

  const handleDelete = () => {
    if (!showDeleteConfirm) {
      setShowDeleteConfirm(true);
      return;
    }
    onDelete?.();
    onOpenChange(false);
    toast({ title: "Deleted", description: `${title} has been removed.` });
  };

  return (
    <ResponsiveModal
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? `Edit ${title}` : `Add ${title}`}
      preventOutsideClose
    >
      <CrudFormFields
        fields={fields}
        values={values}
        onChange={handleChange}
        errors={errors}
      />

      <div className="flex flex-col gap-2 mt-6">
        <Button variant="outline" onClick={() => onOpenChange(false)} className="min-h-[44px]">
          Close
        </Button>
        <Button onClick={handleSave} className="min-h-[44px]">
          {isEdit ? "Save Changes" : "Create"}
        </Button>

        {isEdit && onDelete && (
          <Button
            variant="destructive"
            onClick={handleDelete}
            className="min-h-[44px]"
          >
            {showDeleteConfirm ? "Confirm Delete" : "Delete"}
          </Button>
        )}
      </div>
    </ResponsiveModal>
  );
};

export default CrudFormModal;
