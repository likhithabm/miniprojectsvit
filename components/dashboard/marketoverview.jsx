import React from 'react';

export default function MarketOverview() {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
      <h3 className="text-xl font-semibold text-white mb-4">Market Overview</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div>
          <div className="text-sm text-slate-400 mb-1">NIFTY 50</div>
          <div className="text-lg font-bold text-white">22,450.30</div>
          <div className="text-sm text-green-400">+0.85%</div>
        </div>
        <div>
          <div className="text-sm text-slate-400 mb-1">SENSEX</div>
          <div className="text-lg font-bold text-white">73,872.29</div>
          <div className="text-sm text-green-400">+0.72%</div>
        </div>
        <div>
          <div className="text-sm text-slate-400 mb-1">NIFTY BANK</div>
          <div className="text-lg font-bold text-white">48,234.10</div>
          <div className="text-sm text-red-400">-0.15%</div>
        </div>
        <div>
          <div className="text-sm text-slate-400 mb-1">NIFTY IT</div>
          <div className="text-lg font-bold text-white">36,789.45</div>
          <div className="text-sm text-green-400">+1.25%</div>
        </div>
      </div>
    </div>
  );
}

