import React, { useState, useEffect } from 'react';
import { InvokeLLM } from '../integrations/Core';
import { getStockData } from '../integrations/StockAPI';
import { User } from '../entities/User';
import { Search, TrendingUp, TrendingDown } from 'lucide-react';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedStock, setSelectedStock] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    User.me().then(u => setUser(u)).catch(() => setUser(null));
  }, []);

  const handleStockSearch = async () => {
    if (!searchQuery.trim()) {
      setError('Please enter a stock symbol or company name');
      return;
    }

    setLoading(true);
    setError(null);
    setSelectedStock(null);

    const symbol = searchQuery.trim().toUpperCase();

    try {
      // Try to get stock data from backend
      let liveData = null;
      try {
        liveData = await getStockData(symbol);
        
        // Validate response
        if (liveData && liveData.symbol && liveData.current_price) {
          // Data is valid, use it
          setSelectedStock({
            ...liveData,
            analysis: `${liveData.company_name} is currently trading at ₹${liveData.current_price.toFixed(2)} with a ${liveData.change_percent >= 0 ? 'gain' : 'loss'} of ${Math.abs(liveData.change_percent).toFixed(2)}%. The stock is in the ${liveData.sector} sector with a market cap of ₹${(liveData.market_cap / 10000000).toFixed(2)}Cr.`
          });
          setLoading(false);
          return;
        }
      } catch (stockError) {
        console.error('Error fetching stock data:', stockError);
        
        // If backend is not available, show helpful error
        if (stockError.code === 'ECONNREFUSED' || stockError.code === 'ERR_NETWORK' || stockError.message?.includes('connect')) {
          setError('Cannot connect to backend server. Please ensure the backend is running on http://localhost:4000');
          setLoading(false);
          return;
        }
        
        // If it's a server error, try to get more info
        if (stockError.response) {
          const status = stockError.response.status;
          if (status === 500) {
            // Server error - backend might be having issues but should still return fallback data
            // Continue to try LLM fallback
          } else if (status === 404) {
            setError(`Stock symbol "${symbol}" not found. Please check the symbol and try again.`);
            setLoading(false);
            return;
          }
        }
      }

      // If we don't have live data, try LLM fallback
      try {
        const response = await InvokeLLM({
          prompt: `Search for Indian stock "${symbol}" and provide comprehensive market data. Return data in JSON format with: symbol, company_name, current_price, previous_close, market_cap, sector, change_percent, volume, pe_ratio, and analysis.`,
          add_context_from_internet: true,
          response_json_schema: {
            type: "object",
            properties: {
              symbol: { type: "string" },
              company_name: { type: "string" },
              current_price: { type: "number" },
              previous_close: { type: "number" },
              market_cap: { type: "number" },
              sector: { type: "string" },
              change_percent: { type: "number" },
              volume: { type: "number" },
              pe_ratio: { type: "number" },
              analysis: { type: "string" }
            }
          }
        });
        
        if (response && response.symbol) {
          setSelectedStock(response);
        } else {
          throw new Error('Invalid response from LLM');
        }
      } catch (llmError) {
        console.error('LLM fallback error:', llmError);
        setError(`Unable to fetch data for "${symbol}". Please check if the stock symbol is correct (e.g., RELIANCE, TCS, HDFCBANK) and ensure the backend server is running.`);
      }
    } catch (e) {
      console.error('Unexpected error:', e);
      setError(`An error occurred: ${e.message || 'Please try again'}.`);
    } finally {
      setLoading(false);
    }
  };

  const marketIndices = [
    { name: 'NIFTY 50', value: '23850.65', change: '+284.25', changePercent: '+1.21%', isPositive: true },
    { name: 'SENSEX', value: '78695.40', change: '+622.30', changePercent: '+0.80%', isPositive: true },
    { name: 'NIFTY BANK', value: '52140.85', change: '-45.60', changePercent: '-0.09%', isPositive: false },
    { name: 'NIFTY IT', value: '41250.30', change: '+156.80', changePercent: '+0.38%', isPositive: true },
  ];

  const topGainers = [
    { symbol: 'ADANIPORTS', price: '₹1245.30', change: '+8.45%' },
    { symbol: 'BAJFINANCE', price: '₹6890.75', change: '+7.20%' },
    { symbol: 'HCLTECH', price: '₹1456.90', change: '+6.85%' },
    { symbol: 'WIPRO', price: '₹425.60', change: '+5.90%' },
  ];

  const topLosers = [
    { symbol: 'BHARTIARTL', price: '₹1234.50', change: '-4.20%' },
    { symbol: 'COALINDIA', price: '₹456.30', change: '-3.85%' },
    { symbol: 'DRREDDY', price: '₹5678.90', change: '-3.60%' },
  ];

  return (
    <div className="p-6 md:p-8 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent animate-gradient-x">
            Advanced Stock Analysis Dashboard
          </h1>
          <p className="text-slate-400 text-base">Professional option trading & technical analysis platform</p>
        </div>
      </div>

      {/* Market Indices */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {marketIndices.map((index, idx) => (
          <div 
            key={idx} 
            className="group relative bg-gradient-to-br from-slate-800/80 to-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-5 hover:border-slate-600/50 transition-all duration-300 hover:shadow-xl hover:shadow-yellow-400/5 hover:-translate-y-1"
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/0 to-orange-500/0 group-hover:from-yellow-400/5 group-hover:to-orange-500/5 rounded-xl transition-all duration-300" />
            <div className="relative">
              <div className="text-slate-400 text-sm mb-3 font-medium">{index.name}</div>
              <div className="text-3xl font-bold text-white mb-2">{index.value}</div>
              <div className={`flex items-center gap-2 text-sm font-semibold ${
                index.isPositive ? 'text-green-400' : 'text-red-400'
              }`}>
                {index.isPositive ? (
                  <TrendingUp className="w-5 h-5" />
                ) : (
                  <TrendingDown className="w-5 h-5" />
                )}
                <span>{index.change} ({index.changePercent})</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Search Section */}
      <div className="bg-gradient-to-br from-slate-800/80 to-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 md:p-8 shadow-xl hover:shadow-2xl transition-all duration-300">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-yellow-400/20 rounded-lg">
            <Search className="w-6 h-6 text-yellow-400" />
          </div>
          <h2 className="text-xl md:text-2xl font-semibold text-white">Search for Stocks</h2>
        </div>
        <p className="text-slate-400 mb-6 text-base">Enter a stock symbol or company name to view detailed analysis</p>
        <div className="flex gap-3">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleStockSearch()}
            placeholder="Search Indian stocks (RELIANCE, TCS, BANK)"
            className="flex-1 px-5 py-3.5 bg-slate-900/80 border border-slate-700/50 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400/50 transition-all duration-300"
          />
          <button
            onClick={handleStockSearch}
            disabled={loading}
            className="relative px-8 py-3.5 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 font-bold rounded-xl hover:from-yellow-500 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-yellow-400/25"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />
                Analyzing...
              </span>
            ) : (
              'Analyze'
            )}
          </button>
        </div>

        {error && (
          <div className="mt-6 p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-400 animate-scale-in backdrop-blur-sm">
            {error}
          </div>
        )}

        {selectedStock && (
          <div className="mt-6 p-6 bg-gradient-to-br from-slate-900/80 to-slate-800/50 rounded-xl border border-slate-700/50 shadow-lg animate-scale-in">
            <h3 className="text-xl font-bold text-white mb-4">{selectedStock.company_name || selectedStock.symbol} ({selectedStock.symbol})</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/30 hover:border-yellow-400/30 transition-colors">
                <div className="text-slate-400 text-xs mb-1 uppercase tracking-wide">Current Price</div>
                <div className="text-2xl font-bold text-white">₹{selectedStock.current_price?.toFixed(2) || 'N/A'}</div>
              </div>
              <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/30 hover:border-yellow-400/30 transition-colors">
                <div className="text-slate-400 text-xs mb-1 uppercase tracking-wide">Market Cap</div>
                <div className="text-2xl font-bold text-white">
                  {selectedStock.market_cap ? `₹${(selectedStock.market_cap / 10000000).toFixed(2)}Cr` : 'N/A'}
                </div>
              </div>
              <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/30 hover:border-yellow-400/30 transition-colors">
                <div className="text-slate-400 text-xs mb-1 uppercase tracking-wide">Sector</div>
                <div className="text-2xl font-bold text-white">{selectedStock.sector || 'N/A'}</div>
              </div>
              <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/30 hover:border-yellow-400/30 transition-colors">
                <div className="text-slate-400 text-xs mb-1 uppercase tracking-wide">P/E Ratio</div>
                <div className="text-2xl font-bold text-white">{selectedStock.pe_ratio?.toFixed(2) || 'N/A'}</div>
              </div>
            </div>
            {selectedStock.analysis && (
              <div className="p-5 bg-slate-800/50 rounded-xl border border-slate-700/30">
                <p className="text-slate-300 whitespace-pre-wrap leading-relaxed">{selectedStock.analysis}</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Top Gainers and Losers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Gainers */}
        <div className="bg-gradient-to-br from-slate-800/80 to-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-green-400/20 rounded-lg">
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            <h2 className="text-xl font-bold text-white">Top Gainers</h2>
          </div>
          <div className="space-y-3">
            {topGainers.map((stock, idx) => (
              <div 
                key={idx} 
                className="flex justify-between items-center p-4 bg-slate-900/50 rounded-xl border border-slate-700/30 hover:border-green-400/30 hover:bg-slate-800/50 transition-all duration-300 group cursor-pointer"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <div>
                  <div className="font-bold text-white group-hover:text-green-400 transition-colors">{stock.symbol}</div>
                  <div className="text-sm text-slate-400">{stock.price}</div>
                </div>
                <div className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg font-bold text-sm border border-green-500/30 group-hover:bg-green-500/30 transition-colors">
                  {stock.change}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Losers */}
        <div className="bg-gradient-to-br from-slate-800/80 to-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-red-400/20 rounded-lg">
              <TrendingDown className="w-5 h-5 text-red-400" />
            </div>
            <h2 className="text-xl font-bold text-white">Top Losers</h2>
          </div>
          <div className="space-y-3">
            {topLosers.map((stock, idx) => (
              <div 
                key={idx} 
                className="flex justify-between items-center p-4 bg-slate-900/50 rounded-xl border border-slate-700/30 hover:border-red-400/30 hover:bg-slate-800/50 transition-all duration-300 group cursor-pointer"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <div>
                  <div className="font-bold text-white group-hover:text-red-400 transition-colors">{stock.symbol}</div>
                  <div className="text-sm text-slate-400">{stock.price}</div>
                </div>
                <div className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg font-bold text-sm border border-red-500/30 group-hover:bg-red-500/30 transition-colors">
                  {stock.change}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
