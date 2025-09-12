import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import LoadSheddingPredictor from './components/LoadSheddingPredictor';
import FraudForensics from './components/FraudForensics';
import DispatchAgent from './components/DispatchAgent';
import Navigation from './components/Navigation';
import { Zap } from 'lucide-react';

function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Cinematic loading sequence
    setTimeout(() => setIsLoading(false), 2000);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center overflow-hidden">
        <div className="relative">
          <div className="powerpulse-logo-intro text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 animate-pulse">
            PowerPulse
          </div>
          <div className="absolute inset-0 powerpulse-logo-intro text-6xl md:text-8xl font-black text-cyan-400 opacity-50 animate-ping">
            PowerPulse
          </div>
          <div className="particle-burst absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
          <div className="flex items-center justify-center mt-8">
            <Zap className="w-8 h-8 text-cyan-400 animate-spin mr-2" />
            <span className="text-cyan-300 text-lg font-light">Initializing Energy Matrix...</span>
          </div>
        </div>
      </div>
    );
  }

  const renderActiveView = () => {
    switch (activeView) {
      case 'predictor':
        return <LoadSheddingPredictor />;
      case 'forensics':
        return <FraudForensics />;
      case 'dispatch':
        return <DispatchAgent />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <div className="cosmic-bg"></div>
      <Navigation activeView={activeView} setActiveView={setActiveView} />
      <main className="relative z-10">
        {renderActiveView()}
      </main>
    </div>
  );
}

export default App;