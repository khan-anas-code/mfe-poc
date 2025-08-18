import { describe, expect, test, it, jest } from "@jest/globals";
import { fireEvent, render, screen } from "@testing-library/react";
import { Button } from "./Button";
import React from "react";

describe("Button Component", () => {
  it("renders with the correct label", () => {
    render(<Button label="Click Me" />);
    expect(
      screen.getByRole("button", { name: "Click Me" })
    ).toBeInTheDocument();
  });

  it("applies the primary variant class by default", () => {
    render(<Button label="Primary Button" />);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("btn-base-style", "btn-primary");
  });

  it("applies the secondary variant class", () => {
    render(<Button label="Secondary Button" variant="secondary" />);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("btn-secondary");
  });

  it("applies the danger variant class", () => {
    render(<Button label="Danger Button" variant="danger" />);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("btn-danger");
  });

  it("merges additional className props", () => {
    render(<Button label="Styled Button" className="custom-class" />);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("custom-class");
  });

  it("calls onClick when clicked", () => {
    const handleClick = jest.fn();
    render(<Button label="Click Me" onClick={handleClick} />);
    fireEvent.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
