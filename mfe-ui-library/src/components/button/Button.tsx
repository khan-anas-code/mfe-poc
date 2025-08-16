import React from "react";
import "./button.scss";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  variant?: "primary" | "secondary" | "danger";
}

export const Button: React.FC<ButtonProps> = ({
  label,
  variant = "primary",
  className = "",
  ...props
}) => {
  const variants: Record<string, string> = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    danger: "btn-danger",
  };
  return (
    <button
      className={`btn-base-style ${variants[variant]} ${className}`}
      {...props}
    >
      {label}
    </button>
  );
};
