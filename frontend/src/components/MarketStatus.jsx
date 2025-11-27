import React from 'react';
import { TrendingUp, Activity } from 'lucide-react';

export default function MarketStatus() {
  return (
    <div className="bg-gradient-to-br from-slate-800/80 to-slate-700/50 backdrop-blur-sm rounded-xl p-4 border border-slate-600/50 shadow-lg hover:border-slate-500/50 transition-all duration-300">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-1.5 bg-green-400/20 rounded-lg">
          <Activity className="w-4 h-4 text-green-400 animate-pulse" />
        </div>
        <h3 className="text-white font-semibold text-sm">Market Status</h3>
      </div>
      <div className="space-y-3">
        <div className="flex justify-between items-center p-2 rounded-lg bg-slate-700/30 hover:bg-slate-700/50 transition-colors group">
          <span className="text-slate-300 text-sm font-medium group-hover:text-white transition-colors">NIFTY 50</span>
          <div className="flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-green-400" />
            <span className="text-green-400 font-bold text-sm">+1.2%</span>
          </div>
        </div>
        <div className="flex justify-between items-center p-2 rounded-lg bg-slate-700/30 hover:bg-slate-700/50 transition-colors group">
          <span className="text-slate-300 text-sm font-medium group-hover:text-white transition-colors">SENSEX</span>
          <div className="flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-green-400" />
            <span className="text-green-400 font-bold text-sm">+0.8%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

