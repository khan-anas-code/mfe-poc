import { RowExpanding, type ColumnDef } from "@tanstack/react-table";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { FlexibleColumnDef } from "../types/table.types";
import ActionRenderer from "../renderers/ActionRenderer";
import React from "react";

export function useTableBussinessLogic<T>(
  initialData: T[],
  columns: FlexibleColumnDef<T>[],
  onAction?: ({ action, data }: { action: string; data: any }) => void,
  onCellValueChange?: ({
    columnName,
    data,
  }: {
    columnName: string;
    data: any;
  }) => void
) {
  // States
  const [data, setData] = useState<T[]>(initialData);
  const [editingRowId, setEditingRowId] = useState<string | number | null>(
    null
  );
  const [newRowData, setNewRowData] = useState<Partial<T>>({});
  const [backupRowData, setBackupRowData] = useState<Partial<T> | null>(null);

  // Functions
  const startEdit = (rowIndex: number | "new", rowData?: Partial<T>) => {
    console.log({ rowIndex, rowData });
    if (rowIndex !== "new") {
      setBackupRowData({ ...rowData });
    }
    setEditingRowId(rowIndex);
    if (rowIndex === "new") {
      const newId = "new";
      const emptyRow = { id: newId } as T;
      setData((prev) => [emptyRow, ...prev]);
      setEditingRowId("new");
      setNewRowData(emptyRow);
    }
  };

  const updateField = (rowIndex: number | "new", field: string, value: any) => {
    console.log({ rowIndex, field, value });

    if (rowIndex === "new") {
      setNewRowData((prev) => ({ ...prev, [field]: value }));
    }
    setData((prev) =>
      prev.map((row: any, idx) => {
        const isCurrentUpdatedRow =
          rowIndex == "new" ? rowIndex == row?.id : rowIndex == idx;
        const updateData = isCurrentUpdatedRow
          ? {
              ...row,
              [field]: value,
            }
          : row;

        if (isCurrentUpdatedRow && editingRowId !== rowIndex) {
          onCellValueChange?.({ columnName: field, data: updateData });
        }

        return updateData;
      })
    );
  };

  const saveRow = (rowIndex: number | "new") => {
    const updatedData =
      rowIndex === "new"
        ? newRowData
        : data.find((_, index) => index === rowIndex);

    if (rowIndex === "new") {
      setNewRowData({});
    }

    onAction?.({ action: "save", data: updatedData || {} });
    setBackupRowData(null);
    setEditingRowId(null);
  };

  const cancelEdit = () => {
    if (editingRowId !== null && editingRowId !== "new" && backupRowData) {
      setData((prev) =>
        prev.map((row, idx) =>
          idx === editingRowId ? (backupRowData as T) : row
        )
      );
    }

    if (editingRowId === "new") {
      setData((prev) => prev.filter((item: any) => item?.id !== "new"));
    }

    setNewRowData({});
    setEditingRowId(null);
    setBackupRowData(null);
  };

  const deleteRow = (data: any) => {
    onAction?.({ action: "delete", data: data || {} });
  };

  const addNewRow = () => {
    startEdit("new");
  };

  // Variables
  const processedColumns = useMemo<ColumnDef<T, any>[]>(() => {
    return [
      ...columns.map((col) => ({
        ...col,
        cell: (info: any) => {
          const rowIndex =
            info.row.original.id === "new" ? "new" : Number(info.row.id);
          const isEditing = editingRowId == rowIndex;
          const value = info.getValue() ?? "";
          const baseParams = {
            value,
            rowIndex,
            columnId: info.column.id,
            onChange: (v: any) => updateField(rowIndex, info.column.id, v),
            rowData: rowIndex !== "new" ? info.row.original : {},
          };

          if (isEditing && col.editRenderer) {
            const extra =
              col.editRendererParams?.({
                rowIndex,
                value:
                  col.valueFormatter && rowIndex !== "new"
                    ? col.valueFormatter({ rowData: data[rowIndex], value })
                    : value,
                columnId: info.column.id,
              }) ?? {};
            return col.editRenderer({ ...baseParams, config: { ...extra } });
          }

          if (!isEditing && col.viewRenderer) {
            const extra =
              col.viewRendererParams?.({
                rowIndex,
                value,
                columnId: info.column.id,
              }) ?? {};
            return col.viewRenderer({
              ...baseParams,
              config: {
                ...extra,
              },
            });
          }
          if (col.cellRenderer == "action") {
            return (
              <ActionRenderer
                isEditing={isEditing}
                onCancelClick={() => {
                  cancelEdit();
                }}
                onDeleteClick={() => {
                  deleteRow(info.row.original);
                }}
                onEditClick={() => {
                  startEdit(rowIndex as number, info.row.original);
                }}
                onSaveClick={() => {
                  saveRow(rowIndex);
                }}
              />
            );
          }
          return JSON.stringify(value);
        },
      })),
    ];
  }, [columns, editingRowId]);

  useEffect(() => {
    setNewRowData({});
    setEditingRowId(null);
    setBackupRowData(null);
    setData([...initialData]);
  }, [initialData]);

  return {
    data,
    editingRowId,
    newRowData,
    processedColumns,
    startEdit,
    updateField,
    saveRow,
    cancelEdit,
    deleteRow,
    addNewRow,
  };
}
