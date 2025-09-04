'use client';

interface CreditDisplayProps {
  balance: number;
  variant?: 'default' | 'compact';
  onBuyCredits?: () => void;
}

export function CreditDisplay({
  balance,
  variant = 'default',
  onBuyCredits,
}: CreditDisplayProps) {
  const isLowBalance = balance < 10;

  if (variant === 'compact') {
    return (
      <div className="flex items-center space-x-2">
        <span className="text-sm text-text-secondary">Credits:</span>
        <span className={`font-semibold ${isLowBalance ? 'text-red-600' : 'text-accent'}`}>
          {balance}
        </span>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-lg p-md border border-gray-200 shadow-card">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">
            Credit Balance
          </h3>
          <p className={`text-2xl font-bold ${isLowBalance ? 'text-red-600' : 'text-accent'}`}>
            {balance}
          </p>
          {isLowBalance && (
            <p className="text-sm text-red-600 mt-1">
              Running low on credits
            </p>
          )}
        </div>
        {onBuyCredits && (
          <button
            onClick={onBuyCredits}
            className="bg-primary text-white px-4 py-2 rounded-md font-semibold hover:opacity-90 transition-all duration-200"
          >
            Buy Credits
          </button>
        )}
      </div>
    </div>
  );
}
