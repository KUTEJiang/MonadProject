export function PricingCard() {
  return (
    <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl shadow-lg p-6 mb-6 border-2 border-blue-200">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
            <span className="text-2xl">💰</span>
          </div>
          <div>
            <h3 className="font-bold text-lg text-gray-800">Pay-per-Generate</h3>
            <p className="text-sm text-gray-600">Powered by x402 Protocol</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-3xl font-bold text-blue-600">$0.05</p>
          <p className="text-sm text-gray-500">per image</p>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-blue-200">
        <p className="text-sm text-gray-600">
          ✨ Payment is automatically handled on-chain using USDC
        </p>
        <p className="text-xs text-gray-500 mt-1">
          Supported on Arbitrum Sepolia testnet
        </p>
      </div>
    </div>
  );
}

