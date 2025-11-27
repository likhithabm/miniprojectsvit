import React, { useState, useEffect } from "react";
import { InvokeLLM } from "../integrations/Core";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { RefreshCw, TrendingUp, TrendingDown, AlertTriangle } from "lucide-react";
import { Button } from "../components/ui/button";

export default function NewsPage() {
  const [news, setNews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    setIsLoading(true);
    try {
      const response = await InvokeLLM({
        prompt: "Get the latest Indian stock market news and updates for major companies like RELIANCE, TCS, HDFC, ICICI, etc. Include market trends, earnings reports, and significant announcements from 2025.",
        add_context_from_internet: true,
        response_json_schema: {
          type: "object",
          properties: {
            news_items: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  title: { type: "string" },
                  summary: { type: "string" },
                  company: { type: "string" },
                  impact: { type: "string", enum: ["positive", "negative", "neutral"] },
                  category: { type: "string" },
                  timestamp: { type: "string" }
                }
              }
            }
          }
        }
      });
      
      setNews(response.news_items || []);
    } catch (error) {
      console.error("Error loading news:", error);
      // Set fallback news if API fails
      setNews([
        {
          title: "Indian Stock Market Shows Strong Momentum",
          summary: "Major indices continue to rally with strong performance from IT and banking sectors.",
          company: "NIFTY 50",
          impact: "positive",
          category: "Market Trends",
          timestamp: new Date().toISOString()
        }
      ]);
    }
    setIsLoading(false);
  };

  const getImpactColor = (impact) => {
    switch (impact) {
      case "positive":
        return "bg-green-500/20 text-green-400 border-green-500/50";
      case "negative":
        return "bg-red-500/20 text-red-400 border-red-500/50";
      default:
        return "bg-slate-500/20 text-slate-400 border-slate-500/50";
    }
  };

  const getImpactIcon = (impact) => {
    switch (impact) {
      case "positive":
        return <TrendingUp className="w-4 h-4" />;
      case "negative":
        return <TrendingDown className="w-4 h-4" />;
      default:
        return <AlertTriangle className="w-4 h-4" />;
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            Market News
          </h1>
          <p className="text-slate-400 mt-1">Latest updates from the Indian stock market</p>
        </div>
        <Button
          onClick={loadNews}
          disabled={isLoading}
          className="bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white"
        >
          <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-slate-400">Loading news...</div>
        </div>
      ) : news.length === 0 ? (
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-6 text-center text-slate-400">
            No news available at the moment. Please try refreshing.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {news.map((item, index) => (
            <Card key={index} className="bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-colors">
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-lg text-white line-clamp-2">{item.title}</CardTitle>
                  <Badge className={`${getImpactColor(item.impact)} flex items-center gap-1 shrink-0`}>
                    {getImpactIcon(item.impact)}
                    {item.impact}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-300 text-sm line-clamp-3">{item.summary}</p>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-300">{item.company}</span>
                    {item.category && (
                      <Badge variant="outline" className="text-xs">
                        {item.category}
                      </Badge>
                    )}
                  </div>
                  {item.timestamp && (
                    <span>{new Date(item.timestamp).toLocaleDateString()}</span>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
