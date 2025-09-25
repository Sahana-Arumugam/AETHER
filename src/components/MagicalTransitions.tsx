import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function PageTransition({ 
  children, 
  isVisible, 
  transitionType = 'dust' 
}: { 
  children: React.ReactNode;
  isVisible: boolean;
  transitionType?: 'dust' | 'smoke' | 'dissolve';
}) {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);

  useEffect(() => {
    if (!isVisible) {
      // Generate particles for magical transition
      const newParticles = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 0.5
      }));
      setParticles(newParticles);
    }
  }, [isVisible]);

  return (
    <AnimatePresence mode="wait">
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="relative"
        >
          {/* Magical entry effect */}
          <motion.div
            initial={{ 
              filter: "blur(10px) brightness(2)",
              scale: 0.8,
            }}
            animate={{ 
              filter: "blur(0px) brightness(1)",
              scale: 1,
            }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            {children}
          </motion.div>

          {/* Golden dust particles on entry */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {particles.map((particle) => (
              <motion.div
                key={particle.id}
                className="absolute w-1 h-1 bg-amber-400 rounded-full"
                style={{
                  left: `${particle.x}%`,
                  top: `${particle.y}%`,
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                  y: [-20, -40, -60]
                }}
                transition={{
                  duration: 2,
                  delay: particle.delay,
                  ease: "easeOut"
                }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function MagicalLoading({ message = "Consulting the ancient wisdom..." }: { message?: string }) {
  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-md flex items-center justify-center z-50">
      <div className="text-center">
        {/* Rotating alchemical symbol */}
        <div className="relative mb-6">
          <motion.div
            className="w-20 h-20 border-4 border-amber-400/30 rounded-full mx-auto"
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          >
            <div className="absolute inset-2 border-2 border-amber-400/50 rounded-full">
              <div className="absolute inset-2 border border-amber-400/70 rounded-full flex items-center justify-center">
                <motion.span 
                  className="text-amber-400 text-xl font-ancient"
                  animate={{ 
                    textShadow: [
                      "0 0 5px rgba(255, 215, 0, 0.5)",
                      "0 0 20px rgba(255, 215, 0, 0.8)",
                      "0 0 5px rgba(255, 215, 0, 0.5)"
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  ⟐
                </motion.span>
              </div>
            </div>
          </motion.div>
          
          {/* Orbiting runes */}
          {['✦', '◆', '✧', '⚜'].map((rune, index) => (
            <motion.div
              key={rune}
              className="absolute text-amber-400/70 text-sm font-ancient"
              style={{
                left: '50%',
                top: '50%',
                transformOrigin: '0 -40px',
              }}
              animate={{ rotate: 360 }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "linear",
                delay: index * 1.5
              }}
            >
              {rune}
            </motion.div>
          ))}
        </div>

        <motion.p 
          className="text-amber-200 font-spectral"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {message}
        </motion.p>
      </div>
    </div>
  );
}

export function GoldenRipple({ 
  x, 
  y, 
  onComplete 
}: { 
  x: number; 
  y: number; 
  onComplete: () => void;
}) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: x - 25, top: y - 25 }}
      initial={{ scale: 0, opacity: 1 }}
      animate={{ scale: 3, opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      onAnimationComplete={onComplete}
    >
      <div className="w-12 h-12 border-2 border-amber-400/60 rounded-full" />
      <div className="absolute inset-2 border border-amber-400/30 rounded-full" />
    </motion.div>
  );
}

export function RunicButton({
  children,
  onClick,
  className = '',
  variant = 'primary',
  disabled = false,
  ...props
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary' | 'runic';
  disabled?: boolean;
  [key: string]: any;
}) {
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([]);

  const handleClick = (e: React.MouseEvent) => {
    if (disabled) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newRipple = { id: Date.now(), x, y };
    setRipples(prev => [...prev, newRipple]);

    setTimeout(() => {
      setRipples(prev => prev.filter(r => r.id !== newRipple.id));
    }, 600);

    onClick?.(e);
  };

  const getVariantClasses = () => {
    switch (variant) {
      case 'runic':
        return 'bg-gradient-to-br from-amber-600/20 to-amber-800/20 border-2 border-amber-400/50 text-amber-200 hover:from-amber-600/30 hover:to-amber-800/30 hover:border-amber-400/70';
      case 'secondary':
        return 'bg-gradient-to-br from-purple-600/20 to-purple-800/20 border-2 border-purple-400/50 text-purple-200 hover:from-purple-600/30 hover:to-purple-800/30 hover:border-purple-400/70';
      default:
        return 'bg-gradient-to-br from-amber-600 to-amber-800 border-2 border-amber-400/70 text-amber-100 hover:from-amber-500 hover:to-amber-700 hover:border-amber-300';
    }
  };

  return (
    <motion.button
      whileHover={{ 
        scale: 1.05,
        y: -2,
        boxShadow: "0 10px 30px rgba(255, 215, 0, 0.3)"
      }}
      whileTap={{ scale: 0.95 }}
      onClick={handleClick}
      disabled={disabled}
      className={`
        relative overflow-hidden rounded-2xl px-6 py-3 font-cinzel font-medium
        transition-all duration-300 ease-out transform
        ${getVariantClasses()}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
      {...props}
    >
      {children}
      
      {/* Ripple effects */}
      {ripples.map((ripple) => (
        <GoldenRipple
          key={ripple.id}
          x={ripple.x}
          y={ripple.y}
          onComplete={() => {
            setRipples(prev => prev.filter(r => r.id !== ripple.id));
          }}
        />
      ))}
    </motion.button>
  );
}