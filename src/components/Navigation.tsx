import { Camera, Archive, Eye, Scroll, ShoppingBag, Trophy, User } from 'lucide-react';
import { Button } from './ui/button';

interface NavigationProps {
  currentScreen: string;
  onScreenChange: (screen: string) => void;
}

const screens = [
  { id: 'log', name: 'Inscribe', icon: Camera, color: 'purple', rune: '⟐' },
  { id: 'archive', name: 'Archive', icon: Archive, color: 'blue', rune: '⚜' },
  { id: 'exchange', name: 'Exchange', icon: ShoppingBag, color: 'green', rune: '◉' },
  { id: 'quests', name: 'Quests', icon: Trophy, color: 'gold', rune: '⟡' },
  { id: 'profile', name: 'Profile', icon: User, color: 'cyan', rune: '◈' },
  { id: 'oracle', name: 'Oracle', icon: Eye, color: 'emerald', rune: '◎' },
  { id: 'genesis', name: 'Genesis', icon: Scroll, color: 'amber', rune: '⟢' },
];

const colorClasses = {
  purple: 'border-purple-500/30 bg-purple-500/10 text-purple-300 hover:bg-purple-500/20 glow-purple',
  blue: 'border-blue-500/30 bg-blue-500/10 text-blue-300 hover:bg-blue-500/20 glow-blue',
  green: 'border-green-500/30 bg-green-500/10 text-green-300 hover:bg-green-500/20 glow-green',
  gold: 'border-amber-500/30 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 glow-gold',
  cyan: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20 glow-blue',
  emerald: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 glow-green',
  amber: 'border-amber-500/30 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 glow-gold',
};

export function Navigation({ currentScreen, onScreenChange }: NavigationProps) {
  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden md:block fixed top-6 left-1/2 transform -translate-x-1/2 z-50">
        <div className="bg-card/90 backdrop-blur-md mystical-border rounded-full px-6 py-3 glow-purple ancient-pattern">
          <div className="flex items-center gap-4">
            {/* Logo */}
            <div className="flex items-center gap-2 pr-4 border-r border-purple-500/30">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center glow-purple animate-pulse-glow">
                <span className="text-amber-400 animate-rune-glow text-sm">⟡</span>
              </div>
              <span className="text-sm font-ancient">aether</span>
            </div>

            {/* Navigation Items */}
            <div className="flex gap-2">
              {screens.map((screen) => {
                const Icon = screen.icon;
                const isActive = currentScreen === screen.id;
                
                return (
                  <Button
                    key={screen.id}
                    variant="ghost"
                    size="sm"
                    onClick={() => onScreenChange(screen.id)}
                    className={`
                      ${isActive 
                        ? colorClasses[screen.color as keyof typeof colorClasses] + ' mystical-border'
                        : 'hover:bg-purple-500/10 text-foreground/70 hover:text-foreground'
                      }
                      transition-all duration-500 font-spectral relative overflow-hidden group
                    `}
                  >
                    <span className="text-amber-400 mr-1 animate-rune-glow">{screen.rune}</span>
                    <Icon className="w-4 h-4 mr-2" />
                    {screen.name}
                    
                    {/* Mystical hover effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  </Button>
                );
              })}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50">
        <div className="bg-card/90 backdrop-blur-md border-t border-purple-500/20">
          <div className="flex">
            {screens.map((screen) => {
              const Icon = screen.icon;
              const isActive = currentScreen === screen.id;
              
              return (
                <Button
                  key={screen.id}
                  variant="ghost"
                  onClick={() => onScreenChange(screen.id)}
                  className={`
                    flex-1 h-16 rounded-none flex-col gap-1
                    ${isActive 
                      ? colorClasses[screen.color as keyof typeof colorClasses]
                      : 'hover:bg-purple-500/10 text-foreground/70 hover:text-foreground'
                    }
                    transition-all duration-300
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs">{screen.name}</span>
                </Button>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}