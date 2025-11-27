import React, { useState, useEffect } from 'react';
import { InvokeLLM } from '../integrations/Core';
import { getStockNews } from '../integrations/NewsAPI';
import { RefreshCw, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';

export default function News() {
  const [news, setNews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    setIsLoading(true);
    setError(null);
    try {
      // First try to get live news from the news API endpoint
      try {
        const liveNews = await getStockNews();
        if (liveNews && liveNews.length > 0) {
          setNews(liveNews);
          setIsLoading(false);
          return;
        }
      } catch (newsApiError) {
        console.log('Direct news API failed, trying LLM endpoint...');
      }
      
      // Fallback to LLM endpoint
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
      setError('Failed to load news. Showing sample news.');
      // Fallback news
      setNews([
        {
          title: "Indian Stock Markets Rise Amid Fed Rate Cut Optimism",
          summary: "Indian stock markets advanced on Nov 26, 2025, due to expectations of a U.S. Federal Reserve interest rate cut. Nifty 50 rose 0.61%, Sensex climbed 0.58%. Key sectors and major companies like HDFC Bank, ICICI Bank, and Reliance Industries saw gains.",
          company: "HDFC Bank, ICICI Bank, Reliance Industries",
          impact: "positive",
          category: "Market Trends",
          timestamp: "2025-11-26T00:00:00Z"
        },
        {
          title: "LIC Increases Stake in Reliance and TCS, Reduces Holdings in HDFC Bank and ICICI",
          summary: "In June 2025, LIC made significant portfolio adjustments, investing over ₹25,000 crore, increasing stake in Reliance Industries and TCS, while reducing holdings in HDFC Bank and ICICI Bank.",
          company: "Reliance Industries, TCS, HDFC Bank, ICICI Bank",
          impact: "neutral",
          category: "Corporate Actions",
          timestamp: "2025-08-04T00:00:00Z"
        },
        {
          title: "HDFC Bank Joins ₹15 Lakh Crore Market Capitalisation Club",
          summary: "On April 22, 2025, HDFC Bank's market capitalization surpassed ₹15 lakh crore, becoming the third Indian company to achieve this, following Reliance Industries and TCS. The stock rose 1.78% to ₹1,961.",
          company: "HDFC Bank",
          impact: "positive",
          category: "Market Milestones",
          timestamp: "2025-04-22T00:00:00Z"
        },
        {
          title: "ICICI Bank Surpasses TCS in Net Profit for FY25",
          summary: "ICICI Bank reported a net profit that exceeded TCS for the fiscal year 2025, marking a significant milestone in the banking sector's performance.",
          company: "ICICI Bank, TCS",
          impact: "positive",
          category: "Earnings Reports",
          timestamp: "2025-05-08T00:00:00Z"
        }
      ]);
    } finally {
      setIsLoading(false);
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

  return (
    <div className="p-6 md:p-8 space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent animate-gradient-x">
            Market News
          </h1>
          <p className="text-slate-400 text-base">Latest updates and market-moving news</p>
        </div>
        <button
          onClick={loadNews}
          disabled={isLoading}
          className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-slate-800 to-slate-700 border border-slate-600 rounded-xl text-white hover:from-slate-700 hover:to-slate-600 disabled:opacity-50 transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          <RefreshCw className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
          <span className="font-semibold">Refresh</span>
        </button>
      </div>

      {error && (
        <div className="p-5 bg-yellow-500/20 border border-yellow-500/50 rounded-xl text-yellow-400 backdrop-blur-sm animate-scale-in">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin" />
            <div className="text-slate-400 font-medium">Loading news...</div>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {news.map((item, index) => (
            <div 
              key={index} 
              className="group relative bg-gradient-to-br from-slate-800/80 to-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 hover:border-slate-600/50 transition-all duration-300 hover:shadow-xl hover:shadow-yellow-400/5 hover:-translate-y-1 cursor-pointer"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/0 to-orange-500/0 group-hover:from-yellow-400/5 group-hover:to-orange-500/5 rounded-xl transition-all duration-300" />
              <div className="relative">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <h3 className="text-lg font-bold text-white line-clamp-2 flex-1 group-hover:text-yellow-400 transition-colors">{item.title}</h3>
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border flex-shrink-0 ${getImpactColor(item.impact)}`}>
                    {getImpactIcon(item.impact)}
                    <span className="capitalize">{item.impact}</span>
                  </span>
                </div>
                <p className="text-slate-300 text-sm mb-5 line-clamp-3 leading-relaxed">{item.summary}</p>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex flex-wrap gap-2">
                    {item.company && item.company.split(',').slice(0, 2).map((comp, idx) => (
                      <span key={idx} className="px-2.5 py-1 bg-slate-700/50 rounded-lg text-slate-300 font-medium border border-slate-600/30">
                        {comp.trim()}
                      </span>
                    ))}
                    {item.category && (
                      <span className="px-2.5 py-1 bg-slate-700/50 rounded-lg text-slate-300 font-medium border border-slate-600/30">
                        {item.category}
                      </span>
                    )}
                  </div>
                  {item.timestamp && (
                    <span className="text-slate-500 font-medium">{new Date(item.timestamp).toLocaleDateString()}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
