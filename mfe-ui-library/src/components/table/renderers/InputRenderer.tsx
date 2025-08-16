import React from "react";
import type { RendererProps } from "../types/table.types";

const InputRenderer: React.FC<RendererProps<any>> = ({
  value,
  rowIndex,
  columnId,
  onChange,
  ...props
}) => {
  return (
    <input
      className="border p-1 w-full"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
};
export default InputRenderer;
