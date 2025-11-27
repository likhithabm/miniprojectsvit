app.get('/api/stock/:symbol', async (req, res) => {
  try {
    const { symbol } = req.params;
    if (!symbol || !symbol.trim()) {
      return res.status(400).json({ error: 'Stock symbol is required', details: 'Please provide a valid stock symbol' });
    }
    
    const stockData = await fetchIndianStockData(symbol);
    
    // Ensure we always return valid data structure
    if (!stockData || !stockData.symbol) {
      return res.status(500).json({ 
        error: 'Failed to fetch stock data', 
        details: 'Unable to retrieve stock information. Please try again.' 
      });
    }
    
    res.json(stockData);
  } catch (error) {
    console.error('Error in /api/stock:', error);
    // Try to return fallback data even on error
    try {
      const fallbackData = await fetchIndianStockData(req.params.symbol);
      if (fallbackData && fallbackData.symbol) {
        return res.json(fallbackData);
      }
    } catch (fallbackError) {
      console.error('Fallback also failed:', fallbackError);
    }
    res.status(500).json({ error: 'Failed to fetch stock data', details: error.message });
  }
});
