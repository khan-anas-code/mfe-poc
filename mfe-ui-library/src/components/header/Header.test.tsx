import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect,it } from "@jest/globals";
import Header from "./Header";

describe("Header Component", () => {
  it("renders without crashing", () => {
    render(<Header title="Dashboard" />);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });

  it("displays the correct title", () => {
    render(<Header title="My App" />);
    expect(screen.getByText("My App")).toBeInTheDocument();
  });

  it("has the correct Tailwind classes", () => {
    render(<Header title="Styled Header" />);
    const header = screen.getByRole("heading");
    expect(header).toHaveClass("text-lg", "font-bold");
  });
});
