import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

/**
 * Fetch live stock data for Indian stocks
 * @param {string} symbol - Stock symbol (e.g., 'RELIANCE', 'TCS', 'HDFCBANK')
 * @returns {Promise<Object>} Stock data
 */
export async function getStockData(symbol) {
  if (!symbol || !symbol.trim()) {
    throw new Error('Stock symbol is required');
  }

  const normalizedSymbol = symbol.trim().toUpperCase();
  
  try {
    const response = await axios.get(`${API_BASE}/api/stock/${normalizedSymbol}`, {
      timeout: 15000, // 15 second timeout
      headers: {
        'Content-Type': 'application/json',
      }
    });
    
    // Validate response
    if (!response.data) {
      throw new Error('Invalid response from server');
    }
    
    return response.data;
  } catch (error) {
    console.error('Error fetching stock data:', error);
    
    // Enhance error message with more details
    if (error.response) {
      // Server responded with error status
      const status = error.response.status;
      const errorData = error.response.data;
      
      if (status === 404) {
        throw new Error(`Stock symbol "${normalizedSymbol}" not found. Please check the symbol and try again.`);
      } else if (status === 500) {
        throw new Error(errorData?.details || errorData?.error || 'Server error occurred while fetching stock data');
      } else {
        throw new Error(errorData?.details || errorData?.error || `Error ${status}: Failed to fetch stock data`);
      }
    } else if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK') {
      throw new Error('Cannot connect to backend server. Please ensure the backend is running on http://localhost:4000');
    } else if (error.code === 'ECONNABORTED') {
      throw new Error('Request timeout. Please try again.');
    } else {
      throw error;
    }
  }
}

/**
 * Get multiple stocks at once
 * @param {string[]} symbols - Array of stock symbols
 * @returns {Promise<Object[]>} Array of stock data
 */
export async function getMultipleStocks(symbols) {
  try {
    const promises = symbols.map(symbol => getStockData(symbol));
    return await Promise.all(promises);
  } catch (error) {
    console.error('Error fetching multiple stocks:', error);
    throw error;
  }
}

export default { getStockData, getMultipleStocks };

