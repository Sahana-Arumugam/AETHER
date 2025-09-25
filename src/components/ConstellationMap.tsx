import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Echo {
  id: string;
  image: string;
  whisper: string;
  location: string;
  timestamp: string;
  ecoImpact: {
    co2Saved: number;
    wasteDiverted: number;
    reuseScore: number;
  };
  constellation: {
    x: number;
    y: number;
    brightness: number;
    constellation?: string;
  };
}

interface ConstellationMapProps {
  echoes: Echo[];
  onEchoSelect?: (echo: Echo) => void;
}

export function ConstellationMap({ echoes, onEchoSelect }: ConstellationMapProps) {
  const [hoveredEcho, setHoveredEcho] = useState<Echo | null>(null);
  const [selectedEcho, setSelectedEcho] = useState<Echo | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const mapRef = useRef<HTMLDivElement>(null);

  // Generate constellation positions for echoes
  const echoesWithPositions = echoes.map((echo, index) => ({
    ...echo,
    constellation: {
      x: 15 + (index * 137.5) % 70, // Golden angle distribution
      y: 15 + (index * 97.3) % 70,
      brightness: 0.6 + (echo.ecoImpact.reuseScore / 100) * 0.4,
      constellation: ['Ursa Major', 'Orion', 'Cassiopeia', 'Draco', 'Andromeda'][index % 5]
    }
  }));

  const handleMouseMove = (e: React.MouseEvent) => {
    if (mapRef.current) {
      const rect = mapRef.current.getBoundingClientRect();
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      });
    }
  };

  const handleEchoClick = (echo: Echo) => {
    setSelectedEcho(echo);
    onEchoSelect?.(echo);
  };

  return (
    <div 
      ref={mapRef}
      className="relative min-h-screen overflow-hidden"
      onMouseMove={handleMouseMove}
      style={{
        background: `
          radial-gradient(ellipse at 20% 30%, rgba(76, 42, 106, 0.4) 0%, transparent 50%),
          radial-gradient(ellipse at 80% 70%, rgba(139, 92, 246, 0.3) 0%, transparent 50%),
          radial-gradient(ellipse at 50% 50%, rgba(255, 215, 0, 0.1) 0%, transparent 80%),
          linear-gradient(135deg, #2B0F3E 0%, #1a0a2e 50%, #2B0F3E 100%)
        `
      }}
    >
      {/* Starfield background */}
      <div 
        className="absolute inset-0 opacity-60"
        style={{
          background: `
            radial-gradient(1px 1px at 20px 30px, rgba(255, 215, 0, 0.8), transparent),
            radial-gradient(1px 1px at 40px 70px, rgba(255, 215, 0, 0.6), transparent),
            radial-gradient(0.5px 0.5px at 90px 40px, rgba(255, 215, 0, 0.4), transparent),
            radial-gradient(0.5px 0.5px at 130px 80px, rgba(255, 215, 0, 0.3), transparent),
            radial-gradient(1px 1px at 160px 30px, rgba(255, 215, 0, 0.5), transparent),
            radial-gradient(0.5px 0.5px at 200px 150px, rgba(139, 92, 246, 0.4), transparent),
            radial-gradient(1px 1px at 250px 50px, rgba(255, 215, 0, 0.3), transparent)
          `,
          backgroundSize: '200px 100px'
        }}
      />

      {/* Constellation lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <linearGradient id="constellation-line" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 215, 0, 0.3)" />
            <stop offset="50%" stopColor="rgba(255, 215, 0, 0.6)" />
            <stop offset="100%" stopColor="rgba(255, 215, 0, 0.3)" />
          </linearGradient>
        </defs>
        
        {/* Draw constellation lines between nearby echoes */}
        {echoesWithPositions.map((echo1, i) => 
          echoesWithPositions.slice(i + 1).map((echo2, j) => {
            const distance = Math.sqrt(
              Math.pow(echo1.constellation.x - echo2.constellation.x, 2) +
              Math.pow(echo1.constellation.y - echo2.constellation.y, 2)
            );
            
            if (distance < 25) { // Connect nearby stars
              return (
                <motion.line
                  key={`${echo1.id}-${echo2.id}`}
                  x1={`${echo1.constellation.x}%`}
                  y1={`${echo1.constellation.y}%`}
                  x2={`${echo2.constellation.x}%`}
                  y2={`${echo2.constellation.y}%`}
                  stroke="url(#constellation-line)"
                  strokeWidth="1"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.6 }}
                  transition={{ duration: 2, delay: (i + j) * 0.1 }}
                />
              );
            }
            return null;
          })
        )}
      </svg>

      {/* Echo stars */}
      {echoesWithPositions.map((echo, index) => (
        <motion.div
          key={echo.id}
          className="absolute cursor-pointer group"
          style={{
            left: `${echo.constellation.x}%`,
            top: `${echo.constellation.y}%`,
            transform: 'translate(-50%, -50%)'
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: echo.constellation.brightness }}
          transition={{ duration: 1, delay: index * 0.1 }}
          onClick={() => handleEchoClick(echo)}
          onMouseEnter={() => setHoveredEcho(echo)}
          onMouseLeave={() => setHoveredEcho(null)}
        >
          {/* Star glow */}
          <div 
            className={`
              absolute inset-0 rounded-full transition-all duration-300
              ${hoveredEcho?.id === echo.id ? 'scale-150' : 'scale-100'}
            `}
            style={{
              background: `radial-gradient(circle, rgba(255, 215, 0, ${hoveredEcho?.id === echo.id ? '0.8' : '0.4'}) 0%, transparent 70%)`,
              width: '40px',
              height: '40px',
              transform: 'translate(-50%, -50%)'
            }}
          />
          
          {/* Star core */}
          <motion.div
            className="relative w-6 h-6 rounded-full bg-gradient-to-br from-amber-300 to-amber-600 shadow-lg"
            whileHover={{ 
              scale: 1.5,
              boxShadow: "0 0 30px rgba(255, 215, 0, 0.8)"
            }}
            animate={{
              boxShadow: hoveredEcho?.id === echo.id 
                ? "0 0 25px rgba(255, 215, 0, 0.9)" 
                : "0 0 15px rgba(255, 215, 0, 0.5)"
            }}
          >
            {/* Star sparkle */}
            <div className="absolute inset-0 rounded-full animate-pulse">
              <div className="absolute top-1/2 left-1/2 w-1 h-1 bg-white rounded-full transform -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute top-1 left-1/2 w-px h-2 bg-white/70 transform -translate-x-1/2" />
              <div className="absolute top-1/2 left-1 w-2 h-px bg-white/70 transform -translate-y-1/2" />
            </div>
          </motion.div>
          
          {/* Rune identifier */}
          <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-amber-400 font-ancient opacity-60 group-hover:opacity-100 transition-opacity">
            {['✦', '◆', '✧', '⚜', '✯', '◇'][index % 6]}
          </div>
        </motion.div>
      ))}

      {/* Floating scroll preview */}
      <AnimatePresence>
        {hoveredEcho && (
          <motion.div
            className="absolute z-20 pointer-events-none"
            style={{
              left: mousePosition.x + 20,
              top: mousePosition.y - 20,
            }}
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            transition={{ duration: 0.2 }}
          >
            <div 
              className="w-80 p-4 rounded-lg shadow-2xl backdrop-blur-md border border-amber-400/30"
              style={{
                background: `
                  linear-gradient(135deg, rgba(76, 42, 106, 0.95) 0%, rgba(139, 92, 246, 0.9) 100%)
                `,
                boxShadow: `
                  0 20px 40px rgba(0, 0, 0, 0.3),
                  0 0 30px rgba(255, 215, 0, 0.2),
                  inset 0 1px 0 rgba(255, 255, 255, 0.1)
                `
              }}
            >
              {/* Parchment texture overlay */}
              <div 
                className="absolute inset-0 opacity-20 rounded-lg"
                style={{
                  background: `
                    radial-gradient(circle at 25% 25%, rgba(245, 238, 218, 0.1) 2px, transparent 3px),
                    radial-gradient(circle at 75% 75%, rgba(255, 215, 0, 0.05) 1px, transparent 2px)
                  `,
                  backgroundSize: '20px 20px, 15px 15px'
                }}
              />
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-3">
                  <ImageWithFallback
                    src={hoveredEcho.image}
                    alt={hoveredEcho.location}
                    className="w-12 h-12 object-cover rounded-lg border border-amber-400/30"
                  />
                  <div>
                    <div className="text-amber-200 font-cinzel font-medium text-sm">
                      {hoveredEcho.location}
                    </div>
                    <div className="text-amber-400/70 text-xs font-spectral">
                      {hoveredEcho.timestamp}
                    </div>
                  </div>
                </div>
                
                <p className="text-aged-parchment text-sm font-spectral leading-relaxed mb-3">
                  {hoveredEcho.whisper.slice(0, 120)}...
                </p>
                
                <div className="flex items-center justify-between text-xs">
                  <span className="text-green-400">
                    ♲ {hoveredEcho.ecoImpact.reuseScore}% Reuse Score
                  </span>
                  <span className="text-amber-400 font-ancient">
                    {hoveredEcho.constellation.constellation}
                  </span>
                </div>
              </div>
              
              {/* Runic corner decorations */}
              <div className="absolute top-1 left-1 w-3 h-3 border-l border-t border-amber-400/40" />
              <div className="absolute top-1 right-1 w-3 h-3 border-r border-t border-amber-400/40" />
              <div className="absolute bottom-1 left-1 w-3 h-3 border-l border-b border-amber-400/40" />
              <div className="absolute bottom-1 right-1 w-3 h-3 border-r border-b border-amber-400/40" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Constellation title overlay */}
      <div className="absolute top-8 left-8 z-10">
        <h2 className="text-amber-200 font-cinzel-decorative text-2xl mb-2">
          Archive Constellation
        </h2>
        <p className="text-amber-400/70 font-spectral text-sm">
          {echoesWithPositions.length} echoes illuminating the cosmos
        </p>
      </div>

      {/* Mystical compass */}
      <div className="absolute top-8 right-8 z-10">
        <div className="w-16 h-16 border-2 border-amber-400/40 rounded-full relative">
          <div className="absolute inset-2 border border-amber-400/30 rounded-full">
            <div className="absolute top-1/2 left-1/2 w-1 h-1 bg-amber-400 rounded-full transform -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute top-0 left-1/2 text-amber-400 text-xs font-ancient transform -translate-x-1/2 -translate-y-4">N</div>
          </div>
        </div>
      </div>
    </div>
  );
}