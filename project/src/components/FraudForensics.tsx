import React, { useState, useEffect } from 'react';
import { Shield, AlertTriangle, MapPin, Search, Filter, Zap } from 'lucide-react';

interface FraudCase {
  id: string;
  meterId: string;
  location: { lat: number; lng: number; area: string };
  confidence: number;
  anomalyType: string;
  consumption: number;
  status: 'detected' | 'investigating' | 'confirmed';
}

const FraudForensics: React.FC = () => {
  const [fraudCases, setFraudCases] = useState<FraudCase[]>([
    { id: '1', meterId: 'M001245', location: { lat: 31.5497, lng: 74.3436, area: 'Gulberg III' }, confidence: 0.92, anomalyType: 'Irregular Usage', consumption: 450, status: 'confirmed' },
    { id: '2', meterId: 'M002876', location: { lat: 31.5204, lng: 74.3587, area: 'DHA Phase 5' }, confidence: 0.78, anomalyType: 'Meter Tampering', consumption: 320, status: 'investigating' },
    { id: '3', meterId: 'M003421', location: { lat: 31.4697, lng: 74.2728, area: 'Johar Town' }, confidence: 0.85, anomalyType: 'Unauthorized Connection', consumption: 680, status: 'detected' },
    { id: '4', meterId: 'M004789', location: { lat: 31.5497, lng: 74.3436, area: 'Model Town' }, confidence: 0.67, anomalyType: 'Load Bypass', consumption: 290, status: 'detected' },
    { id: '5', meterId: 'M005123', location: { lat: 31.5656, lng: 74.3141, area: 'Faisal Town' }, confidence: 0.91, anomalyType: 'Meter Reversal', consumption: 520, status: 'confirmed' },
  ]);

  const [selectedCase, setSelectedCase] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setFraudCases(prev => prev.map(fraud => ({
        ...fraud,
        confidence: Math.max(0.5, Math.min(1, fraud.confidence + (Math.random() - 0.5) * 0.05)),
        consumption: Math.max(100, fraud.consumption + (Math.random() - 0.5) * 50)
      })));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const filteredCases = fraudCases.filter(fraud => {
    const matchesStatus = filterStatus === 'all' || fraud.status === filterStatus;
    const matchesSearch = fraud.meterId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         fraud.location.area.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'text-red-400 bg-red-500/20';
      case 'investigating': return 'text-yellow-400 bg-yellow-500/20';
      default: return 'text-blue-400 bg-blue-500/20';
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence > 0.8) return 'text-red-400';
    if (confidence > 0.6) return 'text-yellow-400';
    return 'text-green-400';
  };

  return (
    <div className="pt-20 p-6 space-y-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
          FRAUD FORENSICS
        </h1>
        <p className="text-xl text-purple-300">Anti-Kunda Pattern Detection with 3D City Visualization</p>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search meters or areas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
          />
        </div>
        
        <div className="flex items-center space-x-2">
          <Filter className="text-gray-400 w-5 h-5" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
          >
            <option value="all">All Status</option>
            <option value="detected">Detected</option>
            <option value="investigating">Investigating</option>
            <option value="confirmed">Confirmed</option>
          </select>
        </div>
      </div>

      {/* 3D City Map Visualization */}
      <div className="holographic-card-large mb-8">
        <div className="p-6">
          <h3 className="text-2xl font-bold text-purple-300 mb-6 flex items-center">
            <MapPin className="w-6 h-6 mr-2" />
            3D Fraud Heatmap - Lahore City
          </h3>
          
          <div className="relative h-96 bg-gradient-to-b from-purple-900/20 to-black rounded-xl overflow-hidden">
            {/* Simulated 3D City Grid */}
            <div className="absolute inset-0 opacity-30">
              <div className="grid grid-cols-12 grid-rows-8 h-full">
                {Array.from({ length: 96 }).map((_, i) => (
                  <div key={i} className="border border-purple-500/10"></div>
                ))}
              </div>
            </div>

            {/* Fraud Hotspots */}
            {filteredCases.map((fraud, index) => (
              <div
                key={fraud.id}
                className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-500 hover:scale-150 ${
                  selectedCase === fraud.id ? 'scale-150 z-10' : 'z-5'
                }`}
                style={{
                  left: `${20 + (index * 15) % 80}%`,
                  top: `${20 + (index * 12) % 60}%`,
                }}
                onClick={() => setSelectedCase(fraud.id)}
              >
                {/* Heat Signature */}
                <div className={`w-8 h-8 rounded-full animate-pulse ${
                  fraud.confidence > 0.8 ? 'bg-red-500/60' :
                  fraud.confidence > 0.6 ? 'bg-yellow-500/60' : 'bg-blue-500/60'
                }`}>
                  <div className="absolute inset-0 rounded-full animate-ping bg-red-500/30"></div>
                </div>
                
                {/* Volumetric Smoke Effect */}
                {fraud.confidence > 0.8 && (
                  <div className="smoke-trail absolute bottom-full left-1/2 transform -translate-x-1/2">
                    <div className="w-2 h-16 bg-gradient-to-t from-red-500/40 to-transparent rounded-full animate-pulse"></div>
                  </div>
                )}

                {/* Info Tooltip */}
                {selectedCase === fraud.id && (
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-black/80 backdrop-blur-sm px-3 py-2 rounded-lg border border-purple-500/30 whitespace-nowrap">
                    <div className="text-sm font-bold text-purple-300">{fraud.meterId}</div>
                    <div className="text-xs text-gray-400">{fraud.location.area}</div>
                    <div className="text-xs text-white">{(fraud.confidence * 100).toFixed(1)}% confidence</div>
                  </div>
                )}
              </div>
            ))}

            {/* Legend */}
            <div className="absolute bottom-4 left-4 space-y-2">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-red-500/60 rounded-full"></div>
                <span className="text-xs text-gray-300">High Risk (80%+)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-yellow-500/60 rounded-full"></div>
                <span className="text-xs text-gray-300">Medium Risk (60-80%)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-blue-500/60 rounded-full"></div>
                <span className="text-xs text-gray-300">Low Risk (60%)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fraud Cases List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredCases.map(fraud => (
          <div 
            key={fraud.id}
            className={`holographic-card cursor-pointer transition-all duration-300 hover:scale-105 ${
              selectedCase === fraud.id ? 'ring-2 ring-purple-500' : ''
            }`}
            onClick={() => setSelectedCase(fraud.id)}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-white">{fraud.meterId}</h3>
                <p className="text-gray-400 flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />
                  {fraud.location.area}
                </p>
              </div>
              <div className={`px-3 py-1 rounded-full text-sm font-bold ${getStatusColor(fraud.status)}`}>
                {fraud.status.toUpperCase()}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <Shield className={`w-5 h-5 ${getConfidenceColor(fraud.confidence)}`} />
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">Confidence Score</span>
                    <span className="text-white font-bold">{(fraud.confidence * 100).toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-500 ${
                        fraud.confidence > 0.8 ? 'bg-gradient-to-r from-red-500 to-red-600' :
                        fraud.confidence > 0.6 ? 'bg-gradient-to-r from-yellow-500 to-yellow-600' :
                        'bg-gradient-to-r from-blue-500 to-blue-600'
                      }`}
                      style={{ width: `${fraud.confidence * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="w-4 h-4 text-purple-400" />
                  <span className="text-sm text-gray-400">{fraud.anomalyType}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Zap className="w-4 h-4 text-cyan-400" />
                  <span className="text-sm text-white font-bold">{fraud.consumption} kWh</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Selected Case Analysis */}
      {selectedCase && (
        <div className="holographic-card-large">
          <div className="p-6">
            <h3 className="text-2xl font-bold text-purple-300 mb-4">
              Deep Analysis: {filteredCases.find(f => f.id === selectedCase)?.meterId}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-red-400 mb-2">
                  {(filteredCases.find(f => f.id === selectedCase)?.confidence * 100).toFixed(1)}%
                </div>
                <div className="text-sm text-gray-400">Confidence</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400 mb-2">
                  {filteredCases.find(f => f.id === selectedCase)?.consumption}
                </div>
                <div className="text-sm text-gray-400">kWh Usage</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400 mb-2">
                  {filteredCases.find(f => f.id === selectedCase)?.anomalyType}
                </div>
                <div className="text-sm text-gray-400">Anomaly Type</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-400 mb-2">
                  {filteredCases.find(f => f.id === selectedCase)?.location.area}
                </div>
                <div className="text-sm text-gray-400">Location</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FraudForensics;