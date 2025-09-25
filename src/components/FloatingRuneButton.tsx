import { useState, useEffect } from 'react';
import { Plus, Sparkles, Camera, Eye, Star } from 'lucide-react';
import { Button } from './ui/button';

interface FloatingRuneButtonProps {
  currentScreen: string;
  onScreenChange: (screen: string) => void;
}

export function FloatingRuneButton({ currentScreen, onScreenChange }: FloatingRuneButtonProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  // Hide on mobile bottom navigation screens
  const shouldShow = typeof window !== 'undefined' && window.innerWidth >= 768;

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setIsExpanded(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const quickActions = [
    { 
      id: 'log', 
      icon: Camera, 
      label: 'Inscribe', 
      color: 'from-purple-600 to-blue-600',
      rune: '⟐'
    },
    { 
      id: 'oracle', 
      icon: Eye, 
      label: 'Prophecy', 
      color: 'from-emerald-600 to-teal-600',
      rune: '◎'
    },
    { 
      id: 'archive', 
      icon: Star, 
      label: 'Archive', 
      color: 'from-blue-600 to-indigo-600',
      rune: '⚜'
    }
  ];

  const handleActionClick = (screenId: string) => {
    onScreenChange(screenId);
    setIsExpanded(false);
  };

  if (!shouldShow) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Quick Action Menu */}
      {isExpanded && (
        <div className="absolute bottom-20 right-0 space-y-3 animate-in slide-in-from-bottom-2 duration-300">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Button
                key={action.id}
                onClick={() => handleActionClick(action.id)}
                className={`
                  w-12 h-12 rounded-full bg-gradient-to-r ${action.color} 
                  border-2 border-amber-400/40 shadow-lg hover:scale-110 
                  transition-all duration-300 group relative
                  ${currentScreen === action.id ? 'ring-2 ring-amber-400' : ''}
                `}
                style={{ animationDelay: `${index * 100}ms` }}
                onMouseEnter={() => setShowTooltip(true)}
                onMouseLeave={() => setShowTooltip(false)}
              >
                <div className="flex items-center justify-center relative z-10">
                  <span className="text-amber-400 text-xs absolute -top-1 -left-1 animate-rune-glow">
                    {action.rune}
                  </span>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                
                {/* Tooltip */}
                <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-card/90 backdrop-blur-md px-3 py-1 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 mystical-border">
                  {action.label}
                </div>
                
                {/* Mystical glow effect */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Button>
            );
          })}
        </div>
      )}

      {/* Main Floating Button */}
      <Button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`
          w-16 h-16 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 
          border-2 border-amber-400/60 shadow-2xl hover:scale-110 
          transition-all duration-500 group relative overflow-hidden
          ${isExpanded ? 'rotate-45' : 'animate-float'}
        `}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        <div className="flex items-center justify-center relative z-10">
          <span className="text-amber-400 text-lg absolute -top-2 -left-2 animate-rune-glow">
            ✦
          </span>
          {isExpanded ? (
            <Plus className="w-6 h-6 text-white transition-transform duration-300" />
          ) : (
            <Sparkles className="w-6 h-6 text-white group-hover:animate-spin" />
          )}
        </div>
        
        {/* Mystical shimmer overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000 rounded-full"></div>
        
        {/* Pulsing glow ring */}
        <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-purple-600/20 to-blue-600/20 animate-pulse-glow"></div>
        
        {/* Main tooltip */}
        {!isExpanded && showTooltip && (
          <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-card/90 backdrop-blur-md px-4 py-2 rounded-lg text-sm whitespace-nowrap mystical-border animate-in slide-in-from-right-2 duration-200">
            <span className="font-ancient">Mystical Actions</span>
          </div>
        )}
      </Button>

      {/* Expanded state backdrop */}
      {isExpanded && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm -z-10"
          onClick={() => setIsExpanded(false)}
        />
      )}
    </div>
  );
}