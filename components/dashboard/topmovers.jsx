import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function TopMovers() {
  const movers = [
    { symbol: 'RELIANCE', price: 2456.80, change: 2.45, isPositive: true },
    { symbol: 'TCS', price: 3890.50, change: 1.85, isPositive: true },
    { symbol: 'HDFC', price: 1680.25, change: -0.95, isPositive: false },
    { symbol: 'INFY', price: 1523.40, change: 3.20, isPositive: true },
    { symbol: 'ICICIBANK', price: 1120.75, change: -1.15, isPositive: false },
  ];

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
      <h3 className="text-xl font-semibold text-white mb-4">Top Movers</h3>
      <div className="space-y-3">
        {movers.map((stock, index) => (
          <div key={index} className="flex items-center justify-between p-3 bg-slate-900/50 rounded-lg">
            <div className="flex items-center gap-3">
              {stock.isPositive ? (
                <TrendingUp className="w-5 h-5 text-green-400" />
              ) : (
                <TrendingDown className="w-5 h-5 text-red-400" />
              )}
              <div>
                <div className="font-semibold text-white">{stock.symbol}</div>
                <div className="text-sm text-slate-400">₹{stock.price.toFixed(2)}</div>
              </div>
            </div>
            <div className={`text-lg font-bold ${stock.isPositive ? 'text-green-400' : 'text-red-400'}`}>
              {stock.isPositive ? '+' : ''}{stock.change.toFixed(2)}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

