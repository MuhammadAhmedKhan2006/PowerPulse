import React, { useState, useEffect } from 'react';
import { Zap, Activity, AlertTriangle, Shield, Cpu, TrendingUp, Battery, Lightbulb } from 'lucide-react';

const Dashboard: React.FC = () => {
  const [systemMetrics, setSystemMetrics] = useState({
    totalLoad: 2847,
    activeOutages: 12,
    fraudDetected: 3,
    autoDispatch: 45
  });

  const [realtimeData, setRealtimeData] = useState({
    powerFlow: 78,
    efficiency: 94,
    uptime: 99.7
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setRealtimeData(prev => ({
        powerFlow: Math.max(60, Math.min(100, prev.powerFlow + (Math.random() - 0.5) * 5)),
        efficiency: Math.max(85, Math.min(100, prev.efficiency + (Math.random() - 0.5) * 2)),
        uptime: Math.max(95, Math.min(100, prev.uptime + (Math.random() - 0.5) * 0.5))
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="pt-20 p-6 space-y-8">
      {/* Hero Section */}
      <div className="text-center py-12 relative">
        <div className="holographic-panel absolute inset-0 opacity-30"></div>
        <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 mb-4 relative z-10" style={{ fontFamily: 'Orbitron, sans-serif' }}>
          POWERPULSE
        </h1>
        <p className="text-xl text-cyan-300 mb-8 relative z-10">Revolutionary Smart Energy Platform</p>
        <div className="flex justify-center space-x-8 relative z-10">
          <div className="energy-orb bg-gradient-to-r from-cyan-500 to-blue-600"></div>
          <div className="energy-orb bg-gradient-to-r from-purple-500 to-pink-600 animation-delay-1"></div>
          <div className="energy-orb bg-gradient-to-r from-green-500 to-teal-600 animation-delay-2"></div>
        </div>
      </div>

      {/* Real-time Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="holographic-card group">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-cyan-300 font-semibold">Power Flow</h3>
            <Activity className="w-6 h-6 text-cyan-400 group-hover:animate-pulse" />
          </div>
          <div className="text-3xl font-bold text-white mb-2">{realtimeData.powerFlow.toFixed(1)}%</div>
          <div className="w-full bg-gray-800 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${realtimeData.powerFlow}%` }}
            ></div>
          </div>
        </div>

        <div className="holographic-card group">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-green-300 font-semibold">Efficiency</h3>
            <TrendingUp className="w-6 h-6 text-green-400 group-hover:animate-bounce" />
          </div>
          <div className="text-3xl font-bold text-white mb-2">{realtimeData.efficiency.toFixed(1)}%</div>
          <div className="w-full bg-gray-800 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${realtimeData.efficiency}%` }}
            ></div>
          </div>
        </div>

        <div className="holographic-card group">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-purple-300 font-semibold">Uptime</h3>
            <Battery className="w-6 h-6 text-purple-400 group-hover:animate-pulse" />
          </div>
          <div className="text-3xl font-bold text-white mb-2">{realtimeData.uptime.toFixed(1)}%</div>
          <div className="w-full bg-gray-800 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${realtimeData.uptime}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* System Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="holographic-card group hover:scale-105 transition-transform duration-300">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-cyan-500/20 rounded-xl">
              <Zap className="w-8 h-8 text-cyan-400 group-hover:animate-pulse" />
            </div>
            <div>
              <h3 className="text-gray-400 text-sm font-medium">Total Load</h3>
              <p className="text-2xl font-bold text-white">{systemMetrics.totalLoad} MW</p>
            </div>
          </div>
        </div>

        <div className="holographic-card group hover:scale-105 transition-transform duration-300">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-red-500/20 rounded-xl">
              <AlertTriangle className="w-8 h-8 text-red-400 group-hover:animate-bounce" />
            </div>
            <div>
              <h3 className="text-gray-400 text-sm font-medium">Active Outages</h3>
              <p className="text-2xl font-bold text-white">{systemMetrics.activeOutages}</p>
            </div>
          </div>
        </div>

        <div className="holographic-card group hover:scale-105 transition-transform duration-300">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-purple-500/20 rounded-xl">
              <Shield className="w-8 h-8 text-purple-400 group-hover:animate-spin" />
            </div>
            <div>
              <h3 className="text-gray-400 text-sm font-medium">Fraud Detected</h3>
              <p className="text-2xl font-bold text-white">{systemMetrics.fraudDetected}</p>
            </div>
          </div>
        </div>

        <div className="holographic-card group hover:scale-105 transition-transform duration-300">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-green-500/20 rounded-xl">
              <Cpu className="w-8 h-8 text-green-400 group-hover:animate-pulse" />
            </div>
            <div>
              <h3 className="text-gray-400 text-sm font-medium">Auto Dispatched</h3>
              <p className="text-2xl font-bold text-white">{systemMetrics.autoDispatch}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="holographic-card-large group">
          <div className="p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Activity className="w-8 h-8 text-cyan-400 group-hover:animate-pulse" />
              <h3 className="text-xl font-bold text-cyan-300">Load-Shedding Predictor</h3>
            </div>
            <p className="text-gray-300 mb-6">AI-powered predictions with holographic timeline visualization</p>
            <div className="radial-progress mb-4" data-progress="78">
              <div className="text-2xl font-bold text-cyan-400">78%</div>
              <div className="text-sm text-gray-400">Accuracy</div>
            </div>
          </div>
        </div>

        <div className="holographic-card-large group">
          <div className="p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Shield className="w-8 h-8 text-purple-400 group-hover:animate-spin" />
              <h3 className="text-xl font-bold text-purple-300">Fraud Forensics</h3>
            </div>
            <p className="text-gray-300 mb-6">Advanced pattern detection with 3D city visualization</p>
            <div className="flex items-center space-x-4">
              <div className="text-2xl font-bold text-purple-400">94%</div>
              <div className="text-sm text-gray-400">Detection Rate</div>
            </div>
          </div>
        </div>

        <div className="holographic-card-large group">
          <div className="p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Cpu className="w-8 h-8 text-green-400 group-hover:animate-pulse" />
              <h3 className="text-xl font-bold text-green-300">Auto Dispatch</h3>
            </div>
            <p className="text-gray-300 mb-6">Intelligent emergency response with grid visualization</p>
            <div className="flex items-center space-x-4">
              <div className="text-2xl font-bold text-green-400">2.3s</div>
              <div className="text-sm text-gray-400">Response Time</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;