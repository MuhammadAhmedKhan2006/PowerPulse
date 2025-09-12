import React, { useState, useEffect } from 'react';
import { Activity, Clock, AlertTriangle, TrendingUp, Zap } from 'lucide-react';

const LoadSheddingPredictor: React.FC = () => {
  const [predictions, setPredictions] = useState([
    { feeder: 'F001', area: 'Gulberg', probability: 0.85, duration: 120, load: 2.4 },
    { feeder: 'F012', area: 'DHA', probability: 0.23, duration: 45, load: 1.8 },
    { feeder: 'F007', area: 'Johar Town', probability: 0.67, duration: 90, load: 3.1 },
    { feeder: 'F019', area: 'Model Town', probability: 0.41, duration: 75, load: 2.2 },
    { feeder: 'F025', area: 'Cantt', probability: 0.15, duration: 30, load: 1.5 },
  ]);

  const [selectedFeeder, setSelectedFeeder] = useState<string | null>(null);
  const [timeRange, setTimeRange] = useState('1h');

  useEffect(() => {
    const interval = setInterval(() => {
      setPredictions(prev => prev.map(p => ({
        ...p,
        probability: Math.max(0, Math.min(1, p.probability + (Math.random() - 0.5) * 0.1)),
        load: Math.max(0, p.load + (Math.random() - 0.5) * 0.3)
      })));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getRiskLevel = (probability: number) => {
    if (probability > 0.7) return 'HIGH';
    if (probability > 0.4) return 'MEDIUM';
    return 'LOW';
  };

  const getRiskColor = (probability: number) => {
    if (probability > 0.7) return 'text-red-400';
    if (probability > 0.4) return 'text-yellow-400';
    return 'text-green-400';
  };

  return (
    <div className="pt-20 p-6 space-y-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
          LOAD-SHEDDING PREDICTOR
        </h1>
        <p className="text-xl text-cyan-300">AI-Powered Outage Predictions with Holographic Timeline</p>
      </div>

      {/* Time Range Selector */}
      <div className="flex justify-center space-x-4 mb-8">
        {['1h', '4h', '12h', '24h'].map(range => (
          <button
            key={range}
            onClick={() => setTimeRange(range)}
            className={`px-6 py-2 rounded-lg transition-all duration-300 ${
              timeRange === range
                ? 'bg-cyan-500/20 text-cyan-400 shadow-lg shadow-cyan-500/25'
                : 'text-gray-400 hover:text-cyan-300 hover:bg-cyan-500/10'
            }`}
          >
            {range}
          </button>
        ))}
      </div>

      {/* Holographic Radial Timeline */}
      <div className="relative flex justify-center mb-12">
        <div className="holographic-timeline relative w-80 h-80">
          <div className="absolute inset-0 rounded-full border-4 border-cyan-500/30 animate-pulse"></div>
          <div className="absolute inset-4 rounded-full border-2 border-blue-500/20"></div>
          <div className="absolute inset-8 rounded-full border border-purple-500/20"></div>
          
          {/* Central Power Core */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center">
            <Zap className="w-8 h-8 text-white animate-pulse" />
          </div>

          {/* Prediction Points */}
          {predictions.map((pred, index) => {
            const angle = (index / predictions.length) * 2 * Math.PI;
            const radius = 120 + pred.probability * 40;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            
            return (
              <div
                key={pred.feeder}
                className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-500 hover:scale-125 ${
                  selectedFeeder === pred.feeder ? 'scale-125' : ''
                }`}
                style={{
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                }}
                onClick={() => setSelectedFeeder(pred.feeder)}
              >
                <div className={`w-4 h-4 rounded-full ${
                  pred.probability > 0.7 ? 'bg-red-500' :
                  pred.probability > 0.4 ? 'bg-yellow-500' : 'bg-green-500'
                } animate-pulse`}></div>
                
                {/* Risk Indicators */}
                {pred.probability > 0.7 && (
                  <div className="particle-burst absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Feeder List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {predictions.map(prediction => (
          <div 
            key={prediction.feeder}
            className={`holographic-card cursor-pointer transition-all duration-300 hover:scale-105 ${
              selectedFeeder === prediction.feeder ? 'ring-2 ring-cyan-500' : ''
            }`}
            onClick={() => setSelectedFeeder(prediction.feeder)}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-white">{prediction.feeder}</h3>
                <p className="text-gray-400">{prediction.area}</p>
              </div>
              <div className={`px-3 py-1 rounded-full text-sm font-bold ${
                prediction.probability > 0.7 ? 'bg-red-500/20 text-red-400' :
                prediction.probability > 0.4 ? 'bg-yellow-500/20 text-yellow-400' :
                'bg-green-500/20 text-green-400'
              }`}>
                {getRiskLevel(prediction.probability)}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <AlertTriangle className={`w-5 h-5 ${getRiskColor(prediction.probability)}`} />
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">Outage Probability</span>
                    <span className="text-white font-bold">{(prediction.probability * 100).toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-500 ${
                        prediction.probability > 0.7 ? 'bg-gradient-to-r from-red-500 to-red-600' :
                        prediction.probability > 0.4 ? 'bg-gradient-to-r from-yellow-500 to-yellow-600' :
                        'bg-gradient-to-r from-green-500 to-green-600'
                      }`}
                      style={{ width: `${prediction.probability * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  <span className="text-sm text-gray-400">Duration</span>
                  <span className="text-sm text-white font-bold">{prediction.duration} min</span>
                </div>
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4 text-purple-400" />
                  <span className="text-sm text-gray-400">Load</span>
                  <span className="text-sm text-white font-bold">{prediction.load.toFixed(1)} MW</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Selected Feeder Details */}
      {selectedFeeder && (
        <div className="holographic-card-large">
          <div className="p-6">
            <h3 className="text-2xl font-bold text-cyan-300 mb-4">
              Detailed Analysis: {predictions.find(p => p.feeder === selectedFeeder)?.feeder}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-red-400 mb-2">
                  {(predictions.find(p => p.feeder === selectedFeeder)?.probability * 100).toFixed(1)}%
                </div>
                <div className="text-sm text-gray-400">Outage Risk</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400 mb-2">
                  {predictions.find(p => p.feeder === selectedFeeder)?.duration} min
                </div>
                <div className="text-sm text-gray-400">Expected Duration</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400 mb-2">
                  {predictions.find(p => p.feeder === selectedFeeder)?.load.toFixed(1)} MW
                </div>
                <div className="text-sm text-gray-400">Current Load</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoadSheddingPredictor;