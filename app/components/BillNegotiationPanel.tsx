"use client";

interface Bill {
  id: number;
  billType: string;
  provider: string;
  oldRate: number;
  newRate: number;
  negotiationStatus: string;
}

interface BillNegotiationPanelProps {
  negotiableBills: Bill[];
  onNegotiate: (billId: number) => void;
}

export function BillNegotiationPanel({
  negotiableBills,
  onNegotiate,
}: BillNegotiationPanelProps) {
  return (
    <div className="space-y-6">
      <div className="financial-card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-headline">Bill Negotiation</h2>
          <span className="text-2xl">🤝</span>
        </div>

        {negotiableBills.length === 0 ? (
          <div className="text-center py-8 text-text/50">
            <span className="text-4xl mb-2 block">📄</span>
            <p>No negotiable bills found</p>
            <p className="text-caption">
              Connect your accounts to find savings opportunities
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-success/10 border border-success/30 rounded-lg p-4">
              <h3 className="font-medium text-success mb-2">
                Potential monthly savings: $
                {negotiableBills.reduce(
                  (sum, bill) => sum + (bill.oldRate - bill.newRate),
                  0
                )}
              </h3>
              <p className="text-caption text-text/70">
                {negotiableBills.length} bills ready for negotiation
              </p>
            </div>

            {negotiableBills.map((bill) => (
              <div key={bill.id} className="financial-card bill-reminder">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-medium text-primary">
                      {bill.billType}
                    </h4>
                    <p className="text-body text-text/80">{bill.provider}</p>
                    <p className="text-caption text-text/60 mt-1">
                      Status: {bill.negotiationStatus}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-caption text-text/60">Current</p>
                    <p className="text-lg font-medium line-through text-text/60">
                      ${bill.oldRate}/mo
                    </p>
                    <p className="text-caption text-success">Potential</p>
                    <p className="text-lg font-bold text-success">
                      ${bill.newRate}/mo
                    </p>
                  </div>
                </div>

                <div className="bg-success/10 rounded-lg p-3 mb-4">
                  <p className="text-success font-medium">
                    Save ${(bill.oldRate - bill.newRate).toFixed(2)}/month
                  </p>
                  <p className="text-caption text-text/70">
                    ${((bill.oldRate - bill.newRate) * 12).toFixed(2)} annually
                  </p>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => onNegotiate(bill.id)}
                    className="btn-negotiate flex-1"
                  >
                    <span className="mr-1">🤝</span>
                    Start Negotiation
                  </button>
                  <button className="btn-secondary">
                    <span className="mr-1">📊</span>
                    Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="financial-card">
        <h3 className="text-headline mb-4">How It Works</h3>
        <div className="space-y-3">
          <div className="flex items-start space-x-3">
            <span className="text-xl">1️⃣</span>
            <div>
              <p className="font-medium">AI Analysis</p>
              <p className="text-caption text-text/70">
                Our AI analyzes your bills and market rates
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-xl">2️⃣</span>
            <div>
              <p className="font-medium">Automated Negotiation</p>
              <p className="text-caption text-text/70">
                We contact providers on your behalf
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-xl">3️⃣</span>
            <div>
              <p className="font-medium">Guaranteed Savings</p>
              <p className="text-caption text-text/70">
                You only pay when we save you money
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
