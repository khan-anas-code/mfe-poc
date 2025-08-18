import React from "react";
import { describe, expect,it, jest } from "@jest/globals";
import { render, screen, fireEvent } from "@testing-library/react";
import SelectRenderer from "./SelectRenderer";

const mockOptions = [
  { id: "1", label: "Option 1" },
  { id: "2", label: "Option 2" },
];

const config = {
  options: mockOptions,
  returnKey: "id",
  labelKey: "label",
};

describe("SelectRenderer Component", () => {
  it("renders select with correct options", () => {
    render(
      <SelectRenderer
        value=""
        rowIndex={0}
        columnId="select"
        onChange={() => {}}
        config={config}
      />
    );

    expect(screen.getByRole("combobox")).toBeInTheDocument();
    expect(screen.getByText("Option 1")).toBeInTheDocument();
    expect(screen.getByText("Option 2")).toBeInTheDocument();
  });

  it("selects the correct value", () => {
    render(
      <SelectRenderer
        value="2"
        rowIndex={0}
        columnId="select"
        onChange={() => {}}
        config={config}
      />
    );

    const select = screen.getByRole("combobox") as HTMLSelectElement;
    expect(select.value).toBe("2");
  });

  it("calls onChange with selected value", () => {
    const handleChange = jest.fn();

    render(
      <SelectRenderer
        value=""
        rowIndex={0}
        columnId="select"
        onChange={handleChange}
        config={config}
      />
    );

    const select = screen.getByRole("combobox");
    fireEvent.change(select, { target: { value: "1" } });

    expect(handleChange).toHaveBeenCalledWith("1");
  });
});
