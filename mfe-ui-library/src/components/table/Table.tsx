import React, { useMemo, useState, type JSX } from "react";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
} from "@tanstack/react-table";
import { useTableBussinessLogic } from "./hooks/useTableBussinessLogic";
import type { FlexibleColumnDef } from "./types/table.types";
import { Button } from "../button/Button";
import "./styles/table.scss";

type TableProps<T> = {
  data: T[];
  columns: FlexibleColumnDef<T>[];
  title?: string;
  tableHeader?: JSX.Element;
  onAction?: ({ action, data }: { action: string; data: any }) => void;
  onCellValueChange?: ({
    columnName,
    data,
  }: {
    columnName: string;
    data: any;
  }) => void;
  style?: React.CSSProperties | undefined;
};

function TableComponent<T>({
  data,
  columns,
  onAction,
  onCellValueChange,
  style,
  title,
}: TableProps<T>): React.ReactElement {
  // Bussiness Logic Hook
  const tableLogic = useTableBussinessLogic<T>(
    data,
    columns,
    onAction,
    onCellValueChange
  );

  const tableElement = useReactTable({
    data: tableLogic?.data,
    columns: tableLogic.processedColumns,
    getCoreRowModel: getCoreRowModel(),
    getRowId: (_row, index) => String(index),
  });

  return (
    <div className="table-wrapper">
      <div className={`flex ${title ? "justify-between" : "justify-end"} items-center mb-2`}>
        {title ? <h3 className="text-3xl font-bold">{title}</h3> : ""}
        <Button
          disabled={!!tableLogic.editingRowId}
          label="Add New"
          onClick={() => {
            console.log("add new clicked");
            tableLogic.addNewRow();
          }}
        />
      </div>

      <div style={style} className="table-scroll">
        <table className="mfe-ui-library-table">
          <thead className="mfe-ui-library-table-header">
            {tableElement.getHeaderGroups().map((hg) => (
              <tr key={hg.id}>
                {hg.headers.map((header) => (
                  <th key={header.id} className="mfe-ui-library-table-th">
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {tableElement.getRowModel().rows?.length ? (
              tableElement.getRowModel().rows.map((row) => (
                <tr key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="mfe-ui-library-table-td">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td>No Record</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TableComponent;
