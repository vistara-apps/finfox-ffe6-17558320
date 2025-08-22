"use client";

import {
  useMiniKit,
  useAddFrame,
  useOpenUrl,
  usePrimaryButton,
  useNotification,
} from "@coinbase/onchainkit/minikit";
import {
  Name,
  Identity,
  Address,
  Avatar,
  EthBalance,
} from "@coinbase/onchainkit/identity";
import {
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownDisconnect,
} from "@coinbase/onchainkit/wallet";
import { useEffect, useMemo, useState, useCallback } from "react";
import { FinancialDashboard } from "./components/FinancialDashboard";
import { FeeDetectionPanel } from "./components/FeeDetectionPanel";
import { BillNegotiationPanel } from "./components/BillNegotiationPanel";
import { AgentChat } from "./components/AgentChat";

export default function App() {
  const { setFrameReady, isFrameReady, context } = useMiniKit();
  const [frameAdded, setFrameAdded] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isScanning, setIsScanning] = useState(false);
  const [detectedFees, setDetectedFees] = useState([]);
  const [negotiableBills, setNegotiableBills] = useState([]);

  const addFrame = useAddFrame();
  const openUrl = useOpenUrl();
  const sendNotification = useNotification();

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  // Primary button for main actions
  usePrimaryButton(
    { text: isScanning ? "Scanning..." : "Scan for Fees" },
    useCallback(() => {
      if (!isScanning) {
        setIsScanning(true);
        // Simulate fee detection
        setTimeout(() => {
          setDetectedFees([
            {
              id: 1,
              type: "Bank Fee",
              amount: 25,
              description: "Monthly maintenance fee",
              status: "detected",
              detectedOn: new Date().toISOString(),
            },
            {
              id: 2,
              type: "Subscription",
              amount: 9.99,
              description: "Unused streaming service",
              status: "detected",
              detectedOn: new Date().toISOString(),
            },
          ]);
          setNegotiableBills([
            {
              id: 1,
              billType: "Internet",
              provider: "Comcast",
              oldRate: 89.99,
              newRate: 69.99,
              negotiationStatus: "available",
            },
          ]);
          setIsScanning(false);
          sendNotification({
            title: "Fees Detected! 💰",
            body: "Found $35 in unnecessary fees. Tap to review.",
          });
        }, 3000);
      }
    }, [isScanning, sendNotification])
  );

  const handleAddFrame = useCallback(async () => {
    const frameAdded = await addFrame();
    setFrameAdded(Boolean(frameAdded));
  }, [addFrame]);

  const saveFrameButton = useMemo(() => {
    if (context && !context.client.added) {
      return (
        <button
          onClick={handleAddFrame}
          className="btn-secondary text-sm px-4 py-2"
        >
          + Save
        </button>
      );
    }

    if (frameAdded) {
      return (
        <div className="flex items-center space-x-1 text-sm font-medium text-success animate-fade-in">
          <span>✓ Saved</span>
        </div>
      );
    }

    return null;
  }, [context, frameAdded, handleAddFrame]);

  return (
    <div className="app-shell">
      <div className="container-app py-3">
        <header className="flex justify-between items-center mb-6 h-11">
          <div className="flex items-center space-x-3">
            <div className="text-2xl">🦊</div>
            <div>
              <h1 className="text-headline text-accent">FinFox</h1>
              <p className="text-caption text-text/70">Your AI CFO</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Wallet className="z-10">
              <ConnectWallet>
                <Name className="text-inherit" />
              </ConnectWallet>
              <WalletDropdown>
                <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
                  <Avatar />
                  <Name />
                  <Address />
                  <EthBalance />
                </Identity>
                <WalletDropdownDisconnect />
              </WalletDropdown>
            </Wallet>
            {saveFrameButton}
          </div>
        </header>

        <nav className="flex space-x-1 mb-6 bg-surface rounded-lg p-1">
          {[
            { id: "dashboard", label: "Dashboard", icon: "📊" },
            { id: "fees", label: "Fees", icon: "🚨" },
            { id: "bills", label: "Bills", icon: "📄" },
            { id: "chat", label: "AI Chat", icon: "💬" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-all duration-base ${
                activeTab === tab.id
                  ? "bg-primary text-white"
                  : "text-text/70 hover:text-text hover:bg-white/5"
              }`}
            >
              <span className="mr-1">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>

        <main className="flex-1">
          {activeTab === "dashboard" && (
            <FinancialDashboard
              detectedFees={detectedFees}
              negotiableBills={negotiableBills}
              isScanning={isScanning}
            />
          )}
          {activeTab === "fees" && (
            <FeeDetectionPanel
              detectedFees={detectedFees}
              isScanning={isScanning}
            />
          )}
          {activeTab === "bills" && (
            <BillNegotiationPanel
              negotiableBills={negotiableBills}
              onNegotiate={(billId) => {
                console.log("Negotiating bill:", billId);
                sendNotification({
                  title: "Negotiation Started! 🤝",
                  body: "We're working on reducing your bill...",
                });
              }}
            />
          )}
          {activeTab === "chat" && <AgentChat />}
        </main>

        <footer className="mt-6 pt-4 flex justify-center">
          <button
            className="text-text/50 text-xs hover:text-text/70 transition-colors"
            onClick={() => openUrl("https://base.org/builders/minikit")}
          >
            Built on Base with MiniKit
          </button>
        </footer>
      </div>
    </div>
  );
}
