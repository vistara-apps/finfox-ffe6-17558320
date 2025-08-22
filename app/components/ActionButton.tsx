
"use client";

import { type ReactNode } from "react";

interface ActionButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "negotiate";
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

export function ActionButton({ 
  children, 
  variant = "primary", 
  onClick, 
  disabled = false,
  className = ""
}: ActionButtonProps) {
  const baseClasses = "transition-all duration-[250ms] cubic-bezier(0.22,1,0.36,1) font-medium text-center disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variantClasses = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    negotiate: "btn-negotiate"
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
