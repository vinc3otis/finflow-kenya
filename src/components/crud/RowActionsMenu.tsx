import { useState } from "react";
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import CrudFormModal from "./CrudFormModal";
import { FieldConfig } from "./CrudFormFields";

interface RowActionsMenuProps {
  entityName: string;
  fields: FieldConfig[];
  values: Record<string, any>;
  onSave: (values: Record<string, any>) => void;
  onDelete: () => void;
}

const RowActionsMenu = ({
  entityName,
  fields,
  values,
  onSave,
  onDelete,
}: RowActionsMenuProps) => {
  const [editOpen, setEditOpen] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            className="p-1.5 rounded-md hover:bg-muted transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label={`Actions for ${entityName}`}
          >
            <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => setEditOpen(true)} className="min-h-[44px]">
            <Pencil className="w-4 h-4 mr-2" />
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={onDelete}
            className="text-destructive min-h-[44px]"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <CrudFormModal
        open={editOpen}
        onOpenChange={setEditOpen}
        title={entityName}
        fields={fields}
        initialValues={values}
        onSave={onSave}
        onDelete={onDelete}
        isEdit
      />
    </>
  );
};

export default RowActionsMenu;
