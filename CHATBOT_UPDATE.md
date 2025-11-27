# Stock Price Prediction Chatbot - Update

## Overview
A new, enhanced chatbot has been created that specializes in **stock price predictions** for Indian stocks (NSE/BSE). The chatbot uses Gemini AI for intelligent price forecasting and analysis.

## Key Features

### 1. **Stock Price Information**
- Real-time current stock prices
- Price change percentages
- Day high/low and open prices
- Volume data

### 2. **Price Predictions**
- **Short-term predictions** (1-7 days) with specific price targets
- **Medium-term predictions** (1-4 weeks) with price forecasts
- Predictions include percentage changes from current price

### 3. **Technical Analysis**
- Support and resistance levels
- RSI (Relative Strength Index) analysis
- Sentiment analysis (Bullish/Bearish/Neutral) with confidence levels
- Entry/exit price recommendations

### 4. **Enhanced Stock Symbol Detection**
- Improved extraction of stock symbols from user messages
- Supports 40+ major Indian stocks including:
  - RELIANCE, TCS, HDFCBANK, ICICIBANK, INFY, INFOSYS
  - BHARTIARTL, SBIN, BAJFINANCE, WIPRO, ITC, LT
  - And many more...

## How to Use

### Example Questions:
1. "What is the price prediction for RELIANCE?"
2. "Tell me about TCS stock price"
3. "Predict the price of HDFCBANK"
4. "What is the current price of INFY?"
5. "Analyze RELIANCE stock price"

## Technical Implementation

### Backend (`backend/server.js`)
- **New endpoint**: `POST /api/chat` - Enhanced with price prediction logic
- **Gemini AI Integration**: Uses `gemini-pro` model for intelligent responses
- **Real-time data fetching**: Automatically fetches stock data when symbols are detected
- **Price calculation**: Calculates short-term and medium-term price targets based on technical analysis

### Frontend (`frontend/src/pages/Predictions.jsx`)
- Updated welcome message to reflect price prediction focus
- Enhanced error handling
- Improved user experience

## API Response Format

The chatbot now returns:
```json
{
  "response": "Detailed price prediction and analysis...",
  "isStockMarketRelated": true,
  "stockSymbol": "RELIANCE",
  "stockData": {
    "symbol": "RELIANCE",
    "current_price": 2456.80,
    "short_term_prediction": 2520.50,
    "medium_term_prediction": 2580.30,
    "support": 2280.00,
    "resistance": 2580.00,
    "sentiment": "bullish",
    "confidence": 75
  }
}
```

## Environment Variables

Ensure `.env` file in `backend/` contains:
```
GEMINI_API_KEY=AIzaSyC-5mGHagFB8OONMBMGbkF2JWixLQKrGj4
```

## Testing

1. Start the backend server:
   ```bash
   cd backend
   npm start
   ```

2. Start the frontend:
   ```bash
   cd frontend
   npm run dev
   ```

3. Navigate to: `http://localhost:5173/predictions`

4. Try asking:
   - "What is the price prediction for RELIANCE?"
   - "Tell me about TCS stock"

## Improvements Made

1. ✅ Enhanced stock symbol extraction (40+ stocks supported)
2. ✅ Automatic real-time stock data fetching
3. ✅ Price prediction calculations (short-term & medium-term)
4. ✅ Support/resistance level calculations
5. ✅ Gemini AI integration for intelligent responses
6. ✅ Comprehensive price analysis with technical indicators
7. ✅ Better error handling and fallback responses
8. ✅ Updated UI with price-focused welcome message

## Notes

- The chatbot only responds to stock market-related questions
- Invalid inputs show a popup message
- All prices are in ₹ (Indian Rupees)
- Predictions are based on technical analysis and should not be considered as financial advice

