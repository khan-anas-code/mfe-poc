import React from "react";
import "tailwindcss/tailwind.css";


type HeaderProps = {
  title: string;
};
function Header(props: HeaderProps) {
  return (
    <header className="bg-gray-800 text-white px-6 py-3 shadow">
      <h1 className="text-lg font-bold">{props?.title}</h1>
    </header>
  );
}

export default Header;
