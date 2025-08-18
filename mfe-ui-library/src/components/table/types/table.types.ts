import type { ColumnDef } from "@tanstack/react-table";

export type RendererProps<T> = {
  value: any;
  rowIndex: number | string | "new";
  columnId: string;
  onChange: (valu: any) => void;
  config?: Record<string, any>;
  rowData?: any;
};
export type ActionRendererProps<T> = {
  isEditing: Boolean;
  onCancelClick: () => void;
  onSaveClick: () => void;
  onEditClick: () => void;
  onDeleteClick: () => void;
};

export type FlexibleColumnDef<T> = ColumnDef<T, any> & {
  cellRenderer?: "action";
  editRenderer?: React.FC<RendererProps<T>>;
  editRendererParams?: (ctx: {
    rowIndex: number | string | "new";
    value: any;
    columnId: string;
  }) => Record<string, any>;
  viewRenderer?: React.FC<RendererProps<T>>;
  viewRendererParams?: (ctx: {
    rowIndex: number | string | "new";
    value: any;
    columnId: string;
  }) => Record<string, any>;
  valueFormatter?: (ctx: { value: any; rowData: any }) => string;
};
