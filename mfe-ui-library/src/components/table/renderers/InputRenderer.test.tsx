import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect,it, jest } from "@jest/globals";
import InputRenderer from "./InputRenderer";

describe("InputRenderer Component", () => {
  it("renders input with correct value", () => {
    render(
      <InputRenderer
        value="Initial Value"
        rowIndex={0}
        columnId="name"
        onChange={() => {}}
      />
    );

    const input = screen.getByRole("textbox");
    expect(input).toHaveValue("Initial Value");
  });

  it("calls onChange with new value when input changes", () => {
    const handleChange = jest.fn();

    render(
      <InputRenderer
        value=""
        rowIndex={0}
        columnId="name"
        onChange={handleChange}
      />
    );

    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "New Value" } });

    expect(handleChange).toHaveBeenCalledWith("New Value");
  });
});
