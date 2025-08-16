import React from "react";
import { NavLink } from "react-router-dom";

type SideBarProps = {
  navItems: { to: string; title: string }[];
};
const Sidebar = ({ navItems }: SideBarProps) => {
  const linkClasses = ({ isActive }: { isActive: boolean }) =>
    `block px-4 py-2 text-sm font-medium hover:bg-gray-200 ${
      isActive ? "bg-gray-300 font-bold" : ""
    }`;
  return (
    <aside className="w-64 bg-white border-r">
      <nav className="mt-4">
        {navItems?.map((item,index) => (
          <NavLink key={index} to={item.to} className={linkClasses}>{item?.title}</NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
