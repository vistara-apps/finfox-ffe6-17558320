
"use client";

import { type ReactNode } from "react";

interface AppShellProps {
  children: ReactNode;
  variant?: "default" | "glass";
}

export function AppShell({ children, variant = "default" }: AppShellProps) {
  const className = variant === "glass" ? "app-shell-glass" : "app-shell";
  
  return (
    <div className={className}>
      {children}
    </div>
  );
}
