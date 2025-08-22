
"use client";

import { useState } from "react";
import { ActionButton } from "./ActionButton";
import { FinancialCard } from "./FinancialCard";

interface OnboardingFlowProps {
  onComplete: () => void;
}

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      title: "Welcome to FinFox! 🦊",
      description: "Your AI CFO that finds hidden fees and negotiates bills automatically.",
      content: (
        <div className="space-y-4">
          <div className="text-center">
            <div className="text-6xl mb-4">🦊</div>
            <h2 className="text-headline mb-2">Meet Your AI CFO</h2>
            <p className="text-body text-text/80">
              FinFox proactively hunts down hidden fees, negotiates recurring bills, 
              and provides actionable financial insights.
            </p>
          </div>
        </div>
      )
    },
    {
      title: "What FinFox Can Do",
      description: "Discover the power of automated financial management.",
      content: (
        <div className="space-y-4">
          <FinancialCard variant="feeAlert">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">🔍</span>
              <div>
                <h3 className="font-semibold">Fee Detection</h3>
                <p className="text-caption text-text/70">
                  Automatically scan for hidden bank fees and subscription overcharges
                </p>
              </div>
            </div>
          </FinancialCard>
          
          <FinancialCard variant="billReminder">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">🤖</span>
              <div>
                <h3 className="font-semibold">Bill Negotiation</h3>
                <p className="text-caption text-text/70">
                  AI agents negotiate lower rates on internet, phone, and insurance
                </p>
              </div>
            </div>
          </FinancialCard>
          
          <FinancialCard variant="savingsSummary">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">📊</span>
              <div>
                <h3 className="font-semibold">Smart Insights</h3>
                <p className="text-caption text-text/70">
                  Get personalized recommendations to optimize your spending
                </p>
              </div>
            </div>
          </FinancialCard>
        </div>
      )
    },
    {
      title: "Ready to Save Money?",
      description: "Let's get started with your financial optimization journey.",
      content: (
        <div className="text-center space-y-6">
          <div className="text-4xl mb-4">💰</div>
          <h2 className="text-headline mb-2">Start Saving Today</h2>
          <p className="text-body text-text/80 mb-6">
            FinFox users save an average of $200+ per month on hidden fees and negotiated bills.
          </p>
          <div className="bg-surface/50 rounded-lg p-4">
            <p className="text-caption text-text/60">
              💡 Tip: Connect your wallet to unlock advanced features and track your savings on-chain
            </p>
          </div>
        </div>
      )
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="w-full max-w-screen-sm mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <div className="text-caption text-text/60">
            Step {currentStep + 1} of {steps.length}
          </div>
          <div className="flex space-x-1">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index <= currentStep ? "bg-accent" : "bg-surface"
                }`}
              />
            ))}
          </div>
        </div>
        
        <FinancialCard>
          <div className="min-h-[400px] flex flex-col justify-center">
            {steps[currentStep].content}
          </div>
        </FinancialCard>
      </div>

      <div className="flex justify-between items-center">
        <ActionButton
          variant="secondary"
          onClick={handleBack}
          disabled={currentStep === 0}
        >
          Back
        </ActionButton>
        
        <ActionButton
          variant="primary"
          onClick={handleNext}
        >
          {currentStep === steps.length - 1 ? "Get Started" : "Next"}
        </ActionButton>
      </div>
    </div>
  );
}
