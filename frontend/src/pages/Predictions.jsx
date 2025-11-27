import React, { useState, useEffect, useRef } from 'react';
import { Brain, MessageSquare, Search, X, TrendingUp, TrendingDown, Minus, AlertCircle, Send } from 'lucide-react';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:4000/api';

export default function Predictions() {
  const [chatMessages, setChatMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showInvalidPopup, setShowInvalidPopup] = useState(false);
  const [analysisSymbol, setAnalysisSymbol] = useState('');
  const [stockAnalysis, setStockAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const chatEndRef = useRef(null);
  const messagesEndRef = useRef(null);

  // Load chat history on mount
  useEffect(() => {
    loadChatHistory();
  }, []);

  // Scroll to bottom when messages change
  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadChatHistory = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/chat/history?limit=20`);
      if (response.data && response.data.messages) {
        const formattedMessages = response.data.messages.map(msg => ({
          id: msg._id || Date.now() + Math.random(),
          text: msg.message,
          isUser: true,
          timestamp: msg.timestamp
        }));
        formattedMessages.push({
          id: 'welcome',
          text: "Namaste! 👋 I'm Your Expert Stock Broker AI with 30+ years of experience in NSE/BSE trading.\n\nI can help you with:\n\n📊 STOCK PRICE PREDICTIONS:\n• Real-time stock prices\n• Short-term & medium-term price targets\n• Support & resistance levels\n• Entry/exit recommendations\n\n🎯 OPTIONS TRADING:\n• Options strategies & recommendations\n• Strike price suggestions\n• Open Interest (OI) analysis\n• Put-Call Ratio & Max Pain\n• Implied Volatility analysis\n\n💡 GENERAL STOCK MARKET Q&A:\n• Technical & fundamental analysis\n• Trading strategies\n• Risk management\n• Market trends & insights\n\nAsk me anything! Examples:\n• 'What is the price prediction for RELIANCE?'\n• 'Tell me about options trading for TCS'\n• 'What is Put-Call Ratio?'",
          isUser: false,
          timestamp: new Date()
        });
        setChatMessages(formattedMessages);
      }
    } catch (error) {
      console.error('Error loading chat history:', error);
      // Add welcome message if history fails
      setChatMessages([{
        id: 'welcome',
        text: "Namaste! 👋 I'm Your Expert Stock Broker AI with 30+ years of experience in NSE/BSE trading.\n\nI can help you with:\n\n📊 STOCK PRICE PREDICTIONS:\n• Real-time stock prices\n• Short-term & medium-term price targets\n• Support & resistance levels\n• Entry/exit recommendations\n\n🎯 OPTIONS TRADING:\n• Options strategies & recommendations\n• Strike price suggestions\n• Open Interest (OI) analysis\n• Put-Call Ratio & Max Pain\n• Implied Volatility analysis\n\n💡 GENERAL STOCK MARKET Q&A:\n• Technical & fundamental analysis\n• Trading strategies\n• Risk management\n• Market trends & insights\n\nAsk me anything! Examples:\n• 'What is the price prediction for RELIANCE?'\n• 'Tell me about options trading for TCS'\n• 'What is Put-Call Ratio?'",
        isUser: false,
        timestamp: new Date()
      }]);
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const messageText = inputMessage.trim();
    const userMessage = {
      id: Date.now(),
      text: messageText,
      isUser: true,
      timestamp: new Date()
    };

    // Add user message to chat
    setChatMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await axios.post(`${API_BASE_URL}/chat`, {
        message: messageText,
        userId: 'user_' + Date.now()
      }, {
        timeout: 60000 // 60 second timeout for AI responses
      });

      console.log('Chat response received:', response.data);

      // Check if response indicates invalid input
      if (response.data && (response.data.response === 'INVALID_INPUT' || response.data.isStockMarketRelated === false)) {
        // Remove the user message and show popup
        setChatMessages(prev => prev.filter(msg => msg.id !== userMessage.id));
        setShowInvalidPopup(true);
        setIsLoading(false);
        return;
      }

      // Handle valid response - check multiple possible response formats
      let botResponseText = null;
      
      if (response.data) {
        // Try different possible response fields
        botResponseText = response.data.response || 
                         response.data.message || 
                         response.data.text || 
                         response.data.answer ||
                         (typeof response.data === 'string' ? response.data : null);
      }

      if (botResponseText && botResponseText !== 'INVALID_INPUT') {
        const botMessage = {
          id: Date.now() + 1,
          text: botResponseText,
          isUser: false,
          timestamp: new Date()
        };
        setChatMessages(prev => [...prev, botMessage]);
      } else {
        // If response structure is unexpected, show error
        console.error('Unexpected response structure:', response.data);
        const errorMessage = {
          id: Date.now() + 1,
          text: 'Sorry, I received an unexpected response format. Please try asking your question again. If the problem persists, please check the backend server logs.',
          isUser: false,
          timestamp: new Date()
        };
        setChatMessages(prev => [...prev, errorMessage]);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      
      // Check if it's a 404 or connection error
      if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK') {
        // Backend not available
        setChatMessages(prev => prev.filter(msg => msg.id !== userMessage.id));
        const errorMessage = {
          id: Date.now() + 1,
          text: '⚠️ Cannot connect to the backend server. Please ensure the backend is running on http://localhost:4000',
          isUser: false,
          timestamp: new Date()
        };
        setChatMessages(prev => [...prev, errorMessage]);
      } else if (error.response?.status === 404) {
        // Route not found
        setChatMessages(prev => prev.filter(msg => msg.id !== userMessage.id));
        const errorMessage = {
          id: Date.now() + 1,
          text: '⚠️ Chat endpoint not found. Please check the backend server configuration.',
          isUser: false,
          timestamp: new Date()
        };
        setChatMessages(prev => [...prev, errorMessage]);
      } else if (error.response?.status === 400) {
        // Bad request - might be invalid input
        if (error.response?.data?.isStockMarketRelated === false) {
          setChatMessages(prev => prev.filter(msg => msg.id !== userMessage.id));
          setShowInvalidPopup(true);
        } else {
          const errorDetails = error.response?.data?.error || error.response?.data?.details || 'Invalid request';
          const errorMessage = {
            id: Date.now() + 1,
            text: `⚠️ Error: ${errorDetails}\n\nPlease ensure your question is related to the stock market, trading, or Indian stocks.`,
            isUser: false,
            timestamp: new Date()
          };
          setChatMessages(prev => [...prev, errorMessage]);
        }
      } else if (error.response?.status === 500) {
        // Server error
        const errorDetails = error.response?.data?.details || error.response?.data?.error || 'Server error occurred';
        const errorMessage = {
          id: Date.now() + 1,
          text: `⚠️ Server Error: ${errorDetails}\n\nPlease try again in a moment.`,
          isUser: false,
          timestamp: new Date()
        };
        setChatMessages(prev => [...prev, errorMessage]);
      } else {
        // Other errors - show error message
        const errorDetails = error.response?.data?.details || error.response?.data?.error || error.message || 'Unknown error occurred';
        const errorMessage = {
          id: Date.now() + 1,
          text: `⚠️ Error: ${errorDetails}\n\nPlease ensure your question is related to the stock market, trading, or Indian stocks. Try rephrasing your question or ask about a specific stock symbol.`,
          isUser: false,
          timestamp: new Date()
        };
        setChatMessages(prev => [...prev, errorMessage]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleAnalyzeStock = async () => {
    if (!analysisSymbol.trim() || isAnalyzing) return;

    const symbol = analysisSymbol.toUpperCase().trim();
    setIsAnalyzing(true);
    setStockAnalysis(null); // Clear previous analysis
    
    try {
      const response = await axios.post(`${API_BASE_URL}/stock/analyze`, {
        symbol: symbol
      }, {
        timeout: 30000 // 30 second timeout
      });

      if (response.data && response.data.symbol) {
        setStockAnalysis(response.data);
      } else {
        throw new Error('Invalid response from server');
      }
    } catch (error) {
      console.error('Error analyzing stock:', error);
      
      // Handle different error types
      if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK') {
        alert('Cannot connect to backend server. Please ensure the backend is running on http://localhost:4000');
      } else if (error.response?.status === 404) {
        const errorMessage = error.response?.data?.details || error.response?.data?.error || 'Stock data not found';
        alert(`Error: ${errorMessage}\n\nPlease ensure:\n- The stock symbol is correct (e.g., RELIANCE, TCS, HDFC)\n- You're using Indian stock symbols (NSE/BSE)\n- The symbol exists and is actively traded`);
      } else if (error.response?.status === 400) {
        const errorMessage = error.response?.data?.details || error.response?.data?.error || 'Invalid request';
        alert(`Error: ${errorMessage}\n\nPlease enter a valid stock symbol.`);
      } else if (error.response?.status === 500) {
        const errorMessage = error.response?.data?.details || error.response?.data?.error || 'Server error';
        alert(`Error: ${errorMessage}\n\nPlease try again in a moment.`);
      } else {
        const errorMessage = error.response?.data?.details || error.response?.data?.error || error.message || 'Failed to analyze stock. Please check the symbol and try again.';
        alert(`Error: ${errorMessage}\n\nPlease ensure:\n- The stock symbol is correct (e.g., RELIANCE, TCS, HDFC)\n- You're using Indian stock symbols (NSE/BSE)\n- The symbol exists and is actively traded`);
      }
      setStockAnalysis(null);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'bullish':
        return 'text-green-400 bg-green-500/20 border-green-500/50';
      case 'bearish':
        return 'text-red-400 bg-red-500/20 border-red-500/50';
      case 'neutral':
        return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/50';
      default:
        return 'text-slate-400 bg-slate-500/20 border-slate-500/50';
    }
  };

  const getSentimentIcon = (sentiment) => {
    switch (sentiment) {
      case 'bullish':
        return <TrendingUp className="w-5 h-5" />;
      case 'bearish':
        return <TrendingDown className="w-5 h-5" />;
      case 'neutral':
        return <Minus className="w-5 h-5" />;
      default:
        return null;
    }
  };

  const candlestickPatterns = [
    { name: 'Doji', description: 'Indecision in the market', type: 'neutral' },
    { name: 'Hammer', description: 'Potential reversal signal', type: 'bullish' },
    { name: 'Shooting Star', description: 'Bearish reversal pattern', type: 'bearish' },
    { name: 'Bullish Engulfing', description: 'Strong bullish signal', type: 'bullish' },
    { name: 'Bearish Engulfing', description: 'Strong bearish signal', type: 'bearish' },
  ];

  return (
    <div className="p-6 space-y-6 h-full overflow-y-auto">
      <div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
          AI Stock Predictions
        </h1>
        <p className="text-slate-400 mt-1">Advanced AI-powered market analysis and predictions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Analysis Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stock Analysis Section */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Stock & Options Analysis</h2>
            <div className="flex gap-3 mb-6">
              <input
                type="text"
                value={analysisSymbol}
                onChange={(e) => setAnalysisSymbol(e.target.value.toUpperCase())}
                onKeyPress={(e) => e.key === 'Enter' && handleAnalyzeStock()}
                placeholder="Enter stock symbol (e.g., RELIANCE, TCS, HDFC)"
                className="flex-1 px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-yellow-400/50"
              />
              <button
                onClick={handleAnalyzeStock}
                disabled={isAnalyzing}
                className="px-6 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 font-semibold rounded-lg hover:from-yellow-500 hover:to-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isAnalyzing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-slate-900 border-t-transparent rounded-full animate-spin"></div>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Search className="w-5 h-5" />
                    Analyze
                  </>
                )}
              </button>
            </div>

            {/* Analysis Results */}
            {stockAnalysis && (
              <div className="space-y-4">
                {/* Sentiment Indicator */}
                <div className={`p-4 rounded-lg border-2 ${getSentimentColor(stockAnalysis.sentiment)}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {getSentimentIcon(stockAnalysis.sentiment)}
                      <div>
                        <div className="font-bold text-lg capitalize">{stockAnalysis.sentiment}</div>
                        <div className="text-sm opacity-80">Confidence: {stockAnalysis.confidence}%</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold">{stockAnalysis.symbol}</div>
                      <div className="text-sm opacity-80">{stockAnalysis.company_name}</div>
                    </div>
                  </div>
                </div>

                {/* Price Information */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-slate-900/50 rounded-lg p-3">
                    <div className="text-xs text-slate-400 mb-1">Current Price</div>
                    <div className="text-lg font-bold text-white">₹{stockAnalysis.current_price?.toFixed(2)}</div>
                  </div>
                  <div className="bg-slate-900/50 rounded-lg p-3">
                    <div className="text-xs text-slate-400 mb-1">Change</div>
                    <div className={`text-lg font-bold ${stockAnalysis.change_percent >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {stockAnalysis.change_percent >= 0 ? '+' : ''}{stockAnalysis.change_percent?.toFixed(2)}%
                    </div>
                  </div>
                  <div className="bg-slate-900/50 rounded-lg p-3">
                    <div className="text-xs text-slate-400 mb-1">RSI</div>
                    <div className="text-lg font-bold text-white">{stockAnalysis.technicalIndicators?.rsi}</div>
                  </div>
                  <div className="bg-slate-900/50 rounded-lg p-3">
                    <div className="text-xs text-slate-400 mb-1">MACD</div>
                    <div className={`text-lg font-bold capitalize ${stockAnalysis.technicalIndicators?.macd === 'bullish' ? 'text-green-400' : stockAnalysis.technicalIndicators?.macd === 'bearish' ? 'text-red-400' : 'text-yellow-400'}`}>
                      {stockAnalysis.technicalIndicators?.macd}
                    </div>
                  </div>
                </div>

                {/* Technical Analysis */}
                <div className="bg-slate-900/50 rounded-lg p-4">
                  <h3 className="font-semibold text-white mb-2">Technical Analysis</h3>
                  <div className="text-sm text-slate-300 whitespace-pre-wrap">{stockAnalysis.analysis}</div>
                  <div className="mt-4 grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-slate-400 mb-1">Support Levels</div>
                      <div className="text-white">
                        ₹{stockAnalysis.technicalIndicators?.support?.toFixed(2)}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 mb-1">Resistance Levels</div>
                      <div className="text-white">
                        ₹{stockAnalysis.technicalIndicators?.resistance?.toFixed(2)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Options Trading Analysis */}
                {stockAnalysis.optionAnalysis && (
                  <div className="bg-slate-900/50 rounded-lg p-4">
                    <h3 className="font-semibold text-white mb-3">Options Trading Analysis</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <div className="text-xs text-slate-400 mb-1">Call OI</div>
                        <div className="text-lg font-bold text-green-400">
                          {stockAnalysis.optionAnalysis.callOI?.toLocaleString()}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-400 mb-1">Put OI</div>
                        <div className="text-lg font-bold text-red-400">
                          {stockAnalysis.optionAnalysis.putOI?.toLocaleString()}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-400 mb-1">Put/Call Ratio</div>
                        <div className="text-lg font-bold text-white">
                          {stockAnalysis.optionAnalysis.putCallRatio}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-400 mb-1">Max Pain</div>
                        <div className="text-lg font-bold text-yellow-400">
                          ₹{stockAnalysis.optionAnalysis.maxPain}
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                      <div>
                        <div className="text-xs text-slate-400 mb-1">Implied Volatility</div>
                        <div className="text-lg font-bold text-white">
                          {stockAnalysis.optionAnalysis.impliedVolatility}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-400 mb-1">Recommended Call Strike</div>
                        <div className="text-lg font-bold text-green-400">
                          ₹{stockAnalysis.optionAnalysis.callStrike}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-400 mb-1">Recommended Put Strike</div>
                        <div className="text-lg font-bold text-red-400">
                          ₹{stockAnalysis.optionAnalysis.putStrike}
                        </div>
                      </div>
                    </div>
                    {stockAnalysis.optionAnalysis.recommendation && (
                      <div className="mt-3 p-3 bg-slate-800/50 rounded-lg border border-yellow-500/30">
                        <div className="text-xs text-slate-400 mb-1">Strategy Recommendation</div>
                        <div className="text-sm font-medium text-yellow-400">
                          {stockAnalysis.optionAnalysis.recommendation}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Candlestick Patterns */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-white mb-3">Common Candlestick Patterns</h3>
              <div className="space-y-2">
                {candlestickPatterns.map((pattern, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-slate-900/50 rounded-lg">
                    <div>
                      <div className="font-semibold text-white">{pattern.name}</div>
                      <div className="text-sm text-slate-400">{pattern.description}</div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${
                      pattern.type === 'bullish' 
                        ? 'bg-green-500/20 text-green-400 border border-green-500/50'
                        : pattern.type === 'bearish'
                        ? 'bg-red-500/20 text-red-400 border border-red-500/50'
                        : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/50'
                    }`}>
                      {pattern.type === 'bullish' && <TrendingUp className="w-3 h-3" />}
                      {pattern.type === 'bearish' && <TrendingDown className="w-3 h-3" />}
                      {pattern.type === 'neutral' && <Minus className="w-3 h-3" />}
                      {pattern.type}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - AI Chat */}
        <div>
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 sticky top-6 flex flex-col h-[calc(100vh-8rem)]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
                <Brain className="w-6 h-6 text-slate-900" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-white">Expert Stock Broker AI</h2>
                <p className="text-sm text-slate-400">25+ years NSE/BSE trading experience</p>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 bg-slate-900/50 rounded-lg p-4 overflow-y-auto mb-4 space-y-3 min-h-0">
              {chatMessages.length === 0 ? (
                <div className="text-sm text-slate-300 space-y-3">
                  <p className="font-semibold text-white">Namaste! I'm Your Elite Indian Stock Market Broker & Analyst</p>
                  <p>I have 25+ years of experience trading in NSE/BSE and specialized expertise in:</p>
                  <div>
                    <p className="font-semibold text-yellow-400 mb-2">Technical Analysis Mastery</p>
                    <ul className="list-disc list-inside space-y-1 text-xs text-slate-400 ml-2">
                      <li>35+ candlestick patterns</li>
                      <li>Advanced indicators (RSI, MACD, Bollinger Bands, Fibonacci, Ichimoku Cloud)</li>
                      <li>Chart patterns (Head & Shoulders, Cup & Handle, Triangles, Flags, Wedges)</li>
                      <li>Volume Price Analysis (VPA) and Order Flow</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-yellow-400 mb-2">Options Trading Excellence</p>
                    <ul className="list-disc list-inside space-y-1 text-xs text-slate-400 ml-2">
                      <li>Covered Calls, Protective Puts, Straddles, Strangles</li>
                      <li>Iron Condors, Butterfly, Calendar Spreads</li>
                      <li>Greeks mastery, Volatility trading, IV crush strategies</li>
                      <li>Max Pain analysis and OI interpretation</li>
                    </ul>
                  </div>
                </div>
              ) : (
                chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-3 ${
                        msg.isUser
                          ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900'
                          : 'bg-slate-800 text-slate-200'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                    </div>
                  </div>
                ))
              )}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-slate-800 rounded-lg p-3">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Chat Input */}
            <div className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me about stocks, trading, analysis..."
                disabled={isLoading}
                className="flex-1 px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-yellow-400/50 text-sm disabled:opacity-50"
              />
              <button
                onClick={handleSendMessage}
                disabled={isLoading || !inputMessage.trim()}
                className="px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 rounded-lg hover:from-yellow-500 hover:to-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Invalid Input Popup */}
      {showInvalidPopup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowInvalidPopup(false)}>
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 max-w-md w-full mx-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-red-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">Invalid Input</h3>
            </div>
            <p className="text-slate-300 mb-4">
              I can only answer questions related to the stock market, trading, investments, and Indian stocks. 
              Please ask me about:
            </p>
            <ul className="text-slate-300 mb-4 list-disc list-inside space-y-1 text-sm">
              <li>Stock prices and analysis (e.g., "Analyze RELIANCE", "What is the price of TCS?")</li>
              <li>Trading strategies and technical indicators</li>
              <li>Market trends and predictions</li>
              <li>Options trading and derivatives</li>
              <li>Specific Indian companies and stocks</li>
            </ul>
            <button
              onClick={() => setShowInvalidPopup(false)}
              className="w-full px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 font-semibold rounded-lg hover:from-yellow-500 hover:to-orange-600 transition-colors"
            >
              Understood
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
