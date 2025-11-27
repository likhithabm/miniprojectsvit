import React, { useState, useEffect } from 'react';
import { getEntity } from '../entities/all';
import { User } from '../entities/User';
import { Plus, TrendingUp, Briefcase, DollarSign, Trash2, Edit2 } from 'lucide-react';

export default function Portfolio() {
  const [portfolioItems, setPortfolioItems] = useState([]);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  // Load portfolio from localStorage on mount
  useEffect(() => {
    loadPortfolio();
    User.me().then(u => setUser(u)).catch(() => setUser(null));
  }, []);

  // Save to localStorage whenever portfolio changes
  useEffect(() => {
    if (portfolioItems.length > 0 || localStorage.getItem('portfolio')) {
      localStorage.setItem('portfolio', JSON.stringify(portfolioItems));
    }
  }, [portfolioItems]);

  const loadPortfolio = async () => {
    try {
      // First try to load from backend
      const data = await getEntity('portfolio');
      if (data && Array.isArray(data) && data.length > 0) {
        setPortfolioItems(data);
      } else {
        // Fallback to localStorage
        const saved = localStorage.getItem('portfolio');
        if (saved) {
          setPortfolioItems(JSON.parse(saved));
        } else {
          setPortfolioItems([]);
        }
      }
    } catch (error) {
      console.error("Error loading portfolio:", error);
      // Fallback to localStorage
      const saved = localStorage.getItem('portfolio');
      if (saved) {
        setPortfolioItems(JSON.parse(saved));
      } else {
        setPortfolioItems([]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddStock = async (stockData) => {
    try {
      const totalInvestment = stockData.quantity * stockData.purchase_price;
      const currentValue = stockData.quantity * (stockData.current_price || stockData.purchase_price);
      const profitLoss = currentValue - totalInvestment;
      const profitLossPercentage = ((profitLoss / totalInvestment) * 100);

      const newItem = {
        id: Date.now().toString(), // Add unique ID for deletion
        ...stockData,
        total_investment: totalInvestment,
        current_value: currentValue,
        profit_loss: profitLoss,
        profit_loss_percentage: profitLossPercentage,
        created_at: new Date().toISOString()
      };

      const updatedItems = [...portfolioItems, newItem];
      setPortfolioItems(updatedItems);
      setShowAddDialog(false);
    } catch (error) {
      console.error("Error adding stock:", error);
    }
  };

  const handleEditStock = (item) => {
    setEditingItem(item);
    setShowEditDialog(true);
  };

  const handleUpdateStock = (updatedData) => {
    try {
      const totalInvestment = updatedData.quantity * updatedData.purchase_price;
      const currentValue = updatedData.quantity * (updatedData.current_price || updatedData.purchase_price);
      const profitLoss = currentValue - totalInvestment;
      const profitLossPercentage = ((profitLoss / totalInvestment) * 100);

      const updatedItems = portfolioItems.map(item => 
        item.id === editingItem.id 
          ? {
              ...item,
              ...updatedData,
              total_investment: totalInvestment,
              current_value: currentValue,
              profit_loss: profitLoss,
              profit_loss_percentage: profitLossPercentage,
              updated_at: new Date().toISOString()
            }
          : item
      );

      setPortfolioItems(updatedItems);
      setShowEditDialog(false);
      setEditingItem(null);
    } catch (error) {
      console.error("Error updating stock:", error);
    }
  };

  const handleDeleteStock = (itemId) => {
    const updatedItems = portfolioItems.filter(item => item.id !== itemId);
    setPortfolioItems(updatedItems);
    setDeleteConfirm(null);
  };

  const totalValue = portfolioItems.reduce((sum, item) => sum + (item.current_value || item.total_investment || 0), 0);
  const totalInvestment = portfolioItems.reduce((sum, item) => sum + (item.total_investment || 0), 0);
  const totalProfitLoss = totalValue - totalInvestment;
  const totalProfitLossPercentage = totalInvestment > 0 ? ((totalProfitLoss / totalInvestment) * 100) : 0;

  return (
    <div className="p-6 md:p-8 space-y-8 animate-fade-in">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent animate-gradient-x">
            My Portfolio
          </h1>
          <p className="text-slate-400 text-base">Track your investments and performance.</p>
        </div>
        <button
          onClick={() => setShowAddDialog(true)}
          className="relative flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-bold hover:from-green-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-green-500/25"
        >
          <Plus className="w-5 h-5" />
          <span>Add Stock</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div 
          className="group relative bg-gradient-to-br from-slate-800/80 to-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 hover:border-slate-600/50 transition-all duration-300 hover:shadow-xl hover:shadow-yellow-400/5 hover:-translate-y-1"
          style={{ animationDelay: '0.1s' }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/0 to-orange-500/0 group-hover:from-yellow-400/5 group-hover:to-orange-500/5 rounded-xl transition-all duration-300" />
          <div className="relative">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-slate-700/50 rounded-lg">
                <Briefcase className="w-5 h-5 text-slate-400" />
              </div>
              <div className="text-slate-400 text-xs uppercase tracking-wide font-semibold">Total Investment</div>
            </div>
            <div className="text-3xl font-bold text-white">₹{totalInvestment.toFixed(2)}</div>
          </div>
        </div>
        <div 
          className="group relative bg-gradient-to-br from-slate-800/80 to-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 hover:border-slate-600/50 transition-all duration-300 hover:shadow-xl hover:shadow-yellow-400/5 hover:-translate-y-1"
          style={{ animationDelay: '0.2s' }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/0 to-orange-500/0 group-hover:from-yellow-400/5 group-hover:to-orange-500/5 rounded-xl transition-all duration-300" />
          <div className="relative">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-slate-700/50 rounded-lg">
                <DollarSign className="w-5 h-5 text-slate-400" />
              </div>
              <div className="text-slate-400 text-xs uppercase tracking-wide font-semibold">Current Value</div>
            </div>
            <div className="text-3xl font-bold text-white">₹{totalValue.toFixed(2)}</div>
          </div>
        </div>
        <div 
          className={`group relative bg-gradient-to-br from-slate-800/80 to-slate-800/50 backdrop-blur-sm border rounded-xl p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
            totalProfitLoss >= 0 
              ? 'border-green-500/30 hover:border-green-400/50 hover:shadow-green-400/10' 
              : 'border-red-500/30 hover:border-red-400/50 hover:shadow-red-400/10'
          }`}
          style={{ animationDelay: '0.3s' }}
        >
          <div className={`absolute inset-0 rounded-xl transition-all duration-300 ${
            totalProfitLoss >= 0 
              ? 'bg-gradient-to-br from-green-400/0 to-emerald-500/0 group-hover:from-green-400/5 group-hover:to-emerald-500/5' 
              : 'bg-gradient-to-br from-red-400/0 to-rose-500/0 group-hover:from-red-400/5 group-hover:to-rose-500/5'
          }`} />
          <div className="relative">
            <div className="flex items-center gap-3 mb-3">
              <div className={`p-2 rounded-lg ${
                totalProfitLoss >= 0 ? 'bg-green-400/20' : 'bg-red-400/20'
              }`}>
                <TrendingUp className={`w-5 h-5 ${
                  totalProfitLoss >= 0 ? 'text-green-400' : 'text-red-400'
                }`} />
              </div>
              <div className="text-slate-400 text-xs uppercase tracking-wide font-semibold">Total P&L</div>
            </div>
            <div className={`text-3xl font-bold flex items-center gap-2 ${
              totalProfitLoss >= 0 ? 'text-green-400' : 'text-red-400'
            }`}>
              {totalProfitLoss >= 0 ? '+' : ''}₹{Math.abs(totalProfitLoss).toFixed(2)}
            </div>
          </div>
        </div>
        <div 
          className={`group relative bg-gradient-to-br from-slate-800/80 to-slate-800/50 backdrop-blur-sm border rounded-xl p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
            totalProfitLossPercentage >= 0 
              ? 'border-green-500/30 hover:border-green-400/50 hover:shadow-green-400/10' 
              : 'border-red-500/30 hover:border-red-400/50 hover:shadow-red-400/10'
          }`}
          style={{ animationDelay: '0.4s' }}
        >
          <div className={`absolute inset-0 rounded-xl transition-all duration-300 ${
            totalProfitLossPercentage >= 0 
              ? 'bg-gradient-to-br from-green-400/0 to-emerald-500/0 group-hover:from-green-400/5 group-hover:to-emerald-500/5' 
              : 'bg-gradient-to-br from-red-400/0 to-rose-500/0 group-hover:from-red-400/5 group-hover:to-rose-500/5'
          }`} />
          <div className="relative">
            <div className="flex items-center gap-3 mb-3">
              <div className={`p-2 rounded-lg ${
                totalProfitLossPercentage >= 0 ? 'bg-green-400/20' : 'bg-red-400/20'
              }`}>
                <TrendingUp className={`w-5 h-5 ${
                  totalProfitLossPercentage >= 0 ? 'text-green-400' : 'text-red-400'
                }`} />
              </div>
              <div className="text-slate-400 text-xs uppercase tracking-wide font-semibold">Total Return</div>
            </div>
            <div className={`text-3xl font-bold flex items-center gap-2 ${
              totalProfitLossPercentage >= 0 ? 'text-green-400' : 'text-red-400'
            }`}>
              {totalProfitLossPercentage >= 0 ? '+' : ''}{totalProfitLossPercentage.toFixed(2)}%
            </div>
          </div>
        </div>
      </div>

      {/* Holdings */}
      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-slate-400">Loading portfolio...</div>
        </div>
      ) : portfolioItems.length === 0 ? (
        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-12 text-center">
          <TrendingUp className="w-16 h-16 mx-auto mb-4 text-slate-500" />
          <h3 className="text-xl font-semibold text-white mb-2">No Holdings Yet</h3>
          <p className="text-slate-400 mb-4">Add your first stock to start tracking your portfolio</p>
        </div>
      ) : (
        <div className="bg-slate-800/50 border border-slate-700 rounded-lg overflow-hidden">
          <div className="p-6 border-b border-slate-700 flex justify-between items-center">
            <h2 className="text-xl font-semibold text-white">Portfolio Holdings</h2>
            <div className="text-sm text-slate-400">
              {portfolioItems.length} {portfolioItems.length === 1 ? 'stock' : 'stocks'}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-900/50">
                <tr>
                  <th className="text-left py-3 px-6 text-slate-400 font-medium text-sm">Symbol</th>
                  <th className="text-left py-3 px-6 text-slate-400 font-medium text-sm">Quantity</th>
                  <th className="text-left py-3 px-6 text-slate-400 font-medium text-sm">Purchase Price</th>
                  <th className="text-left py-3 px-6 text-slate-400 font-medium text-sm">Current Price</th>
                  <th className="text-left py-3 px-6 text-slate-400 font-medium text-sm">P/L</th>
                  <th className="text-left py-3 px-6 text-slate-400 font-medium text-sm">P/L %</th>
                  <th className="text-left py-3 px-6 text-slate-400 font-medium text-sm">Actions</th>
                </tr>
              </thead>
              <tbody>
                {portfolioItems.map((item) => {
                  const profitLoss = item.profit_loss || (item.current_value || 0) - (item.total_investment || 0);
                  const profitLossPercentage = item.profit_loss_percentage || 
                    ((item.total_investment || 0) > 0 ? ((profitLoss / item.total_investment) * 100) : 0);
                  
                  return (
                    <tr key={item.id || item.stock_symbol} className="border-b border-slate-700/50 hover:bg-slate-700/20 transition-colors">
                      <td className="py-4 px-6 text-white font-semibold">{item.stock_symbol || 'N/A'}</td>
                      <td className="py-4 px-6 text-slate-300">{item.quantity || 0}</td>
                      <td className="py-4 px-6 text-slate-300">₹{item.purchase_price?.toFixed(2) || '0.00'}</td>
                      <td className="py-4 px-6 text-slate-300">₹{item.current_price?.toFixed(2) || item.purchase_price?.toFixed(2) || '0.00'}</td>
                      <td className={`py-4 px-6 font-semibold ${
                        profitLoss >= 0 ? 'text-green-400' : 'text-red-400'
                      }`}>
                        ₹{Math.abs(profitLoss).toFixed(2)}
                      </td>
                      <td className={`py-4 px-6 font-semibold ${
                        profitLossPercentage >= 0 ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {profitLossPercentage.toFixed(2)}%
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEditStock(item)}
                            className="p-2 text-blue-400 hover:bg-blue-500/20 rounded-lg transition-colors"
                            title="Edit stock"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setDeleteConfirm(item)}
                            className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
                            title="Delete stock"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setDeleteConfirm(null)}>
          <div className="bg-slate-800 border border-slate-700 rounded-lg w-full max-w-md m-4" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-slate-700">
              <h2 className="text-xl font-semibold text-white">Delete Stock</h2>
            </div>
            <div className="p-6">
              <p className="text-slate-300 mb-4">
                Are you sure you want to delete <span className="font-semibold text-white">{deleteConfirm.stock_symbol}</span> from your portfolio?
              </p>
              <p className="text-sm text-slate-400 mb-6">This action cannot be undone.</p>
              <div className="flex gap-2">
                <button
                  onClick={() => handleDeleteStock(deleteConfirm.id || deleteConfirm.stock_symbol)}
                  className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors"
                >
                  Delete
                </button>
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="flex-1 px-4 py-2 bg-slate-700 text-white rounded-lg font-semibold hover:bg-slate-600 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Stock Dialog */}
      {showAddDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowAddDialog(false)}>
          <div className="bg-slate-800 border border-slate-700 rounded-lg w-full max-w-md m-4" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-slate-700">
              <h2 className="text-xl font-semibold text-white">Add Stock to Portfolio</h2>
            </div>
            <div className="p-6">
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
                    className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-400/50"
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
                    className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-400/50"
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
                    className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-400/50"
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
                    className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-400/50"
                    placeholder="Leave empty to use purchase price"
                  />
                </div>
                <div className="flex gap-2 pt-4">
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg font-semibold hover:from-green-600 hover:to-emerald-700 transition-colors"
                  >
                    Add Stock
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddDialog(false)}
                    className="flex-1 px-4 py-2 bg-slate-700 text-white rounded-lg font-semibold hover:bg-slate-600 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Edit Stock Dialog */}
      {showEditDialog && editingItem && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => { setShowEditDialog(false); setEditingItem(null); }}>
          <div className="bg-slate-800 border border-slate-700 rounded-lg w-full max-w-md m-4" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-slate-700">
              <h2 className="text-xl font-semibold text-white">Edit Stock</h2>
            </div>
            <div className="p-6">
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target);
                handleUpdateStock({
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
                    defaultValue={editingItem.stock_symbol}
                    className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-400/50"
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
                    defaultValue={editingItem.quantity}
                    className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-400/50"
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
                    defaultValue={editingItem.purchase_price}
                    className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-400/50"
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
                    defaultValue={editingItem.current_price || editingItem.purchase_price}
                    className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-400/50"
                    placeholder="Leave empty to use purchase price"
                  />
                </div>
                <div className="flex gap-2 pt-4">
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-cyan-700 transition-colors"
                  >
                    Update Stock
                  </button>
                  <button
                    type="button"
                    onClick={() => { setShowEditDialog(false); setEditingItem(null); }}
                    className="flex-1 px-4 py-2 bg-slate-700 text-white rounded-lg font-semibold hover:bg-slate-600 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
