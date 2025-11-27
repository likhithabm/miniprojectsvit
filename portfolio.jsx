import React, { useState, useEffect } from "react";
import { Portfolio } from "../entities/all";
import { User } from "../entities/User";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Plus, TrendingUp, TrendingDown } from "lucide-react";

export default function PortfolioPage() {

  const [portfolioItems, setPortfolioItems] = useState([]);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadPortfolio();
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const userData = await User.me();
      setUser(userData);
    } catch (error) {
      console.error("Error loading user:", error);
    }
  };

  const loadPortfolio = async () => {
    try {
      if (Portfolio && typeof Portfolio.list === 'function') {
        const items = await Portfolio.list("-created_date");
        setPortfolioItems(items);
      } else {
        setPortfolioItems([]);
      }
    } catch (error) {
      console.error("Error loading portfolio:", error);
      setPortfolioItems([]);
    }
    setIsLoading(false);
  };

  const handleAddStock = async (stockData) => {
    try {
      const totalInvestment = stockData.quantity * stockData.purchase_price;
      const currentValue = stockData.quantity * (stockData.current_price || stockData.purchase_price);
      const profitLoss = currentValue - totalInvestment;
      const profitLossPercentage = ((profitLoss / totalInvestment) * 100);

      if (Portfolio && typeof Portfolio.create === 'function') {
        await Portfolio.create({
          ...stockData,
          total_investment: totalInvestment,
          current_value: currentValue,
          profit_loss: profitLoss,
          profit_loss_percentage: profitLossPercentage
        });
      }

      setShowAddDialog(false);
      loadPortfolio();
    } catch (error) {
      console.error("Error adding stock:", error);
    }
  };

  const totalValue = portfolioItems.reduce((sum, item) => sum + (item.current_value || item.total_investment || 0), 0);
  const totalInvestment = portfolioItems.reduce((sum, item) => sum + (item.total_investment || 0), 0);
  const totalProfitLoss = totalValue - totalInvestment;
  const totalProfitLossPercentage = totalInvestment > 0 ? ((totalProfitLoss / totalInvestment) * 100) : 0;

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            My Portfolio
          </h1>
          <p className="text-slate-400 mt-1">Track and manage your stock investments</p>
        </div>
        
        <Button 
          onClick={() => setShowAddDialog(true)}
          className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Stock
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-sm text-slate-400">Total Investment</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">₹{totalInvestment.toFixed(2)}</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-sm text-slate-400">Current Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">₹{totalValue.toFixed(2)}</div>
          </CardContent>
        </Card>
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-sm text-slate-400">Profit/Loss</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold flex items-center gap-2 ${
              totalProfitLoss >= 0 ? 'text-green-400' : 'text-red-400'
            }`}>
              {totalProfitLoss >= 0 ? (
                <TrendingUp className="w-5 h-5" />
              ) : (
                <TrendingDown className="w-5 h-5" />
              )}
              ₹{Math.abs(totalProfitLoss).toFixed(2)} ({totalProfitLossPercentage.toFixed(2)}%)
            </div>
          </CardContent>
        </Card>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-slate-400">Loading portfolio...</div>
        </div>
      ) : portfolioItems.length === 0 ? (
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-6 text-center text-slate-400">
            <p>No stocks in your portfolio yet.</p>
            <p className="text-sm mt-2">Click "Add Stock" to get started.</p>
          </CardContent>
        </Card>
      ) : (
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle>Portfolio Holdings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left py-3 px-4 text-slate-400 font-medium">Symbol</th>
                    <th className="text-left py-3 px-4 text-slate-400 font-medium">Quantity</th>
                    <th className="text-left py-3 px-4 text-slate-400 font-medium">Purchase Price</th>
                    <th className="text-left py-3 px-4 text-slate-400 font-medium">Current Price</th>
                    <th className="text-left py-3 px-4 text-slate-400 font-medium">P/L</th>
                    <th className="text-left py-3 px-4 text-slate-400 font-medium">P/L %</th>
                  </tr>
                </thead>
                <tbody>
                  {portfolioItems.map((item, index) => {
                    const profitLoss = item.profit_loss || (item.current_value || 0) - (item.total_investment || 0);
                    const profitLossPercentage = item.profit_loss_percentage || 
                      ((item.total_investment || 0) > 0 ? ((profitLoss / item.total_investment) * 100) : 0);
                    
                    return (
                      <tr key={index} className="border-b border-slate-700/50 hover:bg-slate-700/20">
                        <td className="py-3 px-4 text-white font-semibold">{item.stock_symbol || 'N/A'}</td>
                        <td className="py-3 px-4 text-slate-300">{item.quantity || 0}</td>
                        <td className="py-3 px-4 text-slate-300">₹{item.purchase_price?.toFixed(2) || '0.00'}</td>
                        <td className="py-3 px-4 text-slate-300">₹{item.current_price?.toFixed(2) || item.purchase_price?.toFixed(2) || '0.00'}</td>
                        <td className={`py-3 px-4 font-semibold ${
                          profitLoss >= 0 ? 'text-green-400' : 'text-red-400'
                        }`}>
                          ₹{Math.abs(profitLoss).toFixed(2)}
                        </td>
                        <td className={`py-3 px-4 font-semibold ${
                          profitLossPercentage >= 0 ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {profitLossPercentage.toFixed(2)}%
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {showAddDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="bg-slate-800 border-slate-700 w-full max-w-md m-4">
            <CardHeader>
              <CardTitle>Add Stock to Portfolio</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target);
                handleAddStock({
                  stock_symbol: formData.get('symbol'),
                  quantity: parseFloat(formData.get('quantity')),
                  purchase_price: parseFloat(formData.get('purchase_price')),
                  current_price: parseFloat(formData.get('current_price') || formData.get('purchase_price'))
                });
              }} className="space-y-4">
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Stock Symbol</label>
                  <input
                    name="symbol"
                    required
                    className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white"
                    placeholder="e.g., RELIANCE"
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Quantity</label>
                  <input
                    name="quantity"
                    type="number"
                    required
                    min="1"
                    step="0.01"
                    className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white"
                    placeholder="Number of shares"
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Purchase Price (₹)</label>
                  <input
                    name="purchase_price"
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white"
                    placeholder="Price per share"
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Current Price (₹) - Optional</label>
                  <input
                    name="current_price"
                    type="number"
                    min="0"
                    step="0.01"
                    className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white"
                    placeholder="Leave empty to use purchase price"
                  />
                </div>
                <div className="flex gap-2 pt-4">
                  <Button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white"
                  >
                    Add Stock
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setShowAddDialog(false)}
                    className="flex-1 bg-slate-700 text-white"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
