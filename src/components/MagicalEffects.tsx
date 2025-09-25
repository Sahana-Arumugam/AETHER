import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function GoldenParticles({ 
  count = 10, 
  className = "" 
}: { 
  count?: number; 
  className?: string;
}) {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; delay: number; duration: number }>>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 2 + Math.random() * 3
    }));
    setParticles(newParticles);
  }, [count]);

  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}>
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-1 h-1 bg-amber-400 rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
          }}
          animate={{
            y: [0, -30, -60],
            opacity: [0, 1, 0],
            scale: [0, 1, 0]
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeOut"
          }}
        />
      ))}
    </div>
  );
}

export function RunicCircle({ 
  size = 'md', 
  className = "",
  children 
}: { 
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  children?: React.ReactNode;
}) {
  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-20 h-20',
    lg: 'w-32 h-32'
  };

  const runes = ['✦', '◆', '✧', '⚜', '✯', '◇', '⟐', '◈'];

  return (
    <div className={`relative ${sizeClasses[size]} ${className}`}>
      {/* Outer circle */}
      <motion.div
        className="absolute inset-0 border-2 border-amber-400/40 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Inner circle */}
      <div className="absolute inset-2 border border-amber-400/30 rounded-full" />
      
      {/* Orbiting runes */}
      {runes.map((rune, index) => (
        <motion.div
          key={rune}
          className="absolute text-amber-400/70 font-ancient text-sm"
          style={{
            left: '50%',
            top: '50%',
            transformOrigin: `0 -${size === 'lg' ? '50px' : size === 'md' ? '35px' : '20px'}`,
          }}
          animate={{ rotate: 360 }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
            delay: index * 2
          }}
        >
          {rune}
        </motion.div>
      ))}
      
      {/* Center content */}
      {children && (
        <div className="absolute inset-0 flex items-center justify-center">
          {children}
        </div>
      )}
    </div>
  );
}

export function MysticalBorder({ 
  children, 
  className = "",
  glowColor = "amber",
  animated = true 
}: { 
  children: React.ReactNode;
  className?: string;
  glowColor?: "amber" | "purple" | "blue" | "green";
  animated?: boolean;
}) {
  const glowClasses = {
    amber: 'border-amber-400/30 shadow-amber-400/20',
    purple: 'border-purple-400/30 shadow-purple-400/20',
    blue: 'border-blue-400/30 shadow-blue-400/20',
    green: 'border-green-400/30 shadow-green-400/20'
  };

  return (
    <motion.div
      className={`
        relative border-2 rounded-2xl backdrop-blur-md
        ${glowClasses[glowColor]}
        ${className}
      `}
      style={{
        boxShadow: `0 0 30px var(--glow-${glowColor})`
      }}
      animate={animated ? {
        boxShadow: [
          `0 0 20px rgba(255, 215, 0, 0.2)`,
          `0 0 40px rgba(255, 215, 0, 0.4)`,
          `0 0 20px rgba(255, 215, 0, 0.2)`
        ]
      } : undefined}
      transition={animated ? {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      } : undefined}
    >
      {/* Corner decorations */}
      <div className="absolute top-2 left-2 w-3 h-3 border-l-2 border-t-2 border-amber-400/50" />
      <div className="absolute top-2 right-2 w-3 h-3 border-r-2 border-t-2 border-amber-400/50" />
      <div className="absolute bottom-2 left-2 w-3 h-3 border-l-2 border-b-2 border-amber-400/50" />
      <div className="absolute bottom-2 right-2 w-3 h-3 border-r-2 border-b-2 border-amber-400/50" />
      
      {children}
    </motion.div>
  );
}

export function FloatingRunes({ 
  count = 6,
  className = "" 
}: { 
  count?: number;
  className?: string;
}) {
  const runes = ['✦', '◆', '✧', '⚜', '✯', '◇', '⟐', '◈'];
  
  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`}>
      {Array.from({ length: count }).map((_, index) => (
        <motion.div
          key={index}
          className="absolute text-amber-400/30 font-ancient text-lg"
          style={{
            left: `${15 + (index * 15) % 70}%`,
            top: `${20 + (index * 23) % 60}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.6, 0.2],
            rotate: [0, 360]
          }}
          transition={{
            duration: 8 + index * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 1.5
          }}
        >
          {runes[index % runes.length]}
        </motion.div>
      ))}
    </div>
  );
}

export function AlchemicalSymbol({ 
  size = 'md',
  className = "",
  spinning = true 
}: { 
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  spinning?: boolean;
}) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-20 h-20'
  };

  return (
    <motion.div
      className={`${sizeClasses[size]} ${className}`}
      animate={spinning ? { rotate: 360 } : undefined}
      transition={spinning ? { duration: 4, repeat: Infinity, ease: "linear" } : undefined}
    >
      <div className="relative w-full h-full">
        {/* Outer circle */}
        <div className="absolute inset-0 border-2 border-amber-400/40 rounded-full" />
        
        {/* Inner elements */}
        <div className="absolute inset-2 border border-amber-400/30 rounded-full" />
        <div className="absolute top-1/2 left-1/2 w-px h-full bg-amber-400/30 transform -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute top-1/2 left-1/2 w-full h-px bg-amber-400/30 transform -translate-x-1/2 -translate-y-1/2" />
        
        {/* Center symbol */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-amber-400 font-ancient text-sm">⟐</span>
        </div>
      </div>
    </motion.div>
  );
}