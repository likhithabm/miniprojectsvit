const mongoose = require('mongoose');

const stockAnalysisSchema = new mongoose.Schema({
  symbol: {
    type: String,
    required: true,
    uppercase: true
  },
  analysis: {
    type: String,
    required: true
  },
  sentiment: {
    type: String,
    enum: ['bullish', 'bearish', 'neutral'],
    required: true
  },
  confidence: {
    type: Number,
    min: 0,
    max: 100,
    default: 50
  },
  technicalIndicators: {
    rsi: Number,
    macd: String,
    support: Number,
    resistance: Number,
    trend: String
  },
  optionAnalysis: {
    callOI: Number,
    putOI: Number,
    maxPain: Number,
    impliedVolatility: Number
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

const StockAnalysis = mongoose.model('StockAnalysis', stockAnalysisSchema);

module.exports = StockAnalysis;

