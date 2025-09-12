import React, { useState, useEffect } from 'react';
import { Cpu, Zap, AlertTriangle, CheckCircle, Clock, Activity } from 'lucide-react';

interface DispatchEvent {
  id: string;
  feederId: string;
  facility: string;
  priority: 'critical' | 'high' | 'medium';
  status: 'pending' | 'dispatched' | 'completed' | 'failed';
  timestamp: Date;
  estimatedTime: number;
  powerRequired: number;
}

const DispatchAgent: React.FC = () => {
  const [events, setEvents] = useState<DispatchEvent[]>([
    { id: '1', feederId: 'F001', facility: 'General Hospital', priority: 'critical', status: 'dispatched', timestamp: new Date(), estimatedTime: 120, powerRequired: 500 },
    { id: '2', feederId: 'F007', facility: 'Data Center Alpha', priority: 'high', status: 'completed', timestamp: new Date(Date.now() - 300000), estimatedTime: 90, powerRequired: 750 },
    { id: '3', feederId: 'F012', facility: 'Manufacturing Plant B', priority: 'medium', status: 'pending', timestamp: new Date(Date.now() - 150000), estimatedTime: 180, powerRequired: 1200 },
    { id: '4', feederId: 'F019', facility: 'Emergency Services', priority: 'critical', status: 'dispatched', timestamp: new Date(Date.now() - 60000), estimatedTime: 60, powerRequired: 300 },
  ]);

  const [gridStatus, setGridStatus] = useState({
    totalCapacity: 5000,
    availablePower: 3250,
    activeDispatches: 3,
    successRate: 94.7
  });

  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setEvents(prev => prev.map(event => {
        if (event.status === 'dispatched' && Math.random() > 0.8) {
          return { ...event, status: 'completed' };
        }
        if (event.status === 'pending' && Math.random() > 0.7) {
          return { ...event, status: 'dispatched' };
        }
        return event;
      }));

      setGridStatus(prev => ({
        ...prev,
        availablePower: Math.max(2000, Math.min(4500, prev.availablePower + (Math.random() - 0.5) * 200)),
        successRate: Math.max(90, Math.min(100, prev.successRate + (Math.random() - 0.5) * 2))
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'text-red-400 bg-red-500/20';
      case 'high': return 'text-yellow-400 bg-yellow-500/20';
      default: return 'text-blue-400 bg-blue-500/20';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-400';
      case 'dispatched': return 'text-cyan-400';
      case 'failed': return 'text-red-400';
      default: return 'text-yellow-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return CheckCircle;
      case 'dispatched': return Zap;
      case 'failed': return AlertTriangle;
      default: return Clock;
    }
  };

  return (
    <div className="pt-20 p-6 space-y-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-500 mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
          AUTO DISPATCH AGENT
        </h1>
        <p className="text-xl text-green-300">Intelligent Emergency Response with 3D Grid Visualization</p>
      </div>

      {/* System Status */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="holographic-card text-center">
          <div className="p-4">
            <div className="text-3xl font-bold text-cyan-400 mb-2">{gridStatus.totalCapacity}</div>
            <div className="text-sm text-gray-400">Total Capacity (MW)</div>
          </div>
        </div>
        
        <div className="holographic-card text-center">
          <div className="p-4">
            <div className="text-3xl font-bold text-green-400 mb-2">{gridStatus.availablePower.toFixed(0)}</div>
            <div className="text-sm text-gray-400">Available Power (MW)</div>
          </div>
        </div>
        
        <div className="holographic-card text-center">
          <div className="p-4">
            <div className="text-3xl font-bold text-yellow-400 mb-2">{gridStatus.activeDispatches}</div>
            <div className="text-sm text-gray-400">Active Dispatches</div>
          </div>
        </div>
        
        <div className="holographic-card text-center">
          <div className="p-4">
            <div className="text-3xl font-bold text-purple-400 mb-2">{gridStatus.successRate.toFixed(1)}%</div>
            <div className="text-sm text-gray-400">Success Rate</div>
          </div>
        </div>
      </div>

      {/* 3D Grid Visualization */}
      <div className="holographic-card-large mb-8">
        <div className="p-6">
          <h3 className="text-2xl font-bold text-green-300 mb-6 flex items-center">
            <Activity className="w-6 h-6 mr-2" />
            Real-Time Grid Network
          </h3>
          
          <div className="relative h-96 bg-gradient-to-b from-green-900/20 to-black rounded-xl overflow-hidden">
            {/* Grid Lines */}
            <div className="absolute inset-0 opacity-20">
              <svg className="w-full h-full">
                {/* Horizontal lines */}
                {Array.from({ length: 8 }).map((_, i) => (
                  <line
                    key={`h-${i}`}
                    x1="0"
                    y1={`${(i + 1) * 12.5}%`}
                    x2="100%"
                    y2={`${(i + 1) * 12.5}%`}
                    stroke="currentColor"
                    className="text-green-500/30"
                    strokeWidth="1"
                  />
                ))}
                {/* Vertical lines */}
                {Array.from({ length: 12 }).map((_, i) => (
                  <line
                    key={`v-${i}`}
                    x1={`${(i + 1) * 8.33}%`}
                    y1="0"
                    x2={`${(i + 1) * 8.33}%`}
                    y2="100%"
                    stroke="currentColor"
                    className="text-green-500/30"
                    strokeWidth="1"
                  />
                ))}
              </svg>
            </div>

            {/* Power Nodes */}
            {events.map((event, index) => (
              <div
                key={event.id}
                className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-500 hover:scale-125 ${
                  selectedEvent === event.id ? 'scale-125 z-10' : 'z-5'
                }`}
                style={{
                  left: `${15 + (index * 20) % 80}%`,
                  top: `${20 + (index * 15) % 60}%`,
                }}
                onClick={() => setSelectedEvent(event.id)}
              >
                {/* Node Core */}
                <div className={`w-6 h-6 rounded-full border-2 transition-all duration-300 ${
                  event.status === 'completed' ? 'bg-green-500/60 border-green-400' :
                  event.status === 'dispatched' ? 'bg-cyan-500/60 border-cyan-400 animate-pulse' :
                  event.status === 'failed' ? 'bg-red-500/60 border-red-400' :
                  'bg-yellow-500/60 border-yellow-400 animate-ping'
                }`}></div>

                {/* Power Flow Animation */}
                {event.status === 'dispatched' && (
                  <div className="absolute inset-0 rounded-full animate-pulse">
                    <div className="electric-pulse absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-cyan-400/50"></div>
                  </div>
                )}

                {/* Shockwave Effect */}
                {event.priority === 'critical' && event.status === 'dispatched' && (
                  <div className="absolute inset-0">
                    <div className="shockwave-ripple absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border border-red-400/30 animate-ping"></div>
                  </div>
                )}

                {/* Connection Lines */}
                <svg className="absolute top-full left-1/2 transform -translate-x-1/2 w-32 h-16 overflow-visible">
                  <path
                    d="M 16 0 Q 16 8 32 16"
                    stroke="currentColor"
                    className={`${
                      event.status === 'dispatched' ? 'text-cyan-400' :
                      event.status === 'completed' ? 'text-green-400' :
                      'text-gray-500'
                    } transition-colors duration-300`}
                    strokeWidth="2"
                    fill="none"
                    opacity="0.6"
                  />
                </svg>

                {/* Facility Label */}
                {selectedEvent === event.id && (
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-black/80 backdrop-blur-sm px-3 py-2 rounded-lg border border-green-500/30 whitespace-nowrap">
                    <div className="text-sm font-bold text-green-300">{event.facility}</div>
                    <div className="text-xs text-gray-400">{event.feederId}</div>
                    <div className="text-xs text-white">{event.powerRequired} kW</div>
                  </div>
                )}
              </div>
            ))}

            {/* Central Power Hub */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-green-500 to-cyan-500 flex items-center justify-center animate-pulse">
                <Cpu className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dispatch Events */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {events.map(event => {
          const StatusIcon = getStatusIcon(event.status);
          
          return (
            <div 
              key={event.id}
              className={`holographic-card cursor-pointer transition-all duration-300 hover:scale-105 ${
                selectedEvent === event.id ? 'ring-2 ring-green-500' : ''
              }`}
              onClick={() => setSelectedEvent(event.id)}
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white">{event.facility}</h3>
                  <p className="text-gray-400">{event.feederId}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <div className={`px-3 py-1 rounded-full text-sm font-bold ${getPriorityColor(event.priority)}`}>
                    {event.priority.toUpperCase()}
                  </div>
                  <StatusIcon className={`w-5 h-5 ${getStatusColor(event.status)}`} />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-cyan-400" />
                    <span className="text-sm text-gray-400">ETA</span>
                    <span className="text-sm text-white font-bold">{event.estimatedTime}s</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Zap className="w-4 h-4 text-purple-400" />
                    <span className="text-sm text-gray-400">Power</span>
                    <span className="text-sm text-white font-bold">{event.powerRequired} kW</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Status</span>
                  <span className={`text-sm font-bold ${getStatusColor(event.status)}`}>
                    {event.status.toUpperCase()}
                  </span>
                </div>

                <div className="text-xs text-gray-500">
                  {event.timestamp.toLocaleTimeString()}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Event Details */}
      {selectedEvent && (
        <div className="holographic-card-large">
          <div className="p-6">
            <h3 className="text-2xl font-bold text-green-300 mb-4">
              Dispatch Details: {events.find(e => e.id === selectedEvent)?.facility}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-red-400 mb-2">
                  {events.find(e => e.id === selectedEvent)?.priority.toUpperCase()}
                </div>
                <div className="text-sm text-gray-400">Priority Level</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400 mb-2">
                  {events.find(e => e.id === selectedEvent)?.powerRequired} kW
                </div>
                <div className="text-sm text-gray-400">Power Required</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-400 mb-2">
                  {events.find(e => e.id === selectedEvent)?.estimatedTime}s
                </div>
                <div className="text-sm text-gray-400">Response Time</div>
              </div>
              <div className="text-center">
                <div className={`text-3xl font-bold mb-2 ${getStatusColor(events.find(e => e.id === selectedEvent)?.status || '')}`}>
                  {events.find(e => e.id === selectedEvent)?.status.toUpperCase()}
                </div>
                <div className="text-sm text-gray-400">Current Status</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DispatchAgent;