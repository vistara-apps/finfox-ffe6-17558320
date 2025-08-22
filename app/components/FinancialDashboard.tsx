"use client";

import { useState } from "react";

interface Fee {
  id: number;
  type: string;
  amount: number;
  description: string;
  status: string;
  detectedOn: string;
}

interface Bill {
  id: number;
  billType: string;
  provider: string;
  oldRate: number;
  newRate: number;
  negotiationStatus: string;
}

interface FinancialDashboardProps {
  detectedFees: Fee[];
  negotiableBills: Bill[];
  isScanning: boolean;
}

export function FinancialDashboard({
  detectedFees,
  negotiableBills,
  isScanning,
}: FinancialDashboardProps) {
  const totalFees = detectedFees.reduce((sum, fee) => sum + fee.amount, 0);
  const totalSavings = negotiableBills.reduce(
    (sum, bill) => sum + (bill.oldRate - bill.newRate),
    0
  );

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="financial-card fee-alert">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-headline text-warning">Detected Fees</h3>
            <span className="text-2xl">🚨</span>
          </div>
          <p className="text-display text-warning">${totalFees}</p>
          <p className="text-caption text-text/70">
            {detectedFees.length} fees found
          </p>
        </div>

        <div className="financial-card savings-summary">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-headline text-success">Potential Savings</h3>
            <span className="text-2xl">💰</span>
          </div>
          <p className="text-display text-success">${totalSavings}/mo</p>
          <p className="text-caption text-text/70">
            {negotiableBills.length} bills negotiable
          </p>
        </div>

        <div className="financial-card">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-headline">Status</h3>
            <span className="text-2xl">📊</span>
          </div>
          <p className="text-body">
            {isScanning ? (
              <span className="text-primary animate-pulse">Scanning...</span>
            ) : (
              <span className="text-success">Ready</span>
            )}
          </p>
          <p className="text-caption text-text/70">
            Last scan: {new Date().toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* Recent Alerts */}
      <div className="financial-card">
        <h3 className="text-headline mb-4">Recent Alerts</h3>
        <div className="space-y-3">
          {detectedFees.length === 0 && !isScanning ? (
            <div className="text-center py-8 text-text/50">
              <span className="text-4xl mb-2 block">🔍</span>
              <p>No fees detected yet</p>
              <p className="text-caption">Tap "Scan for Fees" to get started</p>
            </div>
          ) : (
            detectedFees.map((fee) => (
              <div
                key={fee.id}
                className="insight-notification new-fee animate-slide-up"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-medium text-warning">{fee.type}</h4>
                    <p className="text-caption text-text/70">
                      {fee.description}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-warning">${fee.amount}</p>
                    <button className="btn-primary text-xs mt-1">
                      Dispute
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="financial-card">
        <h3 className="text-headline mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-3">
          <button className="btn-primary">
            <span className="mr-2">🔍</span>
            Scan Accounts
          </button>
          <button className="btn-negotiate">
            <span className="mr-2">🤝</span>
            Negotiate Bills
          </button>
          <button className="btn-secondary">
            <span className="mr-2">📊</span>
            View Reports
          </button>
          <button className="btn-secondary">
            <span className="mr-2">⚙️</span>
            Settings
          </button>
        </div>
      </div>
    </div>
  );
}
