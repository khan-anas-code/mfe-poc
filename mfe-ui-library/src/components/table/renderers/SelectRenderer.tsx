import React from "react";
import type { RendererProps } from "../types/table.types";

 const SelectRenderer: React.FC<RendererProps<any>> = ({
  value,
  rowIndex,
  columnId,
  onChange,
  ...props
}) => {
  return (
    <select
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      className="border p-1 w-full"
    >
      <option defaultValue={""} value=""></option>
      {props?.config?.options?.map((opt: any) => (
        <option
          key={opt[props!?.config!?.["returnKey"]]}
          value={opt[props?.config!?.["returnKey"]]}
        >
          {opt[props?.config!?.["labelKey"]]}
        </option>
      ))}
    </select>
  );
};
export default SelectRenderer