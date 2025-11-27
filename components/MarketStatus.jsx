import React from 'react';
import { TrendingUp } from 'lucide-react';

export default function MarketStatus() {
  return (
    <div className="bg-slate-700/50 rounded-lg p-4 border border-slate-600">
      <div className="flex items-center gap-2 mb-3">
        <TrendingUp className="w-4 h-4 text-green-400" />
        <h3 className="text-white font-semibold text-sm">Market Status</h3>
      </div>
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-slate-300 text-sm">NIFTY 50</span>
          <span className="text-green-400 font-semibold text-sm">+1.2%</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-slate-300 text-sm">SENSEX</span>
          <span className="text-green-400 font-semibold text-sm">+0.8%</span>
        </div>
      </div>
    </div>
  );
}

