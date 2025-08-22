"use client";

interface Fee {
  id: number;
  type: string;
  amount: number;
  description: string;
  status: string;
  detectedOn: string;
}

interface FeeDetectionPanelProps {
  detectedFees: Fee[];
  isScanning: boolean;
}

export function FeeDetectionPanel({
  detectedFees,
  isScanning,
}: FeeDetectionPanelProps) {
  return (
    <div className="space-y-6">
      <div className="financial-card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-headline">Fee Detection</h2>
          <span className="text-2xl">🚨</span>
        </div>
        
        {isScanning && (
          <div className="text-center py-8">
            <div className="animate-pulse text-4xl mb-2">🔍</div>
            <p className="text-primary">Scanning your accounts...</p>
            <p className="text-caption text-text/70 mt-1">
              This may take a few moments
            </p>
          </div>
        )}

        {!isScanning && detectedFees.length === 0 && (
          <div className="text-center py-8 text-text/50">
            <span className="text-4xl mb-2 block">✅</span>
            <p>No fees detected</p>
            <p className="text-caption">Your accounts look clean!</p>
          </div>
        )}

        {!isScanning && detectedFees.length > 0 && (
          <div className="space-y-4">
            <div className="bg-warning/10 border border-warning/30 rounded-lg p-4">
              <h3 className="font-medium text-warning mb-2">
                Found {detectedFees.length} potential fees
              </h3>
              <p className="text-caption text-text/70">
                Total amount: $
                {detectedFees.reduce((sum, fee) => sum + fee.amount, 0)}
              </p>
            </div>

            {detectedFees.map((fee) => (
              <div key={fee.id} className="financial-card fee-alert">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-medium text-warning">{fee.type}</h4>
                    <p className="text-body text-text/80">{fee.description}</p>
                    <p className="text-caption text-text/60 mt-1">
                      Detected on{" "}
                      {new Date(fee.detectedOn).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-warning">
                      ${fee.amount}
                    </p>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button className="btn-primary flex-1">
                    <span className="mr-1">⚖️</span>
                    Dispute Fee
                  </button>
                  <button className="btn-secondary">
                    <span className="mr-1">ℹ️</span>
                    Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="financial-card">
        <h3 className="text-headline mb-4">Fee Categories</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-surface/50 rounded-lg p-3 text-center">
            <span className="text-2xl block mb-1">🏦</span>
            <p className="text-caption">Bank Fees</p>
          </div>
          <div className="bg-surface/50 rounded-lg p-3 text-center">
            <span className="text-2xl block mb-1">📱</span>
            <p className="text-caption">Subscriptions</p>
          </div>
          <div className="bg-surface/50 rounded-lg p-3 text-center">
            <span className="text-2xl block mb-1">💳</span>
            <p className="text-caption">Credit Cards</p>
          </div>
          <div className="bg-surface/50 rounded-lg p-3 text-center">
            <span className="text-2xl block mb-1">🏠</span>
            <p className="text-caption">Utilities</p>
          </div>
        </div>
      </div>
    </div>
  );
}
