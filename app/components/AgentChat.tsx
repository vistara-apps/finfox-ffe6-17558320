"use client";

import { useState } from "react";

interface Message {
  id: number;
  type: "user" | "agent";
  content: string;
  timestamp: Date;
}

export function AgentChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      type: "agent",
      content:
        "Hi! I'm your AI CFO. I can help you find hidden fees, negotiate bills, and optimize your spending. What would you like to work on today?",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      type: "user",
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const agentMessage: Message = {
        id: messages.length + 2,
        type: "agent",
        content: getAIResponse(inputValue),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, agentMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const getAIResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    if (input.includes("fee") || input.includes("charge")) {
      return "I can help you identify and dispute unnecessary fees. I've found that bank maintenance fees and unused subscriptions are the most common culprits. Would you like me to scan your accounts for potential fees?";
    }
    
    if (input.includes("bill") || input.includes("negotiate")) {
      return "Great! I can negotiate your recurring bills like internet, phone, and insurance. On average, I help users save 15-30% on their monthly bills. Which bills would you like me to focus on first?";
    }
    
    if (input.includes("save") || input.includes("money")) {
      return "I've identified several ways to save money: 1) Cancel unused subscriptions ($47/month average), 2) Negotiate better rates on existing bills, 3) Switch to fee-free banking options. Which area interests you most?";
    }
    
    return "I understand you're looking for financial optimization. I can help with fee detection, bill negotiation, spending analysis, and budget optimization. What specific area would you like to focus on?";
  };

  return (
    <div className="space-y-6">
      <div className="financial-card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-headline">AI CFO Chat</h2>
          <span className="text-2xl">🤖</span>
        </div>

        <div className="agent-chat h-96 overflow-y-auto mb-4 space-y-3">
          {messages.map((message) => (
            <div
              key={message.id}
              className={
                message.type === "agent" ? "agent-message" : "user-message"
              }
            >
              <p className="text-body">{message.content}</p>
              <p className="text-caption text-text/50 mt-1">
                {message.timestamp.toLocaleTimeString()}
              </p>
            </div>
          ))}
          
          {isTyping && (
            <div className="agent-message">
              <p className="text-body animate-pulse">AI CFO is typing...</p>
            </div>
          )}
        </div>

        <div className="flex space-x-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
            placeholder="Ask about fees, bills, or savings..."
            className="input-field flex-1"
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isTyping}
            className="btn-primary px-4"
          >
            Send
          </button>
        </div>
      </div>

      <div className="financial-card">
        <h3 className="text-headline mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 gap-2">
          {[
            "Find hidden fees in my accounts",
            "Negotiate my internet bill",
            "Cancel unused subscriptions",
            "Analyze my spending patterns",
            "Set up budget alerts",
          ].map((action, index) => (
            <button
              key={index}
              onClick={() => setInputValue(action)}
              className="btn-secondary text-left justify-start"
            >
              {action}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
