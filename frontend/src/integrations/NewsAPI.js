import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

/**
 * Fetch live stock market news
 * @returns {Promise<Object[]>} Array of news items
 */
export async function getStockNews() {
  try {
    const response = await axios.get(`${API_BASE}/api/news`);
    return response.data.news_items || [];
  } catch (error) {
    console.error('Error fetching stock news:', error);
    throw error;
  }
}

export default { getStockNews };

