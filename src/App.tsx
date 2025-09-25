import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { FloatingRuneButton } from './components/FloatingRuneButton';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ToastProvider } from './components/Toast';
import { SVGFilters } from './components/SVGFilters';
import { LogEchoScreen } from './components/LogEchoScreen';
import { ArchiveScreen } from './components/ArchiveScreen';
import { GreenExchangeScreen } from './components/GreenExchangeScreen';
import { EcoQuestsScreen } from './components/EcoQuestsScreen';
import { SustainabilityDashboard } from './components/SustainabilityDashboard';
import { OracleChamberScreen } from './components/OracleChamberScreen';
import { GenesisPage } from './components/GenesisPage';
import { PageTransition } from './components/MagicalTransitions';
import { AnimatePresence } from 'motion/react';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('log');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleScreenChange = (newScreen: string) => {
    if (newScreen === currentScreen) return;
    
    setIsTransitioning(true);
    
    // Simulate page transition delay
    setTimeout(() => {
      setCurrentScreen(newScreen);
      setIsTransitioning(false);
    }, 500);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'log':
        return <LogEchoScreen key="log" />;
      case 'archive':
        return <ArchiveScreen key="archive" />;
      case 'exchange':
        return <GreenExchangeScreen key="exchange" />;
      case 'quests':
        return <EcoQuestsScreen key="quests" />;
      case 'profile':
        return <SustainabilityDashboard key="profile" />;
      case 'oracle':
        return <OracleChamberScreen key="oracle" />;
      case 'genesis':
        return <GenesisPage key="genesis" />;
      default:
        return <LogEchoScreen key="log" />;
    }
  };

  return (
    <ToastProvider>
      <ErrorBoundary>
        <div className="mystical-bg min-h-screen">
          <SVGFilters />
          <Navigation currentScreen={currentScreen} onScreenChange={handleScreenChange} />
          <main className="pb-20 md:pb-0 md:pt-20">
            <AnimatePresence mode="wait">
              {!isTransitioning && renderScreen()}
            </AnimatePresence>
          </main>
          <FloatingRuneButton currentScreen={currentScreen} onScreenChange={handleScreenChange} />
          
          {/* Magical transition overlay */}
          {isTransitioning && (
            <div className="fixed inset-0 bg-background/90 backdrop-blur-md flex items-center justify-center z-50">
              <div className="text-center">
                <div className="text-6xl mb-4 animate-pulse">✦</div>
                <p className="text-amber-400 font-spectral">Traveling through the mystical realms...</p>
              </div>
            </div>
          )}
        </div>
      </ErrorBoundary>
    </ToastProvider>
  );
}