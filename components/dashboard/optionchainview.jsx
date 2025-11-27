import React from 'react';

export default function OptionChainView({ stockData }) {
  if (!stockData) {
    return (
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Option Chain</h3>
        <div className="text-slate-400 text-center py-8">
          No option chain data available. Please search for a stock first.
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
      <h3 className="text-xl font-semibold text-white mb-4">Option Chain - {stockData.symbol}</h3>
      <div className="overflow-x-auto">
        <div className="text-slate-400 text-sm mb-4">
          Option chain data will be displayed here. This feature requires real-time market data integration.
        </div>
        <div className="bg-slate-900/50 rounded-lg p-4 text-center text-slate-400">
          <p>Option chain view coming soon</p>
          <p className="text-xs mt-2">This will show call/put options, OI, and Greeks for {stockData.symbol}</p>
        </div>
      </div>
    </div>
  );
}

