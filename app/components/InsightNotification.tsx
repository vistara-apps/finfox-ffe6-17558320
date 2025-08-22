
"use client";

import { useState } from "react";

interface InsightNotificationProps {
  variant: "newFee" | "negotiationSuccess" | "budgetUpdate";
  title: string;
  message: string;
  onDismiss?: () => void;
}

export function InsightNotification({ 
  variant, 
  title, 
  message, 
  onDismiss 
}: InsightNotificationProps) {
  const [isVisible, setIsVisible] = useState(true);

  const handleDismiss = () => {
    setIsVisible(false);
    onDismiss?.();
  };

  if (!isVisible) return null;

  const variantStyles = {
    newFee: {
      icon: "🚨",
      bgColor: "bg-warning/10",
      borderColor: "border-warning/30",
      iconBg: "bg-warning/20"
    },
    negotiationSuccess: {
      icon: "🎉",
      bgColor: "bg-success/10",
      borderColor: "border-success/30",
      iconBg: "bg-success/20"
    },
    budgetUpdate: {
      icon: "💡",
      bgColor: "bg-primary/10",
      borderColor: "border-primary/30",
      iconBg: "bg-primary/20"
    }
  };

  const style = variantStyles[variant];

  return (
    <div className={`${style.bgColor} ${style.borderColor} border rounded-lg p-4 animate-slide-up`}>
      <div className="flex items-start space-x-3">
        <div className={`${style.iconBg} rounded-full p-2 flex-shrink-0`}>
          <span className="text-lg">{style.icon}</span>
        </div>
        <div className="flex-1">
          <h3 className="font-semibold mb-1">{title}</h3>
          <p className="text-body text-text/80">{message}</p>
        </div>
        <button
          onClick={handleDismiss}
          className="text-text/60 hover:text-text transition-colors"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
