import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, BarChart3, Brain, Zap, Shield, ArrowRight, Activity, Target, LineChart } from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleGetStarted = () => {
    setIsLoading(true);
    setTimeout(() => {
      navigate('/dashboard');
    }, 500);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleGetStarted();
    }
  };

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Predictions',
      description: 'Advanced machine learning algorithms analyze market trends and predict stock movements with high accuracy.'
    },
    {
      icon: BarChart3,
      title: 'Real-Time Analytics',
      description: 'Get instant access to live market data, technical indicators, and comprehensive stock analysis.'
    },
    {
      icon: Activity,
      title: 'Portfolio Tracking',
      description: 'Monitor your investments in real-time with detailed performance metrics and profit/loss calculations.'
    },
    {
      icon: Target,
      title: 'Options Trading',
      description: 'Expert analysis for options trading including OI, PCR, Max Pain, and strategic recommendations.'
    }
  ];

  const stats = [
    { label: 'Stocks Analyzed', value: '500+' },
    { label: 'Accuracy Rate', value: '95%' },
    { label: 'Uptime', value: '99.9%' }
  ];

  // Simple stock chart data for visualization
  const chartData = [65, 70, 68, 75, 72, 78, 80, 85, 82, 88, 90, 92];
  const maxValue = Math.max(...chartData);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation Bar */}
      <nav className="relative z-50 px-6 md:px-12 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-slate-900" />
            </div>
            <div>
              <h1 className="text-white font-bold text-xl">Stock Predict</h1>
              <p className="text-slate-400 text-xs">AI-Powered Analysis</p>
            </div>
          </div>
          <button
            onClick={handleGetStarted}
            className="px-6 py-2.5 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 font-semibold rounded-lg hover:from-yellow-500 hover:to-orange-600 transition-all duration-300 transform hover:scale-105"
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 md:px-12 py-20 md:py-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <div className="space-y-8 animate-fade-in">
              <div className="inline-block px-4 py-2 bg-yellow-400/20 border border-yellow-400/30 rounded-full">
                <span className="text-yellow-400 text-sm font-semibold">🚀 Powered by AI Technology</span>
              </div>
              
              <div className="text-4xl md:text-5xl lg:text-6xl font-extrabold bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent mb-4">
                STOCK PREDICT
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight">
                Make Smarter
                <br />
                <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
                  Investment Decisions
                </span>
              </h1>
              
              <p className="text-xl text-slate-300 leading-relaxed max-w-xl">
                Advanced stock market analysis platform with AI-powered predictions, 
                real-time data, and comprehensive portfolio tracking for Indian markets.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleGetStarted}
                  onKeyDown={handleKeyDown}
                  disabled={isLoading}
                  className="group px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 font-bold text-lg rounded-lg hover:from-yellow-500 hover:to-orange-600 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-3 border-slate-900 border-t-transparent rounded-full animate-spin" />
                      <span>Loading...</span>
                    </>
                  ) : (
                    <>
                      <span>Start Analyzing</span>
                      <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
                <button className="px-8 py-4 border-2 border-slate-600 text-white font-semibold rounded-lg hover:border-slate-500 hover:bg-slate-800/50 transition-all duration-300">
                  Learn More
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold text-yellow-400 mb-1">{stat.value}</div>
                    <div className="text-sm text-slate-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column - Stock Chart Visualization */}
            <div className="relative">
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-white font-bold text-xl">NIFTY 50</h3>
                    <p className="text-slate-400 text-sm">Live Market Data</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-400">23,850.65</div>
                    <div className="text-sm text-green-400 flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      +1.21%
                    </div>
                  </div>
                </div>
                
                {/* Simple Chart Visualization */}
                <div className="h-64 relative">
                  <svg className="w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#FBBF24" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <polyline
                      points={chartData.map((value, index) => {
                        const x = (index / (chartData.length - 1)) * 400;
                        const y = 200 - (value / maxValue) * 180;
                        return `${x},${y}`;
                      }).join(' ')}
                      fill="none"
                      stroke="#FBBF24"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <polygon
                      points={`0,200 ${chartData.map((value, index) => {
                        const x = (index / (chartData.length - 1)) * 400;
                        const y = 200 - (value / maxValue) * 180;
                        return `${x},${y}`;
                      }).join(' ')} 400,200`}
                      fill="url(#chartGradient)"
                    />
                  </svg>
                  
                  {/* Animated dots on chart */}
                  {chartData.map((value, index) => {
                    const x = (index / (chartData.length - 1)) * 100;
                    const y = 100 - (value / maxValue) * 90;
                    return (
                      <div
                        key={index}
                        className="absolute w-3 h-3 bg-yellow-400 rounded-full border-2 border-slate-900 transform -translate-x-1/2 -translate-y-1/2 animate-pulse"
                        style={{
                          left: `${x}%`,
                          top: `${y}%`,
                          animationDelay: `${index * 0.1}s`
                        }}
                      />
                    );
                  })}
                </div>

                {/* Market Indicators */}
                <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-slate-700">
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Volume</div>
                    <div className="text-white font-semibold">2.4B</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 mb-1">High</div>
                    <div className="text-green-400 font-semibold">23,920</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Low</div>
                    <div className="text-red-400 font-semibold">23,650</div>
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-yellow-400/20 rounded-full blur-xl animate-pulse" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-orange-500/20 rounded-full blur-xl animate-pulse" style={{ animationDelay: '1s' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 md:px-12 py-20 bg-slate-800/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Powerful Features for
              <br />
              <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                Smart Trading
              </span>
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Everything you need to make informed investment decisions in one powerful platform
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="group bg-slate-800/50 border border-slate-700 rounded-xl p-6 hover:border-yellow-400/50 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-xl hover:shadow-yellow-400/10"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-yellow-400/20 to-orange-500/20 flex items-center justify-center mb-4 group-hover:from-yellow-400/30 group-hover:to-orange-500/30 transition-all">
                    <Icon className="w-6 h-6 text-yellow-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 md:px-12 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-yellow-400/10 via-orange-500/10 to-red-500/10 border border-yellow-400/20 rounded-2xl p-12">
            <LineChart className="w-16 h-16 text-yellow-400 mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Ready to Start Trading Smarter?
            </h2>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Join thousands of traders using AI-powered insights to make better investment decisions
            </p>
            <button
              onClick={handleGetStarted}
              disabled={isLoading}
              className="px-10 py-5 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 font-bold text-lg rounded-lg hover:from-yellow-500 hover:to-orange-600 transition-all duration-300 transform hover:scale-105 shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 mx-auto"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-3 border-slate-900 border-t-transparent rounded-full animate-spin" />
                  <span>Loading...</span>
                </>
              ) : (
                <>
                  <span>Get Started Free</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-12 py-8 border-t border-slate-700">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-slate-900" />
            </div>
            <span className="text-slate-400 text-sm">© 2025 Stock Predict. All rights reserved.</span>
          </div>
          <div className="flex gap-6 text-slate-400 text-sm">
            <a href="#" className="hover:text-yellow-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-yellow-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-yellow-400 transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
