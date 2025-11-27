import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export default function AdvancedChart({ stockData, technicalData }) {
  if (!stockData) return null;
  
  return (
    <Card className="bg-slate-800/50 border-slate-700">
      <CardHeader>
        <CardTitle>Advanced Chart — {stockData.symbol}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64 bg-slate-900/50 rounded-lg flex items-center justify-center text-slate-400">
          <div className="text-center">
            <p className="text-lg mb-2">Candlestick Chart</p>
            <p className="text-sm">Chart visualization will be displayed here</p>
            {technicalData?.candlestick_pattern && (
              <p className="text-xs mt-2 text-yellow-400">
                Pattern: {technicalData.candlestick_pattern}
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
