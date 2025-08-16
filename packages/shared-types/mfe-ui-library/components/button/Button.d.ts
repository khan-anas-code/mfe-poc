import React from "react";
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    label: string;
    variant?: "primary" | "secondary" | "danger";
}
export declare const Button: React.FC<ButtonProps>;
export {};
