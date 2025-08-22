
"use client";

import { type ReactNode } from "react";

interface FinancialCardProps {
  children: ReactNode;
  variant?: "feeAlert" | "billReminder" | "savingsSummary" | "default";
  className?: string;
}

export function FinancialCard({ 
  children, 
  variant = "default",
  className = ""
}: FinancialCardProps) {
  const variantClasses = {
    default: "financial-card",
    feeAlert: "financial-card-fee-alert",
    billReminder: "financial-card-bill-reminder",
    savingsSummary: "financial-card-savings-summary"
  };

  return (
    <div className={`${variantClasses[variant]} ${className} animate-fade-in`}>
      {children}
    </div>
  );
}
