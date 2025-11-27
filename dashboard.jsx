import React, { useState, useEffect } from "react";
import { InvokeLLM } from "../integrations/Core";
import { TechnicalAnalysis } from "../entities/all";
import { User } from "../entities/User";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Search, TrendingUp, TrendingDown, BarChart3, Activity } from "lucide-react";

import LiveChart from "../components/dashboard/livechart";
import AdvancedChart from "../components/dashboard/advancedchart";
import MarketOverview from "../components/dashboard/marketoverview";
import TopMovers from "../components/dashboard/topmovers";
import OptionChainView from "../components/dashboard/optionchainview";

export default function Dashboard() {

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStock, setSelectedStock] = useState(null);
  const [technicalData, setTechnicalData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const userData = await User.me();
      setUser(userData);
    } catch (error) {
      console.log("User not authenticated");
    }
  };

  const handleStockSearch = async (query) => {
    if (!query) return;
    
    setIsLoading(true);
    try {
      const response = await InvokeLLM({
        prompt: `Search for Indian stock "${query}" and provide comprehensive 2025 market data including:
        1. Current price, market cap, sector, P/E ratio
        2. Recent performance and volume
        3. Technical analysis with candlestick patterns
        4. Support and resistance levels
        5. Option chain data if available
        6. RSI, MACD, and other technical indicators
        7. Current bullish/bearish sentiment
        
        Use real NSE/BSE data for accuracy.`,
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
            analysis: { type: "string" },
            technical_analysis: {
              type: "object",
              properties: {
                candlestick_pattern: { type: "string" },
                pattern_type: { type: "string" },
                support_levels: { type: "array", items: { type: "number" } },
                resistance_levels: { type: "array", items: { type: "number" } },
                rsi: { type: "number" },
                macd_signal: { type: "string" },
                trend_direction: { type: "string" },
                strength_score: { type: "number" },
                trading_recommendation: { type: "string" }
              }
            }
          }
        }
      });
      
      setSelectedStock(response);
      setTechnicalData(response.technical_analysis);

      // Save technical analysis if user is authenticated
      if (user && response.technical_analysis) {
        try {
          // Clean and validate the technical analysis data
          const cleanTechnicalData = {
            stock_symbol: response.symbol,
            timeframe: "1d",
            candlestick_pattern: response.technical_analysis.candlestick_pattern || "No pattern identified",
            pattern_type: response.technical_analysis.pattern_type || "neutral",
            support_levels: Array.isArray(response.technical_analysis.support_levels) 
              ? response.technical_analysis.support_levels.filter(level => level !== null && typeof level === 'number')
              : [],
            resistance_levels: Array.isArray(response.technical_analysis.resistance_levels)
              ? response.technical_analysis.resistance_levels.filter(level => level !== null && typeof level === 'number')
              : [],
            rsi: typeof response.technical_analysis.rsi === 'number' ? response.technical_analysis.rsi : null,
            macd_signal: response.technical_analysis.macd_signal || "neutral",
            trend_direction: response.technical_analysis.trend_direction || "sideways",
            strength_score: typeof response.technical_analysis.strength_score === 'number' 
              ? Math.min(Math.max(response.technical_analysis.strength_score, 0), 100) 
              : 50,
            trading_recommendation: response.technical_analysis.trading_recommendation || "hold"
          };

          await TechnicalAnalysis.create(cleanTechnicalData);
        } catch (error) {
          console.log("Could not save technical analysis:", error);
        }
      }

    } catch (error) {
      console.error("Error searching stock:", error);
    }
    setIsLoading(false);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            Dashboard
          </h1>
          <p className="text-slate-400 mt-1">Search and analyze Indian stocks with AI-powered insights</p>
        </div>
        
        <div className="flex items-center gap-4 w-full lg:w-auto">
          <div className="relative flex-1 lg:w-80">
            <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search stocks (e.g., RELIANCE, TCS, HDFC)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleStockSearch(searchQuery)}
              className="pl-10 bg-slate-800 border-slate-700 text-white placeholder:text-slate-400"
            />
          </div>
          <Button 
            onClick={() => handleStockSearch(searchQuery)}
            disabled={isLoading}
            className="bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 hover:from-yellow-500 hover:to-orange-600"
          >
            {isLoading ? "Analyzing..." : "Analyze"}
          </Button>
        </div>
      </div>

      {selectedStock && (
        <div className="space-y-6">
          <Tabs defaultValue="overview" className="space-y-4">
            <TabsList className="bg-slate-800 border-slate-700">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="chart">Chart</TabsTrigger>
              <TabsTrigger value="technical">Technical</TabsTrigger>
              <TabsTrigger value="options">Options</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-slate-400">Current Price</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-white">
                      ₹{selectedStock.current_price?.toFixed(2) || "N/A"}
                    </div>
                    {selectedStock.change_percent !== undefined && (
                      <div className={`text-sm flex items-center gap-1 mt-1 ${
                        selectedStock.change_percent >= 0 ? "text-green-400" : "text-red-400"
                      }`}>
                        {selectedStock.change_percent >= 0 ? (
                          <TrendingUp className="w-4 h-4" />
                        ) : (
                          <TrendingDown className="w-4 h-4" />
                        )}
                        {Math.abs(selectedStock.change_percent).toFixed(2)}%
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-slate-400">Market Cap</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-white">
                      {selectedStock.market_cap ? `₹${(selectedStock.market_cap / 10000000).toFixed(2)}Cr` : "N/A"}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-slate-400">P/E Ratio</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-white">
                      {selectedStock.pe_ratio?.toFixed(2) || "N/A"}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-slate-400">Sector</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-white">
                      {selectedStock.sector || "N/A"}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    Stock Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300 whitespace-pre-wrap">
                    {selectedStock.analysis || "No analysis available."}
                  </p>
                </CardContent>
              </Card>

              <div className="grid gap-4 md:grid-cols-2">
                <LiveChart stockData={selectedStock} />
                <MarketOverview />
              </div>
            </TabsContent>

            <TabsContent value="chart" className="space-y-4">
              <AdvancedChart stockData={selectedStock} technicalData={technicalData} />
              <LiveChart stockData={selectedStock} />
            </TabsContent>

            <TabsContent value="technical" className="space-y-4">
              {technicalData ? (
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="w-5 h-5" />
                      Technical Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <div className="text-sm text-slate-400 mb-1">Candlestick Pattern</div>
                        <div className="text-white font-semibold">
                          {technicalData.candlestick_pattern || "N/A"}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-slate-400 mb-1">Pattern Type</div>
                        <Badge className={
                          technicalData.pattern_type === "bullish" ? "bg-green-500/20 text-green-400" :
                          technicalData.pattern_type === "bearish" ? "bg-red-500/20 text-red-400" :
                          "bg-slate-500/20 text-slate-400"
                        }>
                          {technicalData.pattern_type || "neutral"}
                        </Badge>
                      </div>
                      <div>
                        <div className="text-sm text-slate-400 mb-1">RSI</div>
                        <div className="text-white font-semibold">
                          {technicalData.rsi?.toFixed(2) || "N/A"}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-slate-400 mb-1">MACD Signal</div>
                        <Badge className={
                          technicalData.macd_signal === "bullish" ? "bg-green-500/20 text-green-400" :
                          technicalData.macd_signal === "bearish" ? "bg-red-500/20 text-red-400" :
                          "bg-slate-500/20 text-slate-400"
                        }>
                          {technicalData.macd_signal || "neutral"}
                        </Badge>
                      </div>
                      <div>
                        <div className="text-sm text-slate-400 mb-1">Trend Direction</div>
                        <div className="text-white font-semibold capitalize">
                          {technicalData.trend_direction || "sideways"}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-slate-400 mb-1">Strength Score</div>
                        <div className="text-white font-semibold">
                          {technicalData.strength_score?.toFixed(0) || "50"}/100
                        </div>
                      </div>
                    </div>
                    {technicalData.support_levels && technicalData.support_levels.length > 0 && (
                      <div>
                        <div className="text-sm text-slate-400 mb-2">Support Levels</div>
                        <div className="flex gap-2 flex-wrap">
                          {technicalData.support_levels.map((level, idx) => (
                            <Badge key={idx} variant="outline" className="text-green-400 border-green-500/50">
                              ₹{level.toFixed(2)}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    {technicalData.resistance_levels && technicalData.resistance_levels.length > 0 && (
                      <div>
                        <div className="text-sm text-slate-400 mb-2">Resistance Levels</div>
                        <div className="flex gap-2 flex-wrap">
                          {technicalData.resistance_levels.map((level, idx) => (
                            <Badge key={idx} variant="outline" className="text-red-400 border-red-500/50">
                              ₹{level.toFixed(2)}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    {technicalData.trading_recommendation && (
                      <div>
                        <div className="text-sm text-slate-400 mb-2">Trading Recommendation</div>
                        <Badge className={
                          technicalData.trading_recommendation === "buy" ? "bg-green-500/20 text-green-400" :
                          technicalData.trading_recommendation === "sell" ? "bg-red-500/20 text-red-400" :
                          "bg-slate-500/20 text-slate-400"
                        }>
                          {technicalData.trading_recommendation.toUpperCase()}
                        </Badge>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ) : (
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardContent className="p-6 text-center text-slate-400">
                    No technical analysis available. Please search for a stock first.
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="options" className="space-y-4">
              <OptionChainView stockData={selectedStock} />
            </TabsContent>
          </Tabs>
        </div>
      )}

      {!selectedStock && !isLoading && (
        <div className="space-y-6">
          <MarketOverview />
          <TopMovers />
        </div>
      )}
    </div>
  );
}
 