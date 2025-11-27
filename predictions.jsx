import React, { useState, useEffect } from "react";
import { Prediction } from "../entities/all";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Brain, MessageSquare, TrendingUp } from "lucide-react";

export default function PredictionsPage() {
  const [predictions, setPredictions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadPredictions();
  }, []);

  const loadPredictions = async () => {
    try {
      if (Prediction && typeof Prediction.list === 'function') {
        const data = await Prediction.list("-created_date", 10);
        setPredictions(data);
      } else {
        // Fallback if Prediction entity doesn't exist
        setPredictions([]);
      }
    } catch (error) {
      console.error("Error loading predictions:", error);
      setPredictions([]);
    }
    setIsLoading(false);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
          AI Predictions
        </h1>
        <p className="text-slate-400 mt-1">AI-powered stock predictions and analysis</p>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-slate-400">Loading predictions...</div>
        </div>
      ) : predictions.length === 0 ? (
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-6 text-center text-slate-400">
            <Brain className="w-12 h-12 mx-auto mb-4 text-slate-500" />
            <p>No predictions available yet.</p>
            <p className="text-sm mt-2">Predictions will appear here once generated.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {predictions.map((prediction, index) => (
            <Card key={index} className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-yellow-400" />
                  {prediction.stock_symbol || `Prediction ${index + 1}`}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300 text-sm">
                  {prediction.prediction_text || prediction.analysis || "No details available"}
                </p>
                {prediction.predicted_price && (
                  <div className="mt-4 pt-4 border-t border-slate-700">
                    <div className="text-sm text-slate-400">Predicted Price</div>
                    <div className="text-lg font-bold text-white">
                      ₹{prediction.predicted_price.toFixed(2)}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
