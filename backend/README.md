# Backend API Server

## Environment Variables

Create a `.env` file in the backend directory with:

```
API_KEY=your_api_key_here
API_SECRET=your_api_secret_here
PORT=4000
```

## API Endpoints

### GET /api/stock/:symbol
Fetches live stock data for Indian stocks (NSE/BSE)

Example: `GET /api/stock/RELIANCE`

Returns:
```json
{
  "symbol": "RELIANCE",
  "company_name": "Reliance Industries Limited",
  "current_price": 2456.80,
  "previous_close": 2430.50,
  "market_cap": 16600000000000,
  "sector": "Oil & Gas",
  "change_percent": 1.08,
  "volume": 5000000,
  "pe_ratio": 28.5,
  "high": 2470.00,
  "low": 2435.00,
  "open": 2440.00
}
```

### POST /api/llm
LLM endpoint that uses real stock data when searching for stocks

### GET /api/user/me
Returns current user information

### GET /api/entities
Lists available entities

### GET /api/entities/:name
Gets entity data by name

## Running the Server

```bash
npm install
npm start
```

For development with auto-reload:
```bash
npm run dev
```

