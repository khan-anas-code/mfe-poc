import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect,it } from "@jest/globals";
import Sidebar from "./Sidebar";

const navItems = [
  { to: "/home", title: "Home" },
  { to: "/about", title: "About" },
];

describe("Sidebar Component", () => {
  it("renders all navigation items", () => {
    render(
      <MemoryRouter>
        <Sidebar navItems={navItems} />
      </MemoryRouter>
    );

    navItems.forEach((item) => {
      expect(screen.getByText(item.title)).toBeInTheDocument();
    });
  });

  it("applies active class to the current route", () => {
    render(
      <MemoryRouter initialEntries={["/about"]}>
        <Sidebar navItems={navItems} />
      </MemoryRouter>
    );

    const activeLink = screen.getByText("About");
    expect(activeLink).toHaveClass("bg-gray-300", "font-bold");
  });

  it("does not apply active class to non-active links", () => {
    render(
      <MemoryRouter initialEntries={["/about"]}>
        <Sidebar navItems={navItems} />
      </MemoryRouter>
    );

    const inactiveLink = screen.getByText("Home");
    expect(inactiveLink).not.toHaveClass("bg-gray-300", "font-bold");
  });
});
